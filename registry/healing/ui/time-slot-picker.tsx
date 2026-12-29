"use client"

import * as React from "react"

import { localeDigits } from "@/registry/healing/lib/digits"
import { FieldOwner, firstStop, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import {
  dateLocale,
  isoDateText,
  type WeekStart,
} from "@/registry/healing/lib/time"
import { ANY_DAY, useToday } from "@/registry/healing/lib/today"
import { cn } from "@/registry/healing/lib/utils"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"

// Figma Time slot picker 19064:1979 (breakpoint desktop, mobile), dùng Time slot 19059:58, .Time slot group 19061:1446
// và .Calendar column header. Bảng ánh xạ: docs/mapping/time-slot-picker.md.
// Desktop (màn từ 1024 và khung từ 640): mỗi ngày một cột (.Time slot group type=column) rộng đều, khe 12.
// Mobile: dải 7 ngày của tuần (chấm brand = còn giờ trống), dưới là các buổi Morning, Afternoon, Evening (type=wrap).
// Hai bố cục đều có trong HTML, CSS ẩn bố cục không dùng: trang vẽ đúng ngay từ máy chủ, không nhảy khi JavaScript chạy xong.
// Một lựa chọn trên cả picker: mỗi nhóm là radiogroup riêng, value của nhóm khác để trống. Với Field, cả picker là một ô.

type TimeSlotPickerSlot = {
  start: Date
  /** Đã kín: vẫn hiện, không chọn được (Figma state=disabled). */
  disabled?: boolean
}

type TimeSlotPickerProps = {
  slots: readonly TimeSlotPickerSlot[]
  /** Giờ đang chọn (start của slot). */
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date) => void
  /** Ngày đang xem ở mobile (dải tuần). Mặc định ngày của value, rồi ngày đầu còn giờ, rồi hôm nay. */
  day?: Date
  defaultDay?: Date
  onDayChange?: (day: Date) => void
  /** Số cột ngày ở desktop (Figma 5). */
  columns?: number
  /** Hôm nay (để demo, test). Mặc định ngày trên máy người xem, qua nửa đêm thì đổi. */
  today?: Date
  locale?: string
  /** Ngày đầu tuần: 1 Thứ hai (mặc định) · 0 Chủ nhật · 6 Thứ bảy, cho dải tuần mobile. */
  weekStartsOn?: WeekStart
  /** Kích thước ô: xs 32 (mặc định, như Figma) · 2xs 28. */
  size?: "2xs" | "xs"
  disabled?: boolean
  /** Tên khi gửi form: "2026-10-09T09:30". Trong Field có name thì không cần. */
  name?: string
  /** Bắt buộc chọn giờ. Dùng trong Field: chưa chọn thì Form báo lỗi và đưa focus tới giờ đầu tiên còn trống. */
  required?: boolean
  className?: string
  /** Khung của picker. Gọi focus() thì tới giờ đang chọn, hoặc giờ đầu tiên còn trống. */
  ref?: React.Ref<HTMLDivElement>
  /** Focus rời cả picker. */
  onBlur?: React.FocusEventHandler<HTMLElement>
  /** Tên của cả picker. Trong Field thì lấy nhãn của Field. */
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const dayKey = (d: Date) => d.toDateString()
const slotKey = (d: Date) => String(d.getTime())

const LABELS = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  /** Tên đọc của ngày còn giờ trống trong dải tuần. */
  withSlots: (date: string) => `${date}, slots available`,
  empty: "No times available",
}

const PERIODS = [
  { name: "morning", from: 0, to: 12 },
  { name: "afternoon", from: 12, to: 17 },
  { name: "evening", from: 17, to: 24 },
] as const

/** Giờ đang chọn, không có thì giờ đầu tiên còn trống; hết giờ thì phần đầu tiên dừng được. */
const slotToFocus = (box: Element | null) =>
  firstStop(box, "[role=radio][aria-checked=true]") ??
  firstStop(box, "[role=radio]") ??
  firstStop(box)

/** Chọn khung giờ đặt hẹn: cột theo ngày ở desktop, dải tuần và các buổi ở mobile. */
function TimeSlotPicker({
  slots,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  day: dayProp,
  defaultDay,
  onDayChange,
  columns = 5,
  today: todayProp,
  locale: localeProp,
  weekStartsOn = 1,
  size = "xs",
  disabled: disabledProp,
  name,
  required,
  className,
  ref,
  onBlur,
  ...aria
}: TimeSlotPickerProps) {
  const labels = useLabels("time-slot-picker", LABELS)
  const locale = dateLocale(useLocale(localeProp))
  const today = useToday(todayProp)
  const [valueInner, setValueInner] = React.useState(defaultValue)
  const value = valueProp === undefined ? valueInner : valueProp
  const select = (d: Date) => {
    if (valueProp === undefined) setValueInner(d)
    onValueChange?.(d)
  }

  const fmt = React.useMemo(
    () => ({
      weekday: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      full: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
      time: new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
      }),
    }),
    [locale]
  )

  // Slot theo ngày, theo giờ.
  const byDay = React.useMemo(() => {
    const map = new Map<string, TimeSlotPickerSlot[]>()
    for (const s of [...slots].sort(
      (a, b) => a.start.getTime() - b.start.getTime()
    )) {
      const k = dayKey(s.start)
      map.set(k, [...(map.get(k) ?? []), s])
    }
    return map
  }, [slots])
  const days = [...byDay.values()].map((l) => startOfDay(l[0]!.start))
  const findSlot = (key: string) =>
    slots.find((s) => slotKey(s.start) === key)?.start

  const firstDay =
    defaultDay ??
    value ??
    days.find((d) => byDay.get(dayKey(d))!.some((s) => !s.disabled))
  const [dayState, setDayState] = React.useState(firstDay)
  // Giờ trống tải xong sau khi trang mở: lúc đó mới biết ngày đầu còn giờ, mở ngày đó rồi đứng yên.
  if (!dayState && firstDay) setDayState(firstDay)
  const own = useGroupRef(
    useFormReset(ref, () => {
      setValueInner(defaultValue)
      setDayState(undefined)
    }, valueProp),
    slotToFocus
  )
  const shownDay = dayProp ?? dayState ?? today
  /** Chưa biết ngày nào (HTML từ máy chủ, chưa có giờ trống nào): dải tuần đúng cỡ, số ngày để trống. */
  const blank = !shownDay
  const day = startOfDay(shownDay ?? ANY_DAY)
  const setDay = (d: Date) => {
    if (dayProp === undefined) setDayState(d)
    onDayChange?.(d)
  }

  const group = (
    key: string,
    list: readonly TimeSlotPickerSlot[],
    props: Pick<React.ComponentProps<typeof TimeSlotGroup>, "type" | "label">
  ) => {
    const selected = list.find(
      (s) => s.start.getTime() === value?.getTime()
    )
    return (
      <TimeSlotGroup
        key={key}
        size={size}
        disabled={disabledProp}
        value={selected ? slotKey(selected.start) : null}
        onValueChange={(v) => {
          const d = findSlot(String(v))
          if (d) select(d)
        }}
        {...props}
      >
        {list.map((s) => (
          <TimeSlot
            key={slotKey(s.start)}
            value={slotKey(s.start)}
            disabled={s.disabled}
          >
            {fmt.time.format(s.start)}
          </TimeSlot>
        ))}
      </TimeSlotGroup>
    )
  }

  const dateBadge = (d: Date, selected = false) => (
    <span
      className={cn(
        "flex size-6 items-center justify-center rounded-full text-xs font-semibold text-secondary",
        d.getTime() === today?.getTime() && "bg-secondary forced-edge",
        selected && "bg-brand-solid text-on-brand-solid forced-highlight",
        blank && "invisible"
      )}
    >
      {localeDigits(d.getDate(), locale)}
    </span>
  )

  const empty = (
    <p role="status" className="text-sm text-tertiary">
      {labels.empty}
    </p>
  )
  const shown = days.slice(0, columns)
  const byColumn = (
    <div
      className="grid gap-xl max-desktop:hidden @max-[640px]/time-slots:hidden"
      style={{
        gridTemplateColumns: `repeat(${Math.max(shown.length, 1)}, minmax(0, 1fr))`,
      }}
    >
      {shown.map((d) =>
        group(dayKey(d), byDay.get(dayKey(d))!, {
          type: "column",
          label: (
            <span className="flex h-10 items-center justify-center gap-xs p-md shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b">
              <span aria-hidden className="text-xs font-medium text-quaternary">
                {fmt.weekday.format(d)}
              </span>
              <span aria-hidden>{dateBadge(d)}</span>
              <span className="sr-only">{fmt.full.format(d)}</span>
            </span>
          ),
        })
      )}
      {!shown.length && empty}
    </div>
  )

  // Mobile: dải tuần chứa ngày đang xem.
  const weekStart = addDays(day, -((day.getDay() - weekStartsOn + 7) % 7))
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const dayList = byDay.get(dayKey(day)) ?? []
  const byWeek = (disabled: boolean) => (
    <div className="flex flex-col gap-2xl desktop:@[640px]/time-slots:hidden">
      <div className="grid grid-cols-7">
        {week.map((d, i) => {
          const open = (byDay.get(dayKey(d)) ?? []).some((s) => !s.disabled)
          const selected = !blank && d.getTime() === day.getTime()
          return (
            <button
              key={i}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-current={
                d.getTime() === today?.getTime() ? "date" : undefined
              }
              onClick={() => blank || setDay(d)}
              className={cn(
                "flex min-w-0 cursor-pointer flex-col items-center gap-sm p-md outline-none",
                "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b hover:bg-primary-hover focus-visible:shadow-focus-ring",
                "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent",
                i < 6 && "border-e border-secondary"
              )}
            >
              <span className="text-xs font-medium text-quaternary">
                {fmt.weekday.format(d)}
              </span>
              {dateBadge(d, selected)}
              <span
                aria-hidden
                className={cn(
                  "size-1 rounded-full",
                  open ? "bg-fg-brand-primary" : "bg-transparent"
                )}
              />
              {!blank && (
                <span className="sr-only">
                  {open
                    ? labels.withSlots(fmt.full.format(d))
                    : fmt.full.format(d)}
                </span>
              )}
            </button>
          )
        })}
      </div>
      {dayList.length ? (
        PERIODS.map((p) => {
          const list = dayList.filter(
            (s) => s.start.getHours() >= p.from && s.start.getHours() < p.to
          )
          return list.length
            ? group(p.name, list, { type: "wrap", label: labels[p.name] })
            : null
        })
      ) : (
        empty
      )}
    </div>
  )

  return (
    <FieldOwner
      group
      {...aria}
      name={name}
      value={isoDateText(value ?? undefined, true)}
      required={required}
      disabled={disabledProp}
      focus={slotToFocus}
      onBlur={onBlur}
    >
      {({ disabled, attrs, input, frame }) => (
        <div
          ref={own}
          data-slot="time-slot-picker"
          role={
            attrs["aria-label"] || attrs["aria-labelledby"]
              ? "group"
              : undefined
          }
          className={cn("@container/time-slots w-full", className)}
          {...attrs}
          {...frame}
        >
          {byColumn}
          {byWeek(disabled)}
          {input}
        </div>
      )}
    </FieldOwner>
  )
}

export { TimeSlotPicker }
export type { TimeSlotPickerProps, TimeSlotPickerSlot }
