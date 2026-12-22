"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { CalendarIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Dialog,
  DialogOverlay,
  DialogPortal,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Figma: Date picker dropdown (1150:16803), .Date picker menu (1150:1925), .Date picker list item (1150:62).
// Bảng ánh xạ: docs/mapping/date-picker.md. Ghép Popover + Calendar như shadcn (pattern), thêm ô gõ ngày, nút Today, Cancel, Apply.
// Nút mở: Button secondary có icon lịch; chưa chọn: "Select date" (range: "Select dates"); đã chọn: "Oct 8, 2026" hoặc
// "Oct 8, 2026 – Oct 14, 2026". Lịch nổi căn mép phải nút, bo 16, viền border-secondary_alt, shadow-xl.
// single (328 rộng): lịch md, hàng ô gõ ngày (MM/DD/YYYY) và nút Today, chân Cancel, Apply chia đôi.
// range desktop (808): cột preset 152 (Today, Yesterday, This week...; mục chọn nền bg-secondary), hai lịch, mỗi lịch một
// cột 328 có vạch ngăn; chân: hai Date input nối bằng gạch ngắn, Cancel, Apply. Dưới 1024: một tháng, cột preset thay bằng Select dưới hai ô ngày.
// Chọn trong lịch chỉ là nháp; Apply mới đổi giá trị, Cancel hoặc Esc giữ giá trị cũ.

type Preset = { label: string; range: (today: Date) => DateRange }

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7))

const DEFAULT_PRESETS: Preset[] = [
  { label: "Today", range: (t) => ({ from: t, to: t }) },
  {
    label: "Yesterday",
    range: (t) => ({ from: addDays(t, -1), to: addDays(t, -1) }),
  },
  {
    label: "This week",
    range: (t) => ({ from: startOfWeek(t), to: addDays(startOfWeek(t), 6) }),
  },
  {
    label: "Last week",
    range: (t) => ({
      from: addDays(startOfWeek(t), -7),
      to: addDays(startOfWeek(t), -1),
    }),
  },
  {
    label: "This month",
    range: (t) => ({
      from: new Date(t.getFullYear(), t.getMonth(), 1),
      to: new Date(t.getFullYear(), t.getMonth() + 1, 0),
    }),
  },
  {
    label: "Last month",
    range: (t) => ({
      from: new Date(t.getFullYear(), t.getMonth() - 1, 1),
      to: new Date(t.getFullYear(), t.getMonth(), 0),
    }),
  },
  {
    label: "This year",
    range: (t) => ({
      from: new Date(t.getFullYear(), 0, 1),
      to: new Date(t.getFullYear(), 11, 31),
    }),
  },
  {
    label: "Last year",
    range: (t) => ({
      from: new Date(t.getFullYear() - 1, 0, 1),
      to: new Date(t.getFullYear() - 1, 11, 31),
    }),
  },
]

const sameDay = (a?: Date, b?: Date) =>
  !!a && !!b && a.toDateString() === b.toDateString()

/** true khi màn hình từ desktop (1024) trở lên; lần vẽ đầu (server) coi là desktop. Range hai tháng rộng 808 nên tablet dùng một tháng (Figma modal: tablet dùng bản mobile). */
function useWide() {
  return React.useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 1024px)")
      mq.addEventListener("change", cb)
      return () => mq.removeEventListener("change", cb)
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true
  )
}

type DatePickerBaseProps = {
  /** Cỡ nút mở: xs 32 (mặc định, như Figma) · sm 36 · md 40, như Button. */
  size?: "xs" | "sm" | "md"
  placeholder?: string
  /**
   * Khung lịch: dropdown (Popover dưới nút, mặc định; Figma Date picker dropdown) · modal (hộp thoại giữa màn hình,
   * Figma Date picker modal) · sheet (Bottom sheet cho di động, Figma Date picker sheet).
   */
  presentation?: "dropdown" | "modal" | "sheet"
  /** Ngày không chọn được (truyền xuống Calendar). */
  isDateDisabled?: (date: Date) => boolean
  /** Khoá cả nút mở. */
  disabled?: boolean
  today?: Date
  locale?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

type DatePickerSingleProps = DatePickerBaseProps & {
  mode?: "single"
  value?: Date
  defaultValue?: Date
  onValueChange?: (value: Date | undefined) => void
}

type DatePickerRangeProps = DatePickerBaseProps & {
  mode: "range"
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange) => void
  /** Khoảng ngày định sẵn: desktop là cột bên trái, dưới 1024 là Select dưới hai ô ngày. false: ẩn; mảng: thay danh sách mặc định. */
  presets?: boolean | Preset[]
}

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

function DatePickerRoot(props: DatePickerProps) {
  const {
    mode = "single",
    size = "xs",
    placeholder,
    presentation = "dropdown",
    isDateDisabled,
    disabled,
    today: todayProp,
    locale = "en-US",
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    className,
  } = props
  const aria = {
    "aria-label": props["aria-label"],
    "aria-labelledby": props["aria-labelledby"],
    "aria-describedby": props["aria-describedby"],
  }
  const range = mode === "range"
  const today = React.useMemo(() => {
    const t = todayProp ?? new Date()
    return new Date(t.getFullYear(), t.getMonth(), t.getDate())
  }, [todayProp])

  const [inner, setInner] = React.useState<Date | DateRange | undefined>(
    props.defaultValue
  )
  const value = (props.value !== undefined ? props.value : inner) as
    Date | DateRange | undefined
  const commit = (v: Date | DateRange | undefined) => {
    if (props.value === undefined) setInner(v)
    ;(
      props.onValueChange as
        ((v: Date | DateRange | undefined) => void) | undefined
    )?.(v)
  }

  const [openInner, setOpenInner] = React.useState(defaultOpen)
  const open = openProp ?? openInner
  const [draft, setDraft] = React.useState<Date | DateRange | undefined>(value)
  const anchor =
    (range
      ? (value as DateRange | undefined)?.from
      : (value as Date | undefined)) ?? today
  const [month, setMonth] = React.useState(anchor)
  const setOpen = (next: boolean) => {
    if (next) {
      setDraft(value)
      setMonth(anchor)
    }
    if (openProp === undefined) setOpenInner(next)
    onOpenChange?.(next)
  }

  const wide = useWide()
  const fmt = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    [locale]
  )
  const r = (value ?? {}) as DateRange
  const label = range
    ? r.from
      ? `${fmt.format(r.from)}${r.to ? ` – ${fmt.format(r.to)}` : ""}`
      : undefined
    : value
      ? fmt.format(value as Date)
      : undefined

  const presets =
    range && (props as DatePickerRangeProps).presets !== false
      ? Array.isArray((props as DatePickerRangeProps).presets)
        ? ((props as DatePickerRangeProps).presets as Preset[])
        : DEFAULT_PRESETS
      : null
  const dr = (draft ?? {}) as DateRange
  const activePreset = presets?.find((p) => {
    const pr = p.range(today)
    return sameDay(pr.from, dr.from) && sameDay(pr.to, dr.to)
  })
  const applyPreset = (p: Preset) => {
    const pr = p.range(today)
    setDraft(pr)
    if (pr.from) setMonth(pr.from)
  }

  const footerButtons = (
    <>
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => setOpen(false)}
        className={range ? undefined : "flex-1"}
      >
        Cancel
      </Button>
      <Button
        size="sm"
        onClick={() => {
          commit(draft)
          setOpen(false)
        }}
        className={range ? undefined : "flex-1"}
      >
        Apply
      </Button>
    </>
  )

  const triggerButton = (
    <Button
      size={size}
      hierarchy="secondary"
      iconLeading={<CalendarIcon />}
      aria-haspopup="dialog"
      data-slot="date-picker-trigger"
      data-placeholder={label ? undefined : ""}
      className={className}
      {...aria}
    />
  )
  const triggerText =
    label ?? placeholder ?? (range ? "Select dates" : "Select date")
  const dialogLabel = range ? "Choose dates" : "Choose date"

  if (presentation === "sheet") {
    const days =
      dr.from && dr.to
        ? Math.round((dr.to.getTime() - dr.from.getTime()) / 86400000) + 1
        : 0
    const short = new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
    })
    return (
      <Drawer side="bottom" open={open} onOpenChange={setOpen}>
        <DrawerTrigger disabled={disabled} render={triggerButton}>
          {triggerText}
        </DrawerTrigger>
        <DrawerContent type="sheet" data-slot="date-picker-content">
          <DrawerHeader divider={false}>
            <DrawerTitle>{range ? "Select dates" : "Select date"}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="items-center">
            {range ? (
              <Calendar
                mode="range"
                selected={dr}
                onSelect={(v) => setDraft(v)}
                month={month}
                onMonthChange={setMonth}
                disabled={isDateDisabled}
                today={today}
                locale={locale}
              />
            ) : (
              <Calendar
                selected={draft as Date | undefined}
                onSelect={(d) => setDraft(d)}
                month={month}
                onMonthChange={setMonth}
                disabled={isDateDisabled}
                today={today}
                locale={locale}
              />
            )}
          </DrawerBody>
          {range ? (
            <DrawerFooter layout="end" className="items-center">
              <p
                aria-live="polite"
                className="mr-auto text-sm font-medium text-secondary"
              >
                {dr.from
                  ? `${short.format(dr.from)}${dr.to ? ` – ${short.format(dr.to)}, ${days} ${days === 1 ? "day" : "days"}` : ""}`
                  : "No dates selected"}
              </p>
              <Button
                size="lg"
                disabled={!dr.from}
                onClick={() => {
                  commit(draft)
                  setOpen(false)
                }}
              >
                Apply
              </Button>
            </DrawerFooter>
          ) : (
            <DrawerFooter>
              <Button
                size="lg"
                hierarchy="secondary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  commit(draft)
                  setOpen(false)
                }}
              >
                Apply
              </Button>
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>
    )
  }

  const panel = (
    <div className="flex">
      {presets && wide ? (
        <ul
          aria-label="Date ranges"
          className="flex w-38 shrink-0 flex-col gap-xxs border-r border-secondary p-xl"
        >
          {presets.map((p) => {
            const on = activePreset === p
            return (
              <li key={p.label}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => applyPreset(p)}
                  className={cn(
                    "flex h-9 w-full cursor-pointer items-center rounded-md px-xl text-left text-sm font-medium text-secondary outline-none",
                    "transition-colors duration-100 hover:bg-primary-hover focus-visible:shadow-focus-ring motion-reduce:transition-none",
                    on && "bg-secondary text-secondary-hover"
                  )}
                >
                  {p.label}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
      <div className="flex flex-col">
        {range ? (
          <Calendar
            mode="range"
            numberOfMonths={wide ? 2 : 1}
            selected={dr}
            onSelect={(v) => setDraft(v)}
            month={month}
            onMonthChange={setMonth}
            disabled={isDateDisabled}
            today={today}
            locale={locale}
            className="gap-0 *:data-[slot=calendar-month]:box-content *:data-[slot=calendar-month]:px-4xl *:data-[slot=calendar-month]:py-3xl [&>[data-slot=calendar-month]+[data-slot=calendar-month]]:shadow-[inset_1px_0_0_var(--color-border-secondary)]"
          />
        ) : (
          <div className="flex flex-col gap-2xl px-4xl py-3xl">
            <Calendar
              selected={draft as Date | undefined}
              onSelect={(d) => setDraft(d)}
              month={month}
              onMonthChange={setMonth}
              disabled={isDateDisabled}
              today={today}
              locale={locale}
            />
            <div className="flex w-70 items-center gap-xl">
              <DateInput
                size="sm"
                aria-label="Date"
                value={draft as Date | undefined}
                onValueChange={(d) => {
                  setDraft(d)
                  if (d) setMonth(d)
                }}
                className="flex-1"
              />
              <Button
                size="sm"
                hierarchy="secondary"
                onClick={() => {
                  setDraft(today)
                  setMonth(today)
                }}
              >
                Today
              </Button>
            </div>
          </div>
        )}
        <div
          className={cn(
            "flex w-0 min-w-full items-center gap-xl p-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)]",
            range &&
              "flex-col items-stretch desktop:flex-row desktop:items-center desktop:justify-between"
          )}
        >
          {range ? (
            <>
              <div className="flex items-center gap-md *:data-date-input:flex-1 desktop:*:data-date-input:w-50 desktop:*:data-date-input:flex-none">
                <DateInput
                  size="sm"
                  aria-label="Start date"
                  value={dr.from}
                  onValueChange={(d) => {
                    setDraft({
                      from: d,
                      to: d && dr.to && dr.to >= d ? dr.to : undefined,
                    })
                    if (d) setMonth(d)
                  }}
                />
                <span aria-hidden className="text-md text-quaternary">
                  –
                </span>
                <DateInput
                  size="sm"
                  aria-label="End date"
                  value={dr.to}
                  onValueChange={(d) =>
                    setDraft(
                      !d || (dr.from && d >= dr.from)
                        ? { from: dr.from, to: d }
                        : { from: d, to: undefined }
                    )
                  }
                />
              </div>
              {presets && !wide ? (
                <Select
                  size="sm"
                  items={presets.map((p) => ({
                    value: p.label,
                    label: p.label,
                  }))}
                  value={activePreset?.label ?? null}
                  onValueChange={(v) => {
                    const p = presets.find((x) => x.label === v)
                    if (p) applyPreset(p)
                  }}
                >
                  <SelectTrigger aria-label="Date ranges">
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    {presets.map((p) => (
                      <SelectItem key={p.label} value={p.label}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : null}
              <div className="flex justify-end gap-xl">{footerButtons}</div>
            </>
          ) : (
            footerButtons
          )}
        </div>
      </div>
    </div>
  )
  const shell =
    "overflow-hidden rounded-2xl bg-primary text-sm text-primary shadow-xl inset-ring inset-ring-(--color-border-secondary-alt) outline-none"

  if (presentation === "modal") {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger disabled={disabled} render={triggerButton}>
          {triggerText}
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay />
          <DialogPrimitive.Popup
            data-slot="date-picker-content"
            aria-label={dialogLabel}
            className={cn(
              shell,
              "fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto",
              "transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
            )}
          >
            {panel}
          </DialogPrimitive.Popup>
        </DialogPortal>
      </Dialog>
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger disabled={disabled} render={triggerButton}>
        {triggerText}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        data-slot="date-picker-content"
        aria-label={dialogLabel}
        className={cn(
          shell,
          "w-auto max-w-[calc(100vw-2rem)] gap-0 border-0 p-0"
        )}
      >
        {panel}
      </PopoverContent>
    </Popover>
  )
}

// "Hôm nay" đọc giờ máy, Next (Cache Components) không cho đọc khi dựng trang tĩnh nếu không có Suspense: bọc sẵn ở đây.
function DatePicker(props: DatePickerProps) {
  return (
    <React.Suspense
      fallback={
        <Button hierarchy="secondary" size={props.size ?? "xs"} iconLeading={<CalendarIcon />} disabled className={props.className}>
          {props.placeholder ?? (props.mode === "range" ? "Select dates" : "Select date")}
        </Button>
      }
    >
      <DatePickerRoot {...props} />
    </React.Suspense>
  )
}

export { DatePicker, DEFAULT_PRESETS as DATE_PICKER_PRESETS }
export type { DatePickerProps, DateRange, Preset as DatePickerPreset }
