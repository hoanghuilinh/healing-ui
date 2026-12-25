"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  TimeSlotPicker,
  type TimeSlotPickerSlot,
} from "@/registry/healing/ui/time-slot-picker"

// Ngày cố định để demo và ảnh so không đổi theo ngày chạy.
const TODAY = new Date(2026, 9, 8)
const DAYS = [8, 9, 12, 13, 14]
const TIMES = [
  [9, 0],
  [9, 30],
  [10, 0],
  [10, 30],
  [11, 0],
  [11, 30],
  [13, 0],
  [13, 30],
  [14, 0],
  [15, 30],
  [16, 0],
  [17, 30],
] as const
// Giờ đã kín theo ngày (chỉ số trong TIMES).
const TAKEN: Record<number, number[]> = {
  8: [1, 3, 6],
  9: [3, 6, 10],
  12: [0, 5, 8],
  13: [7],
  14: [1, 2, 9, 11],
}

const SLOTS: TimeSlotPickerSlot[] = DAYS.flatMap((day) =>
  TIMES.map(([h, m], i) => ({
    start: new Date(2026, 9, day, h, m),
    disabled: TAKEN[day]?.includes(i),
  }))
)
const MORNING = SLOTS.filter((s) => s.start.getHours() < 12)

export function TimeSlotPickerDemo() {
  const [value, setValue] = React.useState<Date | null>(
    new Date(2026, 9, 9, 10, 0)
  )
  return (
    <div className="flex w-full flex-col gap-2xl">
      <TimeSlotPicker
        slots={MORNING}
        today={TODAY}
        value={value}
        onValueChange={setValue}
      />
      <p className="text-sm text-tertiary" aria-live="polite">
        {value
          ? `Selected: ${value.toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}`
          : "No time selected"}
      </p>
    </div>
  )
}

export function TimeSlotPickerBookingDemo() {
  const [value, setValue] = React.useState<Date | null>(null)
  return (
    <div className="flex w-full flex-col gap-2xl">
      <div className="flex flex-col gap-xxs">
        <h3 className="text-md font-semibold text-primary">
          Book a 30 min call
        </h3>
        <p className="text-sm text-tertiary">
          Times are shown in your time zone (GMT+7).
        </p>
      </div>
      <TimeSlotPicker
        slots={SLOTS}
        today={TODAY}
        value={value}
        onValueChange={setValue}
        size="2xs"
      />
      <div className="flex justify-end">
        <Button size="sm" disabled={!value}>
          Confirm
        </Button>
      </div>
    </div>
  )
}
