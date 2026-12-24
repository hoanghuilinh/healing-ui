"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { CalendarIcon, ClockIcon } from "@healing-icons/react"

import { useLabels, useLocale } from "@/registry/healing/lib/labels"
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
import { ScrollArea } from "@/registry/healing/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"

// Figma: Date picker dropdown (1150:16803), .Date picker menu (1150:1925), .Date picker list item (1150:62).
// Bảng ánh xạ: docs/mapping/date-picker.md. Ghép Popover + Calendar như shadcn (pattern), thêm ô gõ ngày, nút Today, Cancel, Apply.
// Nút mở: Button secondary có icon lịch; chưa chọn: "Select date" (range: "Select dates"); đã chọn: "Oct 8, 2026" hoặc
// "Oct 8, 2026 – Oct 14, 2026". Lịch nổi căn mép phải nút, bo 16, viền border-secondary_alt, shadow-xl.
// single (328 rộng): lịch md, hàng ô gõ ngày (MM/DD/YYYY) và nút Today, chân Cancel, Apply chia đôi.
// range desktop (808): cột preset 152 (Today, Yesterday, This week...; mục chọn nền bg-secondary), hai lịch, mỗi lịch một
// cột 328 có vạch ngăn; chân: hai Date input nối bằng gạch ngắn, Cancel, Apply. Dưới 1024: một tháng, cột preset thay bằng Select dưới hai ô ngày.
// times (Figma available-times, 528 rộng): thêm cột "Available times" 200 bên phải lịch; dưới 768 cột này thành Select dưới ô ngày.
// Chọn trong lịch chỉ là nháp; Apply mới đổi giá trị, Cancel hoặc Esc giữ giá trị cũ.

/** Giờ chọn được, dạng 24 giờ "HH:mm"; disabled: đã kín, vẫn hiện nhưng không chọn được. */
type TimeOption = string | { value: string; disabled?: boolean }

type Preset = { label: string; range: (today: Date) => DateRange }

const LABELS = {
  selectDate: "Select date",
  selectDates: "Select dates",
  chooseDate: "Choose date",
  chooseDates: "Choose dates",
  cancel: "Cancel",
  apply: "Apply",
  date: "Date",
  start: "Start date",
  end: "End date",
  time: "Time",
  selectTime: "Select time",
  availableTimes: "Available times",
  noDates: "No dates selected",
  /** Số ngày của khoảng đang chọn. */
  days: (count: number) => (count === 1 ? "1 day" : `${count} days`),
  ranges: "Date ranges",
  selectRange: "Select range",
  today: "Today",
  yesterday: "Yesterday",
  thisWeek: "This week",
  lastWeek: "Last week",
  thisMonth: "This month",
  lastMonth: "Last month",
  thisYear: "This year",
  lastYear: "Last year",
}
type PresetKey = Extract<
  keyof typeof LABELS,
  "today" | "yesterday" | `${"this" | "last"}${"Week" | "Month" | "Year"}`
>

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7))

/** Danh sách mặc định; tên đổi theo LabelsProvider, kể cả khi dùng lại trong presets. */
const DEFAULT_PRESETS: (Preset & { key: PresetKey })[] = [
  { key: "today", label: LABELS.today, range: (t) => ({ from: t, to: t }) },
  {
    key: "yesterday",
    label: LABELS.yesterday,
    range: (t) => ({ from: addDays(t, -1), to: addDays(t, -1) }),
  },
  {
    key: "thisWeek",
    label: LABELS.thisWeek,
    range: (t) => ({ from: startOfWeek(t), to: addDays(startOfWeek(t), 6) }),
  },
  {
    key: "lastWeek",
    label: LABELS.lastWeek,
    range: (t) => ({
      from: addDays(startOfWeek(t), -7),
      to: addDays(startOfWeek(t), -1),
    }),
  },
  {
    key: "thisMonth",
    label: LABELS.thisMonth,
    range: (t) => ({
      from: new Date(t.getFullYear(), t.getMonth(), 1),
      to: new Date(t.getFullYear(), t.getMonth() + 1, 0),
    }),
  },
  {
    key: "lastMonth",
    label: LABELS.lastMonth,
    range: (t) => ({
      from: new Date(t.getFullYear(), t.getMonth() - 1, 1),
      to: new Date(t.getFullYear(), t.getMonth(), 0),
    }),
  },
  {
    key: "thisYear",
    label: LABELS.thisYear,
    range: (t) => ({
      from: new Date(t.getFullYear(), 0, 1),
      to: new Date(t.getFullYear(), 11, 31),
    }),
  },
  {
    key: "lastYear",
    label: LABELS.lastYear,
    range: (t) => ({
      from: new Date(t.getFullYear() - 1, 0, 1),
      to: new Date(t.getFullYear() - 1, 11, 31),
    }),
  },
]

const timeOf = (d: Date) =>
  `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
const withTime = (d: Date, time: string) => {
  const [h, m] = time.split(":").map(Number)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m)
}

const sameDay = (a?: Date, b?: Date) =>
  !!a && !!b && a.toDateString() === b.toDateString()

/** true khi màn hình khớp query, mặc định từ desktop (1024) trở lên; lần vẽ đầu (server) coi là desktop. Range hai tháng rộng 808 nên tablet dùng một tháng (Figma modal: tablet dùng bản mobile). */
function useWide(query = "(min-width: 1024px)") {
  return React.useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query)
      mq.addEventListener("change", cb)
      return () => mq.removeEventListener("change", cb)
    },
    () => window.matchMedia(query).matches,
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
  /** Ngày có sự kiện: chấm dưới số (truyền xuống Calendar). */
  hasEvent?: (date: Date) => boolean
  /** Khoá cả nút mở. */
  disabled?: boolean
  today?: Date
  /** Ngôn ngữ của lịch, chữ trên nút và ô gõ ngày. Mặc định theo LabelsProvider, rồi en-US. */
  locale?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  /** Nút mở, để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLButtonElement>
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

type DatePickerSingleProps = DatePickerBaseProps & {
  mode?: "single"
  value?: Date
  defaultValue?: Date
  onValueChange?: (value: Date | undefined) => void
  /**
   * Chọn thêm giờ (Figma available-times): danh sách giờ "HH:mm", hoặc hàm trả danh sách theo ngày đang chọn.
   * value khi đó gồm cả giờ; phải chọn đủ ngày và giờ mới bấm được Apply.
   */
  times?: TimeOption[] | ((date: Date) => TimeOption[])
}

type DatePickerRangeProps = DatePickerBaseProps & {
  mode: "range"
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange) => void
  /** Khoảng ngày định sẵn: desktop là cột bên trái, dưới 1024 là Select dưới hai ô ngày. false: ẩn; mảng: thay danh sách mặc định. */
  presets?: boolean | Preset[]
  /** Giá trị trùng một khoảng định sẵn thì nút mở hiện tên khoảng ("Last 30 days") thay cho hai ngày. Mặc định false. */
  showPresetName?: boolean
}

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

function DatePickerRoot(props: DatePickerProps) {
  const {
    mode = "single",
    size = "xs",
    placeholder,
    presentation = "dropdown",
    isDateDisabled,
    hasEvent,
    disabled,
    today: todayProp,
    locale: localeProp,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    className,
    ref,
  } = props
  const labels = useLabels("date-picker", LABELS)
  const locale = useLocale(localeProp)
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

  const timesId = React.useId()
  const [openInner, setOpenInner] = React.useState(defaultOpen)
  const open = openProp ?? openInner
  const [draft, setDraft] = React.useState<Date | DateRange | undefined>(value)
  const times = props.mode === "range" ? undefined : props.times
  const [time, setTime] = React.useState<string | undefined>(
    times && value ? timeOf(value as Date) : undefined
  )
  const anchor =
    (range
      ? (value as DateRange | undefined)?.from
      : (value as Date | undefined)) ?? today
  const [month, setMonth] = React.useState(anchor)
  const setOpen = (next: boolean) => {
    if (next) {
      setDraft(value)
      setTime(times && value ? timeOf(value as Date) : undefined)
      setMonth(anchor)
    }
    if (openProp === undefined) setOpenInner(next)
    onOpenChange?.(next)
  }

  const wide = useWide()
  const tablet = useWide("(min-width: 768px)")
  const fmt = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    [locale]
  )
  const timeFmt = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }),
    [locale]
  )
  const timeLabel = (t: string) => timeFmt.format(withTime(today, t))
  const timesFor = (d: Date) =>
    ((typeof times === "function" ? times(d) : times) ?? []).map((t) =>
      typeof t === "string" ? { value: t, disabled: false } : t
    )
  const timeOptions = timesFor((draft as Date | undefined) ?? today)
  // Đổi ngày mà giờ đang chọn không còn trong ngày mới thì bỏ giờ.
  const pickDate = (d: Date | undefined) => {
    setDraft(d)
    if (times && d && !timesFor(d).some((t) => t.value === time && !t.disabled))
      setTime(undefined)
  }
  const incomplete = !!times && !(draft && time)
  const apply = () => {
    commit(times && draft && time ? withTime(draft as Date, time) : draft)
    setOpen(false)
  }
  const r = (value ?? {}) as DateRange
  const label = range
    ? r.from
      ? `${fmt.format(r.from)}${r.to ? ` – ${fmt.format(r.to)}` : ""}`
      : undefined
    : value
      ? `${fmt.format(value as Date)}${times ? ` ${timeFmt.format(value as Date)}` : ""}`
      : undefined

  const presets =
    range && (props as DatePickerRangeProps).presets !== false
      ? Array.isArray((props as DatePickerRangeProps).presets)
        ? ((props as DatePickerRangeProps).presets as Preset[])
        : DEFAULT_PRESETS
      : null
  const dr = (draft ?? {}) as DateRange
  const presetOf = (v: DateRange) =>
    presets?.find((p) => {
      const pr = p.range(today)
      return sameDay(pr.from, v.from) && sameDay(pr.to, v.to)
    })
  const activePreset = presetOf(dr)
  const presetLabel = (p: Preset) => {
    const own = DEFAULT_PRESETS.find((d) => d === p)
    return own ? labels[own.key] : p.label
  }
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
        className={range || (times && tablet) ? undefined : "flex-1"}
      >
        {labels.cancel}
      </Button>
      <Button
        size="sm"
        disabled={incomplete}
        onClick={apply}
        className={range || (times && tablet) ? undefined : "flex-1"}
      >
        {labels.apply}
      </Button>
    </>
  )

  const triggerButton = (
    <Button
      ref={ref}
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
  const named =
    range && (props as DatePickerRangeProps).showPresetName
      ? presetOf(r)
      : undefined
  const selectText = range ? labels.selectDates : labels.selectDate
  const triggerText =
    (named && presetLabel(named)) ?? label ?? placeholder ?? selectText
  const dialogLabel = range ? labels.chooseDates : labels.chooseDate

  const timeSelect = times ? (
    <Select
      size="sm"
      items={timeOptions.map((t) => ({
        value: t.value,
        label: timeLabel(t.value),
      }))}
      value={time ?? null}
      onValueChange={(v) => setTime(v as string)}
    >
      <SelectTrigger aria-label={labels.time} className="w-70">
        <ClockIcon aria-hidden="true" className="size-4 text-fg-quaternary" />
        <SelectValue placeholder={labels.selectTime} />
      </SelectTrigger>
      <SelectContent>
        {timeOptions.map((t) => (
          <SelectItem key={t.value} value={t.value} disabled={t.disabled}>
            {timeLabel(t.value)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ) : null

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
            <DrawerTitle>{selectText}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="items-center gap-2xl">
            {range ? (
              <Calendar
                mode="range"
                selected={dr}
                onSelect={(v) => setDraft(v)}
                month={month}
                onMonthChange={setMonth}
                disabled={isDateDisabled}
                hasEvent={hasEvent}
                today={today}
                locale={locale}
              />
            ) : (
              <Calendar
                selected={draft as Date | undefined}
                onSelect={pickDate}
                month={month}
                onMonthChange={setMonth}
                disabled={isDateDisabled}
                hasEvent={hasEvent}
                today={today}
                locale={locale}
              />
            )}
            {timeSelect}
          </DrawerBody>
          {range ? (
            <DrawerFooter layout="end" className="items-center">
              <p
                aria-live="polite"
                className="mr-auto text-sm font-medium text-secondary"
              >
                {dr.from
                  ? `${short.format(dr.from)}${dr.to ? ` – ${short.format(dr.to)}, ${labels.days(days)}` : ""}`
                  : labels.noDates}
              </p>
              <Button
                size="lg"
                disabled={!dr.from}
                onClick={() => {
                  commit(draft)
                  setOpen(false)
                }}
              >
                {labels.apply}
              </Button>
            </DrawerFooter>
          ) : (
            <DrawerFooter>
              <Button
                size="lg"
                hierarchy="secondary"
                onClick={() => setOpen(false)}
              >
                {labels.cancel}
              </Button>
              <Button size="lg" disabled={incomplete} onClick={apply}>
                {labels.apply}
              </Button>
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>
    )
  }

  const dateField = (className: string) => (
    <>
      <DateInput
        size="sm"
        locale={locale}
        aria-label={labels.date}
        value={draft as Date | undefined}
        onValueChange={(d) => {
          pickDate(d)
          if (d) setMonth(d)
        }}
        className={className}
      />
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => {
          pickDate(today)
          setMonth(today)
        }}
      >
        {labels.today}
      </Button>
    </>
  )

  const panel =
    times && tablet ? (
      <div className="flex flex-col">
        <div className="flex">
          <Calendar
            selected={draft as Date | undefined}
            onSelect={pickDate}
            month={month}
            onMonthChange={setMonth}
            disabled={isDateDisabled}
            hasEvent={hasEvent}
            today={today}
            locale={locale}
            className="px-4xl py-3xl"
          />
          <div className="relative w-50 border-l border-secondary">
            {/* absolute: chiều cao cột theo lịch, danh sách giờ dài thì cuộn. */}
            <div className="absolute inset-0 flex flex-col">
              <h3
                id={timesId}
                className="px-2xl pt-6.5 pb-2xl text-center text-sm font-semibold text-secondary"
              >
                {labels.availableTimes}
              </h3>
              <ScrollArea
                aria-label={labels.availableTimes}
                className="flex-1 mask-b-from-[calc(100%-4rem)] [&_[data-slot=scroll-area-scrollbar]]:bg-transparent [&_[data-slot=scroll-area-scrollbar]]:shadow-none"
              >
                <TimeSlotGroup
                  type="column"
                  aria-labelledby={timesId}
                  value={time ?? null}
                  onValueChange={(v) => setTime(v as string)}
                  className="pt-xxs pr-md pb-16 pl-3xl *:gap-sm"
                >
                  {timeOptions.map((t) => (
                    <TimeSlot
                      key={t.value}
                      value={t.value}
                      disabled={t.disabled}
                      className="scroll-mt-xs scroll-mb-16"
                      ref={
                        t.value === time
                          ? (el: HTMLElement | null) =>
                              el?.scrollIntoView({ block: "nearest" })
                          : undefined
                      }
                    >
                      {timeLabel(t.value)}
                    </TimeSlot>
                  ))}
                </TimeSlotGroup>
              </ScrollArea>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-xl p-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t">
          <div className="flex items-center gap-xl">{dateField("w-32")}</div>
          <div className="flex items-center gap-xl">{footerButtons}</div>
        </div>
      </div>
    ) : (
      <div className="flex">
        {presets && wide ? (
          <ul
            aria-label={labels.ranges}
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
                      on && "forced-highlight bg-secondary text-secondary-hover"
                    )}
                  >
                    {presetLabel(p)}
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
              hasEvent={hasEvent}
              today={today}
              locale={locale}
              className="gap-0 *:data-[slot=calendar-month]:box-content *:data-[slot=calendar-month]:px-4xl *:data-[slot=calendar-month]:py-3xl [&>[data-slot=calendar-month]+[data-slot=calendar-month]]:shadow-[inset_1px_0_0_var(--color-border-secondary)] forced-colors:[&>[data-slot=calendar-month]+[data-slot=calendar-month]]:border-l"
            />
          ) : (
            <div className="flex flex-col gap-2xl px-4xl py-3xl">
              <Calendar
                selected={draft as Date | undefined}
                onSelect={pickDate}
                month={month}
                onMonthChange={setMonth}
                disabled={isDateDisabled}
                hasEvent={hasEvent}
                today={today}
                locale={locale}
              />
              <div className="flex w-70 flex-col gap-xl">
                <div className="flex items-center gap-xl">
                  {dateField("flex-1")}
                </div>
                {timeSelect}
              </div>
            </div>
          )}
          <div
            className={cn(
              "flex w-0 min-w-full items-center gap-xl p-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t",
              range &&
                "flex-col items-stretch desktop:flex-row desktop:items-center desktop:justify-between"
            )}
          >
            {range ? (
              <>
                <div className="flex items-center gap-md *:data-date-input:flex-1 desktop:*:data-date-input:w-50 desktop:*:data-date-input:flex-none">
                  <DateInput
                    size="sm"
                    locale={locale}
                    aria-label={labels.start}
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
                    locale={locale}
                    aria-label={labels.end}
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
                      label: presetLabel(p),
                    }))}
                    value={activePreset?.label ?? null}
                    onValueChange={(v) => {
                      const p = presets.find((x) => x.label === v)
                      if (p) applyPreset(p)
                    }}
                  >
                    <SelectTrigger aria-label={labels.ranges}>
                      <SelectValue placeholder={labels.selectRange} />
                    </SelectTrigger>
                    <SelectContent>
                      {presets.map((p) => (
                        <SelectItem key={p.label} value={p.label}>
                          {presetLabel(p)}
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
  const labels = useLabels("date-picker", LABELS)
  return (
    <React.Suspense
      fallback={
        <Button
          hierarchy="secondary"
          size={props.size ?? "xs"}
          iconLeading={<CalendarIcon />}
          disabled
          className={props.className}
        >
          {props.placeholder ??
            (props.mode === "range" ? labels.selectDates : labels.selectDate)}
        </Button>
      }
    >
      <DatePickerRoot {...props} />
    </React.Suspense>
  )
}

export { DatePicker, DEFAULT_PRESETS as DATE_PICKER_PRESETS }
export type {
  TimeOption as DatePickerTime,
  DatePickerProps,
  DateRange,
  Preset as DatePickerPreset,
}
