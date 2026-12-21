"use client"

import * as React from "react"

import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"

const DAYS = [
  { id: "thu", short: "Thu", date: 8, name: "Thursday, October 8" },
  { id: "fri", short: "Fri", date: 9, name: "Friday, October 9" },
  { id: "mon", short: "Mon", date: 12, name: "Monday, October 12" },
]
const TIMES = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "1:00 PM"]
const FULL = new Set(["thu 9:30 AM", "fri 9:00 AM", "fri 10:30 AM", "mon 1:00 PM"])

/** Time slot picker bản desktop: mỗi cột một ngày, cả picker chỉ một ô được chọn. */
export function WeekPickerDemo() {
  const [value, setValue] = React.useState("fri 10:00 AM")
  return (
    <div className="flex w-full flex-col gap-xl">
      <div className="grid w-full grid-cols-3 gap-xl">
        {DAYS.map((d) => (
          <TimeSlotGroup
            key={d.id}
            type="column"
            label={
              <div className="flex h-10 items-center justify-center gap-xs text-sm">
                <span className="sr-only">{d.name}</span>
                <span aria-hidden="true" className="text-tertiary">
                  {d.short}
                </span>
                <span aria-hidden="true" className="font-semibold text-primary">
                  {d.date}
                </span>
              </div>
            }
            value={value.startsWith(d.id + " ") ? value : null}
            onValueChange={(v) => setValue(v as string)}
          >
            {TIMES.map((t) => (
              <TimeSlot key={t} value={`${d.id} ${t}`} disabled={FULL.has(`${d.id} ${t}`)}>
                {t}
              </TimeSlot>
            ))}
          </TimeSlotGroup>
        ))}
      </div>
      <p className="text-sm text-tertiary" data-testid="slot-summary">
        Đã chọn: {value} (giờ Việt Nam, GMT+7)
      </p>
    </div>
  )
}

const SESSIONS = [
  { name: "Morning", times: ["8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "11:00 AM"] },
  { name: "Afternoon", times: ["1:00 PM", "1:30 PM", "2:00 PM", "3:00 PM", "4:30 PM"] },
]

/** Bản mobile: các buổi, ô giờ xuống dòng. */
export function SessionsDemo() {
  const [value, setValue] = React.useState("1:30 PM")
  return (
    <div className="flex w-full max-w-90 flex-col gap-3xl">
      {SESSIONS.map((s) => (
        <TimeSlotGroup
          key={s.name}
          label={s.name}
          value={s.times.includes(value) ? value : null}
          onValueChange={(v) => setValue(v as string)}
        >
          {s.times.map((t) => (
            <TimeSlot key={t} value={t} disabled={t === "9:00 AM"}>
              {t}
            </TimeSlot>
          ))}
        </TimeSlotGroup>
      ))}
    </div>
  )
}
