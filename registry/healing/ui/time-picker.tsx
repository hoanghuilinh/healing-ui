"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { ChevronDownIcon, CircleWarningIcon, ClockIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { selectTriggerVariants } from "@/registry/healing/ui/select"

// Time picker theo Figma Time picker 17010:24086 và .Time picker menu 17010:22117
// (docs/mapping/time-picker.md).
// shadcn chưa có; ô dùng chung hình với Select (selectTriggerVariants), menu là Base UI Popover chứa các cột
// listbox Giờ, Phút (và Buổi khi 12h). Giá trị luôn là chuỗi "HH:mm" 24 giờ như <input type="time">.
// Bàn phím (Figma A11y): ↑ ↓ đổi giá trị ngay, Home End, Tab sang cột kế, Enter xác nhận và đóng, Esc đóng và
// trả focus về ô. Đổi giá trị không tự đóng (WCAG 3.2.2).

type TimePickerSize = "xs" | "sm" | "md"
type TimeFormat = "12h" | "24h"

type TimePickerLabels = {
  dialog: string
  hours: string
  minutes: string
  period: string
  am: string
  pm: string
  placeholder: string
}

const DEFAULT_LABELS: TimePickerLabels = {
  dialog: "Choose time",
  hours: "Hours",
  minutes: "Minutes",
  period: "Period",
  am: "AM",
  pm: "PM",
  placeholder: "Select time",
}

type TimePickerProps = {
  value?: string | null
  defaultValue?: string | null
  /** Giá trị mới dạng "HH:mm" 24 giờ. */
  onValueChange?: (value: string) => void
  /** 12h có cột AM/PM, giờ 01 đến 12; 24h giờ 00 đến 23. Mặc định 12h (Figma). */
  format?: TimeFormat
  /** Bước phút. Mặc định 5. */
  minuteStep?: number
  /** Cao ô 32, 36, 40 (Figma xs · sm · md). Mặc định md. */
  size?: TimePickerSize
  placeholder?: string
  /** Icon trước giá trị (Figma slot icon). Mặc định đồng hồ. */
  icon?: React.ReactNode
  invalid?: boolean
  disabled?: boolean
  readOnly?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  labels?: Partial<TimePickerLabels>
  id?: string
  name?: string
  className?: string
  /** Ô mở danh sách, để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLButtonElement>
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

function parse(value: string | null | undefined) {
  const m = value ? /^(\d{1,2}):(\d{2})/.exec(value) : null
  if (!m) return null
  const h = Number(m[1])
  const min = Number(m[2])
  if (h > 23 || min > 59) return null
  return { h, min }
}

const pad = (n: number) => String(n).padStart(2, "0")

/** Hiện giá trị: "09:30 AM" (12h) hoặc "09:30" (24h). */
function formatTime(value: string | null | undefined, format: TimeFormat, labels: Pick<TimePickerLabels, "am" | "pm"> = DEFAULT_LABELS) {
  const t = parse(value)
  if (!t) return ""
  if (format === "24h") return `${pad(t.h)}:${pad(t.min)}`
  const h12 = t.h % 12 === 0 ? 12 : t.h % 12
  return `${pad(h12)}:${pad(t.min)} ${t.h < 12 ? labels.am : labels.pm}`
}

type ColumnOption = { value: number; label: string }

type ColumnProps = {
  id: string
  label: string
  options: ColumnOption[]
  selected: number | null
  onSelect: (value: number) => void
  onConfirm: () => void
}

/** Một cột: listbox có aria-label, ô đang chọn là aria-activedescendant; chọn theo focus (↑ ↓ đổi ngay). */
function TimeColumn({ id, label, options, selected, onSelect, onConfirm }: ColumnProps) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const index = options.findIndex((o) => o.value === selected)

  React.useEffect(() => {
    if (index < 0) return
    // Đưa ô đang chọn vào giữa cột (chỉ cuộn cột, không cuộn trang).
    const list = listRef.current
    const el = list?.querySelector<HTMLElement>(`[data-index="${index}"]`)
    if (list && el) list.scrollTop = el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2
  }, [index])

  const move = (next: number) => {
    const n = options.length
    onSelect(options[((next % n) + n) % n].value)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowDown":
        move(index < 0 ? 0 : index + 1)
        break
      case "ArrowUp":
        move(index < 0 ? options.length - 1 : index - 1)
        break
      case "Home":
        move(0)
        break
      case "End":
        move(options.length - 1)
        break
      case "Enter":
      case " ":
        if (index < 0) move(0)
        if (event.key === "Enter") onConfirm()
        break
      default:
        return
    }
    event.preventDefault()
  }

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label={label}
      tabIndex={0}
      aria-activedescendant={index >= 0 ? `${id}-${index}` : undefined}
      onKeyDown={onKeyDown}
      data-slot="time-picker-column"
      className={cn(
        "relative flex max-h-[min(14.625rem,var(--available-height))] w-16 flex-col gap-xxs overflow-y-auto overscroll-contain p-xs outline-none [scrollbar-width:none]",
        "focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-border-brand)"
      )}
    >
      {options.map((o, i) => {
        const isSelected = i === index
        return (
          <div
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={isSelected}
            data-index={i}
            onClick={() => onSelect(o.value)}
            className={cn(
              "flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-xs text-sm tabular-nums select-none",
              isSelected
                ? "bg-brand-solid font-semibold text-on-brand-solid forced-highlight"
                : "font-medium text-secondary hover:bg-primary-hover"
            )}
          >
            {o.label}
          </div>
        )
      })}
    </div>
  )
}

/**
 * Ô chọn giờ: bấm mở menu cột Giờ, Phút (và AM/PM). Cùng hình, cỡ với Select. Menu cách ô 4 px, bo 8,
 * viền border-secondary_alt, các cột rộng 64 ngăn bằng đường border-secondary.
 */
function TimePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  format = "12h",
  minuteStep = 5,
  size = "md",
  placeholder,
  icon,
  invalid = false,
  disabled = false,
  readOnly = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  labels: labelsProp,
  id,
  name,
  className,
  ref,
  ...aria
}: TimePickerProps) {
  const labels = useLabels("time-picker", DEFAULT_LABELS, labelsProp)
  const baseId = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp !== undefined ? valueProp : inner
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp !== undefined ? openProp : innerOpen
  const popupRef = React.useRef<HTMLDivElement>(null)

  const setOpen = (next: boolean) => {
    if (next && (disabled || readOnly)) return
    if (openProp === undefined) setInnerOpen(next)
    onOpenChange?.(next)
  }

  const t = parse(value)
  const commit = (h: number, min: number) => {
    const next = `${pad(h)}:${pad(min)}`
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }

  const hours: ColumnOption[] =
    format === "24h"
      ? Array.from({ length: 24 }, (_, h) => ({ value: h, label: pad(h) }))
      : Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: pad(i + 1) }))
  const step = Math.min(Math.max(Math.round(minuteStep), 1), 30)
  const minuteValues = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step)
  if (t && !minuteValues.includes(t.min)) minuteValues.push(t.min)
  minuteValues.sort((a, b) => a - b)
  const minutes = minuteValues.map((m) => ({ value: m, label: pad(m) }))

  const isPm = t ? t.h >= 12 : false
  const hourSelected = t ? (format === "24h" ? t.h : t.h % 12 === 0 ? 12 : t.h % 12) : null

  const setHour = (h: number) => {
    const h24 = format === "24h" ? h : (h % 12) + (isPm ? 12 : 0)
    commit(h24, t?.min ?? 0)
  }
  const setMinute = (min: number) => commit(t?.h ?? 0, min)
  const setPeriod = (pm: number) => {
    const h = t?.h ?? 0
    commit((h % 12) + (pm ? 12 : 0), t?.min ?? 0)
  }

  const display = formatTime(value, format, labels)
  const sizeIcon = size === "md" ? "size-5" : "size-4"

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={(next) => setOpen(next)}>
      <PopoverPrimitive.Trigger
        ref={ref}
        id={id}
        disabled={disabled}
        data-slot="time-picker"
        data-size={size}
        data-readonly={readOnly ? "" : undefined}
        aria-invalid={invalid || undefined}
        aria-haspopup="dialog"
        className={cn(selectTriggerVariants({ size }), "group/time-picker", className)}
        aria-describedby={aria["aria-describedby"]}
        // Tên = nhãn (aria-labelledby ngoài, hoặc aria-label qua span ẩn) + chữ đang hiện, để chứa chữ nhìn thấy (WCAG 2.5.3):
        // trình đọc đọc "Giờ hẹn 09:30 AM".
        aria-labelledby={
          aria["aria-labelledby"]
            ? `${aria["aria-labelledby"]} ${baseId}-value`
            : aria["aria-label"]
              ? `${baseId}-label ${baseId}-value`
              : undefined
        }
      >
        {aria["aria-label"] && !aria["aria-labelledby"] ? (
          <span id={`${baseId}-label`} className="sr-only">
            {aria["aria-label"]}
          </span>
        ) : null}
        <span data-slot="time-picker-icon" className={cn(
            "flex shrink-0 text-fg-quaternary [&_svg]:shrink-0",
            size === "md" ? "[&_svg:not([class*='size-'])]:size-5" : "[&_svg:not([class*='size-'])]:size-4"
          )}>
          {icon ?? <ClockIcon aria-hidden className={sizeIcon} />}
        </span>
        <span
          id={`${baseId}-value`}
          data-slot="time-picker-value"
          data-placeholder={display ? undefined : ""}
          className="min-w-0 flex-1 truncate tabular-nums data-placeholder:text-placeholder"
        >
          {display || (placeholder ?? labels.placeholder)}
        </span>
        <CircleWarningIcon
          aria-hidden
          className="hidden size-4 shrink-0 text-fg-error-secondary group-aria-invalid/time-picker:block"
        />
        <ChevronDownIcon aria-hidden className="size-4 shrink-0 text-fg-quaternary" />
      </PopoverPrimitive.Trigger>
      {name ? <input type="hidden" name={name} value={t ? `${pad(t.h)}:${pad(t.min)}` : ""} /> : null}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="start" sideOffset={4} collisionPadding={8} className="isolate z-50">
          <PopoverPrimitive.Popup
            data-slot="time-picker-content"
            aria-label={labels.dialog}
            ref={popupRef}
            initialFocus={() => popupRef.current?.querySelector<HTMLElement>("[role=listbox]") ?? true}
            className={cn(
              "flex origin-(--transform-origin) rounded-lg bg-primary text-primary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt) outline-none",
              "transition-[opacity,scale] duration-100 motion-reduce:transition-none",
              "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
              "*:data-[slot=time-picker-divider]:w-px *:data-[slot=time-picker-divider]:self-stretch *:data-[slot=time-picker-divider]:bg-(--color-border-secondary)"
            )}
          >
            <TimeColumn
              id={`${baseId}-h`}
              label={labels.hours}
              options={hours}
              selected={hourSelected}
              onSelect={setHour}
              onConfirm={() => setOpen(false)}
            />
            <span data-slot="time-picker-divider" aria-hidden />
            <TimeColumn
              id={`${baseId}-m`}
              label={labels.minutes}
              options={minutes}
              selected={t ? t.min : null}
              onSelect={setMinute}
              onConfirm={() => setOpen(false)}
            />
            {format === "12h" ? (
              <>
                <span data-slot="time-picker-divider" aria-hidden />
                <TimeColumn
                  id={`${baseId}-p`}
                  label={labels.period}
                  options={[
                    { value: 0, label: labels.am },
                    { value: 1, label: labels.pm },
                  ]}
                  selected={t ? Number(isPm) : null}
                  onSelect={setPeriod}
                  onConfirm={() => setOpen(false)}
                />
              </>
            ) : null}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { TimePicker, formatTime }
export type { TimeFormat, TimePickerLabels, TimePickerProps, TimePickerSize }
