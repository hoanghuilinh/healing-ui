"use client"

import * as React from "react"
import { CalendarIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { Input } from "@/registry/healing/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

// Figma: Date picker dropdown (1150:16803), .Date picker menu (1150:1925), .Date picker list item (1150:62).
// Bảng ánh xạ: docs/mapping/date-picker.md. Ghép Popover + Calendar như shadcn (pattern), thêm ô gõ ngày, nút Today, Cancel, Apply.
// Nút mở: Button secondary có icon lịch; chưa chọn: "Select date" (range: "Select dates"); đã chọn: "Oct 8, 2026" hoặc
// "Oct 8, 2026 – Oct 14, 2026". Lịch nổi căn mép phải nút, bo 16, viền border-secondary_alt, shadow-xl.
// single (328 rộng): lịch md, hàng ô gõ ngày (MM/DD/YYYY) và nút Today, chân Cancel, Apply chia đôi.
// range desktop (808): cột preset 152 (Today, Yesterday, This week...; mục chọn nền bg-secondary), hai lịch, mỗi lịch một
// cột 328 có vạch ngăn; chân: hai ô gõ ngày nối bằng gạch ngắn, Cancel, Apply. Dưới 768: một tháng, bỏ cột preset.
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

/** true khi màn hình từ tablet (768) trở lên; lần vẽ đầu (server) coi là desktop. */
function useWide() {
  return React.useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 768px)")
      mq.addEventListener("change", cb)
      return () => mq.removeEventListener("change", cb)
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true
  )
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}
function toText(d?: Date) {
  return d
    ? `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}`
    : ""
}
function parseText(s: string): Date | null {
  const m = /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(s)
  if (!m) return null
  const d = new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2]))
  return d.getMonth() === Number(m[1]) - 1 ? d : null
}

/** Ô gõ ngày MM/DD/YYYY (Figma Date input sm); gõ xong (Enter hoặc rời ô) thì đổi lịch. */
function DateText({
  label,
  value,
  onCommit,
}: {
  label: string
  value?: Date
  onCommit: (d: Date) => void
}) {
  const [text, setText] = React.useState(toText(value))
  const [invalid, setInvalid] = React.useState(false)
  const [prev, setPrev] = React.useState(value)
  if (prev !== value) {
    setPrev(value)
    setText(toText(value))
    setInvalid(false)
  }
  const commit = () => {
    if (text.trim() === "") return
    const d = parseText(text)
    setInvalid(!d)
    if (d) onCommit(d)
  }
  return (
    <Input
      size="sm"
      aria-label={label}
      placeholder="MM/DD/YYYY"
      inputMode="numeric"
      value={text}
      aria-invalid={invalid || undefined}
      onChange={(e) => setText(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault()
          commit()
        }
      }}
      className="min-w-0 flex-1"
    />
  )
}

type DatePickerBaseProps = {
  /** Cỡ nút mở: xs 32 (mặc định, như Figma) · sm 36 · md 40, như Button. */
  size?: "xs" | "sm" | "md"
  placeholder?: string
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
  /** Cột khoảng ngày định sẵn (desktop). false: ẩn; mảng: thay danh sách mặc định. */
  presets?: boolean | Preset[]
}

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    size = "xs",
    placeholder,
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
    range && (props as DatePickerRangeProps).presets !== false && wide
      ? Array.isArray((props as DatePickerRangeProps).presets)
        ? ((props as DatePickerRangeProps).presets as Preset[])
        : DEFAULT_PRESETS
      : null
  const dr = (draft ?? {}) as DateRange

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

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        render={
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
        }
      >
        {label ?? placeholder ?? (range ? "Select dates" : "Select date")}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        data-slot="date-picker-content"
        aria-label={range ? "Choose dates" : "Choose date"}
        className="w-auto max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-2xl border-0 p-0 shadow-xl inset-ring inset-ring-(--color-border-secondary-alt)"
      >
        <div className="flex">
          {presets ? (
            <ul
              aria-label="Date ranges"
              className="flex w-38 shrink-0 flex-col gap-xxs border-r border-secondary p-xl"
            >
              {presets.map((p) => {
                const pr = p.range(today)
                const on = sameDay(pr.from, dr.from) && sameDay(pr.to, dr.to)
                return (
                  <li key={p.label}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setDraft(pr)
                        if (pr.from) setMonth(pr.from)
                      }}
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
                  <DateText
                    label="Date"
                    value={draft as Date | undefined}
                    onCommit={(d) => {
                      setDraft(d)
                      setMonth(d)
                    }}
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
                  "flex-col items-stretch tablet:flex-row tablet:items-center tablet:justify-between"
              )}
            >
              {range ? (
                <>
                  <div className="flex items-center gap-md tablet:*:data-[slot=input]:w-50 tablet:*:data-[slot=input]:flex-none">
                    <DateText
                      label="Start date"
                      value={dr.from}
                      onCommit={(d) => {
                        setDraft({
                          from: d,
                          to: dr.to && dr.to >= d ? dr.to : undefined,
                        })
                        setMonth(d)
                      }}
                    />
                    <span aria-hidden className="text-md text-quaternary">
                      –
                    </span>
                    <DateText
                      label="End date"
                      value={dr.to}
                      onCommit={(d) =>
                        setDraft(
                          dr.from && d >= dr.from
                            ? { from: dr.from, to: d }
                            : { from: d, to: undefined }
                        )
                      }
                    />
                  </div>
                  <div className="flex justify-end gap-xl">{footerButtons}</div>
                </>
              ) : (
                footerButtons
              )}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DEFAULT_PRESETS as DATE_PICKER_PRESETS }
export type { DatePickerProps, DateRange, Preset as DatePickerPreset }
