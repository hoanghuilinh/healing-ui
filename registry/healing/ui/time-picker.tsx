"use client"

import * as React from "react"
import * as ReactDOM from "react-dom"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ClockIcon from "@healing-icons/react/outline/clock"

import { plainDigits } from "@/registry/healing/lib/digits"
import { FieldOwner, FieldSide } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { matchesMedia } from "@/registry/healing/lib/media-query"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import {
  formatTime,
  parseTime,
  periodFirst,
  timeFormatOf,
  toTime,
  useTimeText,
  type TimeFormat,
} from "@/registry/healing/lib/time"
import { cn } from "@/registry/healing/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"

// Time picker theo Figma Time picker 17010:24086 và .Time picker menu 17010:22117
// (docs/mapping/time-picker.md).
// shadcn chưa có. Ô gõ được theo mẫu Date Picker Combobox của APG: ô là combobox mở một hộp thoại; khung là InputGroup, cùng
// hình với Select. Menu là Base UI Popover chứa các cột listbox Giờ, Phút (và Buổi khi 12h). Giá trị luôn là chuỗi "HH:mm" 24 giờ.
// Gõ: "930", "9:30", "9h30", "9 30 pm" đều hiểu; Enter hoặc rời ô thì nhận, Esc bỏ chữ đang gõ.
// Phím: ↓ ↑ mở menu và vào cột Giờ. Trong cột: ↑ ↓ đổi giá trị ngay, Home End, gõ số để nhảy tới, Tab sang cột kế,
// Enter xác nhận và đóng, Esc đóng; đóng thì focus về ô. Đổi giá trị không tự đóng (WCAG 3.2.2).
// Chuột: bấm ô thì mở menu, con trỏ gõ ở lại trong ô. Màn cảm ứng: bấm ô thì vào thẳng menu, không bật bàn phím ảo.

type TimePickerSize = "xs" | "sm" | "md"

type TimePickerLabels = {
  dialog: string
  hours: string
  minutes: string
  period: string
  am: string
  pm: string
  placeholder: string
  /** Câu lỗi khi chữ gõ vào không đọc được, kèm một giờ mẫu ("09:30 AM"). */
  invalid: (example: string) => string
}

const DEFAULT_LABELS: TimePickerLabels = {
  dialog: "Choose time",
  hours: "Hours",
  minutes: "Minutes",
  period: "Period",
  am: "AM",
  pm: "PM",
  placeholder: "Select time",
  invalid: (example) => `Enter a time like ${example}`,
}

type TimePickerProps = {
  value?: string | null
  defaultValue?: string | null
  /** Giá trị mới dạng "HH:mm" 24 giờ; null khi xoá trắng ô. */
  onValueChange?: (value: string | null) => void
  /** 12h có cột AM/PM, giờ 01 đến 12; 24h giờ 00 đến 23. Mặc định theo ngôn ngữ của LabelsProvider; không có thì 12h (Figma). */
  format?: TimeFormat
  /** Bước phút trong menu. Mặc định 5. Gõ tay thì nhận đúng phút đã gõ. */
  minuteStep?: number
  /** Cao ô 32, 36, 40 (Figma xs · sm · md). Mặc định md. */
  size?: TimePickerSize
  placeholder?: string
  /** Icon trước giá trị (Figma slot icon). Mặc định đồng hồ. */
  icon?: React.ReactNode
  /** Lỗi từ form; chữ gõ vào không đọc được thì ô tự báo lỗi. */
  invalid?: boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  labels?: Partial<TimePickerLabels>
  id?: string
  name?: string
  className?: string
  /** Ô gõ, để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLInputElement>
  /** Focus rời cả ô lẫn menu giờ. */
  onBlur?: React.FocusEventHandler<HTMLElement>
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

const pad = (n: number) => String(n).padStart(2, "0")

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
function TimeColumn({
  id,
  label,
  options,
  selected,
  onSelect,
  onConfirm,
}: ColumnProps) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const index = options.findIndex((o) => o.value === selected)

  React.useEffect(() => {
    if (index < 0) return
    // Đưa ô đang chọn vào giữa cột (chỉ cuộn cột, không cuộn trang).
    const list = listRef.current
    const el = list?.querySelector<HTMLElement>(`[data-index="${index}"]`)
    if (list && el)
      list.scrollTop =
        el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2
  }, [index])

  const move = (next: number) => {
    const n = options.length
    onSelect(options[((next % n) + n) % n]!.value)
  }

  // Gõ số (hoặc chữ đầu của AM, PM) để nhảy tới: 1 rồi 2 gõ liền nhau là 12.
  const typed = React.useRef({ text: "", at: 0 })
  const typeahead = (key: string, at: number) => {
    const plain = (o: ColumnOption) =>
      o.label.toLowerCase().replace(/^0(?=\d)/, "")
    const find = (text: string) =>
      options.find((o) => plain(o) === text) ??
      options.find(
        (o) =>
          o.label.toLowerCase().startsWith(text) || plain(o).startsWith(text)
      )
    const joined = at - typed.current.at < 800 ? typed.current.text + key : key
    const found = find(joined)
    typed.current = { text: found ? joined : key, at }
    const target = found ?? find(key)
    if (target) onSelect(target.value)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (
      event.key.length === 1 &&
      event.key !== " " &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      typeahead(plainDigits(event.key).toLowerCase(), event.timeStamp)
      return
    }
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
        "relative flex max-h-[min(14.625rem,var(--available-height))] w-16 [scrollbar-width:none] flex-col gap-xxs overflow-y-auto overscroll-contain p-xs outline-none [&::-webkit-scrollbar]:hidden",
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
                ? "forced-highlight bg-brand-solid font-semibold text-on-brand-solid"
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

// Khung cùng số đo với Select: icon 16 (xs, sm) hoặc 20 (md), icon lỗi và mũi tên 16, lề phải 8, 10, 12.
// Mở: viền brand 2 dù focus đang ở menu.
const FRAME = [
  "cursor-pointer data-popup-open:after:inset-ring-2 data-popup-open:after:inset-ring-(--color-border-brand)",
  "data-popup-open:has-[[aria-invalid=true]]:after:inset-ring-(--color-border-error) data-disabled:cursor-not-allowed",
  "has-[[readonly]]:cursor-default",
  "[&>[data-slot=input-group-addon]]:cursor-[inherit]",
]
const END: Record<TimePickerSize, string> = {
  xs: "pe-md",
  sm: "pe-lg",
  md: "pe-xl",
}

/**
 * Ô chọn giờ: gõ thẳng ("930", "9h30", "9:30 pm") hoặc bấm mở menu cột Giờ, Phút (và AM/PM). Cùng hình, cỡ với Select.
 * Menu cách ô 4 px, bo 8, viền border-secondary_alt, các cột rộng 64 ngăn bằng đường border-secondary.
 */
function TimePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  format: formatProp,
  minuteStep = 5,
  size = "md",
  placeholder,
  icon,
  invalid = false,
  disabled = false,
  readOnly = false,
  required,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  labels: labelsProp,
  name,
  className,
  ref,
  ...names
}: TimePickerProps) {
  const dir = usePortalDir()
  const labels = useLabels("time-picker", DEFAULT_LABELS, labelsProp)
  const locale = useLocale()
  const format = formatProp ?? timeFormatOf(locale)
  const baseId = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp !== undefined ? valueProp : inner
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp ?? innerOpen
  const change = (next: string | null) => {
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }
  const inputRef = React.useRef<HTMLInputElement>(null)
  // Ô ẩn mang giá trị cho Field; null khi đứng ngoài Field.
  const ownerRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => inputRef.current!, [])
  const field = useTimeText({
    value,
    format,
    labels,
    locale,
    onChange: change,
  })
  const box = useFormReset(
    inputRef,
    () => {
      setInner(defaultValue)
      field.edit(null)
    },
    valueProp
  )
  // Chữ không đọc được: đặt câu lỗi cho ô bằng setCustomValidity, nên trình duyệt không cho gửi form và FieldError hiện được
  // câu đó. Đặt ngay trong sự kiện vì Field đọc nó ở cùng sự kiện.
  const problem = (wrong: boolean) =>
    wrong ? labels.invalid(formatTime("09:30", format, labels, locale)) : ""
  const report = ({ wrong }: { wrong: boolean }) => {
    inputRef.current?.setCustomValidity(problem(wrong))
    ownerRef.current?.setCustomValidity(problem(wrong))
    return !wrong
  }
  React.useLayoutEffect(() => void report(field))
  const edit = (text: string | null) => report(field.edit(text))
  const settle = () => report(field.settle())
  const frameRef = React.useRef<HTMLDivElement>(null)
  const popupRef = React.useRef<HTMLDivElement>(null)
  /** Mở bằng chuột: con trỏ gõ ở lại trong ô. */
  const stay = React.useRef(false)

  const setOpen = (next: boolean) => {
    if (next === open || (next && (disabled || readOnly))) return
    if (openProp === undefined) setInnerOpen(next)
    onOpenChange?.(next)
  }
  const show = (keepInInput: boolean) => {
    stay.current = keepInInput
    setOpen(true)
  }
  const firstColumn = () =>
    popupRef.current?.querySelector<HTMLElement>("[role=listbox]") ?? null

  // Đang gõ mà đã đọc được thì menu đi theo ngay, chưa đổi giá trị.
  const t = parseTime(field.typed ?? value)
  const pick = (h: number, min: number) => {
    const next = toTime(h, min)
    edit(null)
    if (next !== value) change(next)
  }

  const hours: ColumnOption[] =
    format === "24h"
      ? Array.from({ length: 24 }, (_, h) => ({ value: h, label: pad(h) }))
      : Array.from({ length: 12 }, (_, i) => ({
          value: i + 1,
          label: pad(i + 1),
        }))
  const step = Math.min(Math.max(Math.round(minuteStep), 1), 30)
  const minuteValues = Array.from(
    { length: Math.ceil(60 / step) },
    (_, i) => i * step
  )
  if (t && !minuteValues.includes(t.min)) minuteValues.push(t.min)
  minuteValues.sort((a, b) => a - b)
  const minutes = minuteValues.map((m) => ({ value: m, label: pad(m) }))

  const isPm = t ? t.h >= 12 : false
  const hourSelected = t ? (format === "24h" ? t.h : t.h % 12 || 12) : null
  const setHour = (h: number) =>
    pick(format === "24h" ? h : (h % 12) + (isPm ? 12 : 0), t?.min ?? 0)
  const setMinute = (min: number) => pick(t?.h ?? 0, min)
  const setPeriod = (pm: number) =>
    pick(((t?.h ?? 0) % 12) + (pm ? 12 : 0), t?.min ?? 0)

  const divider = (
    <span
      data-slot="time-picker-divider"
      aria-hidden
      className="w-px self-stretch bg-(--color-border-secondary)"
    />
  )
  const period =
    format === "12h" ? (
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
    ) : null
  const before = !!period && periodFirst(locale)

  return (
    <FieldOwner
      {...names}
      name={name}
      value={value ?? ""}
      draft={field.text}
      required={required && !readOnly}
      disabled={disabled}
      problem={problem(field.wrong)}
      wrong
      inputRef={ownerRef}
    >
      {({ disabled, attrs, typed, input, frame }) => (
        <PopoverPrimitive.Root
          open={open}
          onOpenChange={(next, { reason, event }) => {
            // Bấm lại vào chính ô không phải bấm ra ngoài: ô tự lo mở, đóng.
            if (
              reason === "outside-press" &&
              frameRef.current?.contains(event.target as Node)
            )
              return
            setOpen(next)
          }}
        >
          <InputGroup
            {...frame}
            ref={frameRef}
            size={size}
            disabled={disabled}
            data-slot="time-picker"
            data-popup-open={open ? "" : undefined}
            className={cn(FRAME, className)}
            onMouseDown={(e) => {
              // Bấm icon, mũi tên: giữ con trỏ gõ trong ô, không để ô mất focus rồi có lại.
              // Bấm mở menu khi chữ đang được chọn hết: giữ nguyên phần chọn, gõ là thay luôn.
              const input = inputRef.current!
              const { selectionStart, selectionEnd, value } = input
              const all =
                document.activeElement === input &&
                selectionStart === 0 &&
                selectionEnd === value.length
              if (e.target !== input || (all && !open)) e.preventDefault()
            }}
            onClick={(e) => {
              if (disabled || readOnly) return
              // Bấm nhãn: trình duyệt gửi click sang ô kèm toạ độ của nhãn. Khi đó chỉ focus, không mở menu.
              const { clientX: x, clientY: y, detail } = e
              const box = e.currentTarget.getBoundingClientRect()
              const inside =
                x >= box.left &&
                x <= box.right &&
                y >= box.top &&
                y <= box.bottom
              if (detail > 0 && !inside) return
              const input = inputRef.current!
              if (e.target !== input) input.focus()
              if (open) {
                if (e.target !== input) setOpen(false)
                return
              }
              // Bấm mở menu thì chọn hết chữ, gõ là thay luôn; bấm lần nữa mới đặt con trỏ vào giữa chữ. Kéo chọn chữ thì giữ phần đã chọn.
              if (input.selectionStart === input.selectionEnd) input.select()
              show(!matchesMedia("(pointer: coarse)"))
            }}
          >
            <InputGroupAddon
              data-slot="time-picker-icon"
              className={
                size === "md"
                  ? undefined
                  : "[&_svg:not([class*='size-'])]:size-4!"
              }
            >
              {icon ?? <ClockIcon aria-hidden />}
            </InputGroupAddon>
            <FieldSide>
              <PopoverPrimitive.Trigger
                nativeButton={false}
                id={attrs.id}
                disabled={disabled}
                render={
                  <InputGroupInput
                    {...typed}
                    ref={box}
                    role="combobox"
                    type="text"
                    // Màn cảm ứng: chọn giờ trong menu, không bật bàn phím ảo. Bàn phím thật vẫn gõ được.
                    inputMode="none"
                    autoComplete="off"
                    spellCheck={false}
                    value={field.text}
                    placeholder={placeholder ?? labels.placeholder}
                    readOnly={readOnly}
                    required={required}
                    aria-invalid={
                      invalid || field.wrong || typed["aria-invalid"]
                    }
                    className="cursor-[inherit] text-ellipsis tabular-nums"
                    onChange={(e) => edit(e.target.value)}
                    onBlur={(e) => {
                      // Đổi cửa sổ trình duyệt: ô vẫn là phần tử đang focus, để yên cho gõ tiếp.
                      if (document.activeElement !== e.currentTarget) settle()
                    }}
                    // Mở, đóng do khung lo: bỏ phần bấm của nút (Enter, Space, click) mà Popover gắn vào ô.
                    onClick={(e) => e.preventBaseUIHandler()}
                    onKeyUp={(e) => e.preventBaseUIHandler()}
                    onKeyDown={(e) => {
                      e.preventBaseUIHandler()
                      if (
                        e.nativeEvent.isComposing ||
                        e.keyCode === 229 ||
                        readOnly
                      )
                        return
                      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                        e.preventDefault()
                        settle()
                        if (open) firstColumn()?.focus()
                        else show(false)
                      } else if (e.key === "Enter") {
                        // Menu đang mở thì Enter là xác nhận, chưa gửi form. Chữ chưa thành giờ thì form tự chặn và nêu câu lỗi.
                        if (settle() && open) e.preventDefault()
                        setOpen(false)
                      } else if (e.key === "Tab") {
                        // Gõ xong rồi Tab là sang ô kế: đóng menu trước khi trình duyệt chuyển focus.
                        if (field.editing && open)
                          ReactDOM.flushSync(() => setOpen(false))
                      } else if (e.key === "Escape" && field.editing) {
                        // Đang gõ: Esc chỉ bỏ chữ đang gõ, không đóng Dialog bên ngoài.
                        e.stopPropagation()
                        e.nativeEvent.stopImmediatePropagation()
                        edit(null)
                        setOpen(false)
                      }
                    }}
                  />
                }
              />
            </FieldSide>
            <InputGroupAddon
              align="inline-end"
              aria-hidden="true"
              className={END[size]}
            >
              <ChevronDownIcon className="size-4" />
            </InputGroupAddon>
            {input}
          </InputGroup>
          <PopoverPrimitive.Portal dir={dir}>
            <PopoverPrimitive.Positioner
              anchor={frameRef}
              side="bottom"
              align="start"
              sideOffset={4}
              collisionPadding={8}
              className="isolate z-50 print:hidden"
            >
              <PopoverPrimitive.Popup
                {...frame}
                data-slot="time-picker-content"
                aria-label={labels.dialog}
                ref={popupRef}
                initialFocus={() =>
                  stay.current ? false : (firstColumn() ?? true)
                }
                finalFocus={() =>
                  popupRef.current?.contains(document.activeElement)
                    ? inputRef.current
                    : false
                }
                className={cn(
                  "flex origin-(--transform-origin) rounded-lg bg-primary text-primary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt) outline-none",
                  "transition-[opacity,scale] duration-100 motion-reduce:transition-none",
                  "data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
                )}
              >
                {before ? period : null}
                {before ? divider : null}
                {/* Giờ đứng bên trái phút ở mọi ngôn ngữ, như 10:30 trong ô; AM, PM đứng theo chiều của trang. */}
                <div dir="ltr" className="flex">
                  <TimeColumn
                    id={`${baseId}-h`}
                    label={labels.hours}
                    options={hours}
                    selected={hourSelected}
                    onSelect={setHour}
                    onConfirm={() => setOpen(false)}
                  />
                  {divider}
                  <TimeColumn
                    id={`${baseId}-m`}
                    label={labels.minutes}
                    options={minutes}
                    selected={t ? t.min : null}
                    onSelect={setMinute}
                    onConfirm={() => setOpen(false)}
                  />
                </div>
                {period && !before ? divider : null}
                {before ? null : period}
              </PopoverPrimitive.Popup>
            </PopoverPrimitive.Positioner>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      )}
    </FieldOwner>
  )
}

export { TimePicker, formatTime }
export type { TimeFormat, TimePickerLabels, TimePickerProps, TimePickerSize }
