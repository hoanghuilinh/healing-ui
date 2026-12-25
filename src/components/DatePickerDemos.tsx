"use client"

import * as React from "react"

import { DatePicker, type DateRange } from "@/registry/healing/ui/date-picker"

// Ngày mẫu như Figma: tháng 10/2026, hôm nay 30 (cố định để ảnh so không đổi theo ngày chạy).
const TODAY = new Date(2026, 9, 30)

function Result({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm text-tertiary" aria-live="polite">
      {children}
    </p>
  )
}

export function DatePickerSingleDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  return (
    <div className="flex flex-col items-start gap-xl">
      <DatePicker value={date} onValueChange={setDate} today={TODAY} />
      <Result>
        Đã chọn: {date ? date.toLocaleDateString("vi-VN") : "chưa chọn"}
      </Result>
    </div>
  )
}

export function DatePickerRangeDemo() {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 8),
    to: new Date(2026, 9, 14),
  })
  return (
    <div className="flex flex-col items-start gap-xl">
      <DatePicker
        mode="range"
        value={range}
        onValueChange={setRange}
        today={TODAY}
      />
      <Result>
        Từ {range.from ? range.from.toLocaleDateString("vi-VN") : "…"} đến{" "}
        {range.to ? range.to.toLocaleDateString("vi-VN") : "…"}
      </Result>
    </div>
  )
}

export function DatePickerPresetsDemo() {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 1),
    to: TODAY,
  })
  return (
    <div className="flex items-start">
      <DatePicker
        mode="range"
        size="sm"
        showPresetName
        presets={[7, 30, 90].map((days) => ({
          label: `Last ${days} days`,
          range: (today) => ({
            from: new Date(
              today.getFullYear(),
              today.getMonth(),
              today.getDate() - days + 1
            ),
            to: today,
          }),
        }))}
        value={range}
        onValueChange={setRange}
        today={TODAY}
      />
    </div>
  )
}

export function DatePickerSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-xl">
      <DatePicker size="xs" today={TODAY} />
      <DatePicker size="sm" today={TODAY} />
      <DatePicker size="md" today={TODAY} />
    </div>
  )
}

export function DatePickerDisabledDaysDemo() {
  return (
    <div className="flex items-start">
      <DatePicker
        today={TODAY}
        placeholder="Pick a weekday"
        isDateDisabled={(d) =>
          d.getDay() === 0 || d.getDay() === 6 || d < TODAY
        }
      />
    </div>
  )
}

// Giờ còn trống trong ngày; chủ nhật và thứ bảy ít giờ hơn.
const TIMES = [
  "09:00",
  "09:30",
  "10:30",
  { value: "11:30", disabled: true },
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
]

export function DatePickerTimesDemo() {
  const [value, setValue] = React.useState<Date | undefined>(
    new Date(2026, 9, 8, 10, 30)
  )
  return (
    <div className="flex items-start">
      <DatePicker
        value={value}
        onValueChange={setValue}
        today={TODAY}
        hasEvent={(d) => [1, 30].includes(d.getDate())}
        times={(d) =>
          d.getDay() === 0 || d.getDay() === 6 ? TIMES.slice(0, 3) : TIMES
        }
      />
    </div>
  )
}

export function DatePickerModalDemo() {
  const [range, setRange] = React.useState<DateRange>({})
  return (
    <div className="flex flex-wrap items-start gap-xl">
      <DatePicker
        presentation="modal"
        today={TODAY}
        placeholder="Modal: one date"
      />
      <DatePicker
        presentation="modal"
        mode="range"
        value={range}
        onValueChange={setRange}
        today={TODAY}
        placeholder="Modal: date range"
      />
    </div>
  )
}

export function DatePickerAutoDemo() {
  return (
    <div className="flex flex-wrap items-start gap-xl">
      <DatePicker
        presentation="auto"
        today={TODAY}
        placeholder="Auto: one date"
      />
      <DatePicker
        presentation="auto"
        mode="range"
        today={TODAY}
        placeholder="Auto: date range"
      />
    </div>
  )
}

export function DatePickerSheetDemo() {
  return (
    <div className="flex flex-wrap items-start gap-xl">
      <DatePicker
        presentation="sheet"
        today={TODAY}
        placeholder="Sheet: one date"
      />
      <DatePicker
        presentation="sheet"
        mode="range"
        today={TODAY}
        placeholder="Sheet: date range"
      />
      <DatePicker
        presentation="sheet"
        mode="range"
        presets
        today={TODAY}
        placeholder="Sheet: with ranges"
      />
    </div>
  )
}
