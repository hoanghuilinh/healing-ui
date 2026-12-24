"use client"

import * as React from "react"

import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"

// Ngày mẫu như Figma: tháng 10/2026, hôm nay 30 (cố định để ảnh so không đổi theo ngày chạy).
const TODAY = new Date(2026, 9, 30)

export function CalendarSingleDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 9, 8))
  return (
    <div className="flex flex-col gap-xl">
      <Calendar selected={date} onSelect={setDate} today={TODAY} />
      <p className="text-sm text-tertiary" aria-live="polite">
        Đã chọn: {date ? date.toLocaleDateString("vi-VN") : "chưa chọn"}
      </p>
    </div>
  )
}

export function CalendarMultipleDemo() {
  const [days, setDays] = React.useState<Date[]>([
    new Date(2026, 9, 6),
    new Date(2026, 9, 8),
    new Date(2026, 9, 20),
  ])
  return (
    <div className="flex w-70 flex-col gap-xl">
      <Calendar
        mode="multiple"
        max={5}
        selected={days}
        onSelect={setDays}
        today={TODAY}
      />
      <p className="text-sm text-tertiary" aria-live="polite">
        Đã chọn {days.length} trên 5 ngày
        {days.length ? ": " : null}
        {days.map((d) => `${d.getDate()}/${d.getMonth() + 1}`).join(", ")}
      </p>
    </div>
  )
}

export function CalendarRangeDemo() {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 8),
    to: new Date(2026, 9, 14),
  })
  return (
    <div className="-m-xs flex flex-col gap-xl overflow-x-auto p-xs">
      <Calendar
        mode="range"
        numberOfMonths={2}
        selected={range}
        onSelect={setRange}
        today={TODAY}
      />
      <p className="text-sm text-tertiary" aria-live="polite">
        Từ {range.from ? range.from.toLocaleDateString("vi-VN") : "…"} đến{" "}
        {range.to ? range.to.toLocaleDateString("vi-VN") : "…"}
      </p>
    </div>
  )
}

export function CalendarEventsDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 9, 8))
  return (
    <Calendar
      header="static"
      month={new Date(2026, 9, 1)}
      selected={date}
      onSelect={setDate}
      today={TODAY}
      hasEvent={(d) => [1, 8, 30].includes(d.getDate())}
    />
  )
}

export function CalendarSmallDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  // Không chọn được thứ bảy, chủ nhật và ngày trước hôm nay.
  return (
    <Calendar
      size="sm"
      selected={date}
      onSelect={setDate}
      today={TODAY}
      disabled={(d) => d.getDay() === 0 || d.getDay() === 6 || d < TODAY}
    />
  )
}
