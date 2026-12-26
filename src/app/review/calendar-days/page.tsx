"use client"

import * as React from "react"

import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"

/** Trang thử của tests/calendar-days.spec.ts: cột số tuần và nội dung riêng trong ô ngày. */

const TODAY = new Date(2026, 9, 30)
const OCT = new Date(2026, 9, 1)
const weekend = (d: Date) => d.getDay() % 6 === 0
const fee = (d: Date) => (weekend(d) ? "$120" : "$80")

function Stay({ size }: { size?: "sm" | "md" }) {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 7),
    to: new Date(2026, 9, 20),
  })
  return (
    <Calendar
      mode="range"
      size={size}
      selected={range}
      onSelect={setRange}
      today={TODAY}
      dayContent={fee}
      hasEvent={(d) => d.getDate() % 7 === 0}
    />
  )
}

type OneProps = Pick<
  React.ComponentProps<typeof Calendar>,
  "size" | "showWeekNumber" | "weekStartsOn" | "dayContent" | "className"
>
function One(props: OneProps) {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 9, 8))
  return (
    <Calendar {...props} selected={date} onSelect={setDate} today={TODAY} />
  )
}

const STAY = { from: new Date(2026, 9, 8), to: new Date(2026, 9, 14) }

const CASES: Record<string, React.ReactNode> = {
  plain: <One />,
  "plain sm": <One size="sm" />,
  weeks: <One showWeekNumber />,
  "weeks sm": <One showWeekNumber size="sm" />,
  "weeks sunday": <One showWeekNumber weekStartsOn={0} />,
  "weeks new year": (
    <Calendar
      showWeekNumber
      defaultMonth={new Date(2027, 0, 1)}
      today={TODAY}
    />
  ),
  "weeks range": (
    <Calendar
      mode="range"
      showWeekNumber
      numberOfMonths={2}
      selected={{ from: new Date(2026, 9, 8), to: new Date(2026, 10, 4) }}
      today={TODAY}
    />
  ),
  content: <One dayContent={(d) => (weekend(d) ? null : "2 left")} />,
  // Số 0 vẫn là nội dung: còn 0 chỗ.
  "content zero": <One dayContent={(d) => d.getDate() % 4} />,
  "content range": <Stay />,
  "content sm": <Stay size="sm" />,
  "content color": (
    <Calendar
      mode="multiple"
      selected={[new Date(2026, 9, 13), new Date(2026, 9, 14)]}
      defaultMonth={OCT}
      today={TODAY}
      disabled={(d) => d.getDate() < 5}
      dayContent={(d) => (
        <span className={d.getDay() === 2 ? "text-success-primary" : undefined}>
          {fee(d)}
        </span>
      )}
    />
  ),
  "content long": <One dayContent={() => "Not available"} showWeekNumber />,
  "own size": <One className="[--cell-size:3.5rem]" />,
  "picker single": (
    <DatePicker
      defaultValue={new Date(2026, 9, 8)}
      today={TODAY}
      dayContent={fee}
      showWeekNumber
    />
  ),
  "picker range": (
    <DatePicker
      mode="range"
      defaultValue={STAY}
      today={TODAY}
      dayContent={fee}
    />
  ),
  "picker weeks": (
    <DatePicker mode="range" defaultValue={STAY} today={TODAY} showWeekNumber />
  ),
  "sheet range": (
    <DatePicker
      mode="range"
      presentation="sheet"
      defaultValue={STAY}
      today={TODAY}
      dayContent={fee}
      showWeekNumber
    />
  ),
}

export default function CalendarDaysReview() {
  return (
    <div className="flex flex-col gap-4xl p-xl tablet:p-4xl">
      <h1 className="text-lg font-semibold text-primary">
        Calendar: week numbers, day content
      </h1>
      <div className="flex flex-wrap items-start gap-4xl">
        {Object.entries(CASES).map(([name, calendar]) => (
          <figure
            key={name}
            data-case={name}
            className="flex max-w-full flex-col gap-md rounded-lg p-xl inset-ring inset-ring-(--color-border-secondary)"
          >
            <figcaption className="text-xs text-tertiary">{name}</figcaption>
            {calendar}
          </figure>
        ))}
      </div>
    </div>
  )
}
