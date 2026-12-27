"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Calendar } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { DayPlanner } from "@/registry/healing/ui/day-planner"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import { GanttChart } from "@/registry/healing/ui/gantt-chart"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"

/**
 * Các component theo "hôm nay" mà không được truyền today, now, như ở ứng dụng thật; giờ trống và việc tải về sau.
 * tests/today.spec.ts chạy trên trang này, đặt giờ và múi giờ cho trình duyệt.
 */
const at = (day: number, hour = 0) => new Date(2026, 9, day, hour)

const EVENTS = [8, 9, 10].map((day) => ({
  id: String(day),
  title: `Event ${day}`,
  start: at(day, 9),
  end: at(day, 10),
}))
const SLOTS = [12, 13].flatMap((day) =>
  [9, 14].map((hour) => ({ start: at(day, hour) }))
)
const TASKS = [
  { id: "draft", name: "Draft", start: at(6), end: at(13) },
  { id: "review", name: "Review", start: at(14), end: at(20) },
]
const RESOURCES = [{ id: "room", name: "Room A" }]

function Part({ name, children }: React.PropsWithChildren<{ name: string }>) {
  return (
    <section aria-label={name} className="flex flex-col items-start gap-xl">
      <h2 className="text-md font-semibold">{name}</h2>
      {children}
    </section>
  )
}

export default function TodayReview() {
  const [loaded, setLoaded] = React.useState(false)
  return (
    <div className="flex flex-col gap-4xl p-2xl desktop:p-4xl">
      <h1 className="text-xl font-semibold">Today</h1>
      <Button
        size="sm"
        hierarchy="secondary"
        className="self-start"
        onClick={() => setLoaded(true)}
      >
        Load data
      </Button>
      <Part name="Date pickers">
        <DatePicker aria-label="Due" />
        <DatePicker aria-label="Start" defaultValue={at(6)} />
        <DatePicker
          aria-label="Holidays"
          mode="range"
          showPresetName
          defaultValue={{
            from: new Date(2025, 11, 29),
            to: new Date(2026, 0, 4),
          }}
        />
        <DatePicker
          aria-label="Period"
          mode="range"
          showPresetName
          defaultValue={{ from: at(5), to: at(11) }}
        />
      </Part>
      <Part name="Calendar">
        <Calendar aria-label="Any day" />
      </Part>
      <Part name="Calendar in October">
        <Calendar aria-label="October" defaultMonth={at(1)} />
      </Part>
      {(["month", "week", "day", "agenda"] as const).map((view) => (
        <Part key={view} name={`Events by ${view}`}>
          <EventCalendar
            events={EVENTS}
            defaultView={view}
            className={view === "month" ? undefined : "h-150"}
          />
        </Part>
      ))}
      <Part name="Events in October">
        <EventCalendar events={EVENTS} defaultDate={at(1)} />
      </Part>
      <Part name="Planner">
        <DayPlanner events={EVENTS} className="w-full max-w-112" />
      </Part>
      <Part name="Slots">
        <TimeSlotPicker aria-label="Visit" slots={loaded ? SLOTS : []} />
      </Part>
      <Part name="Rooms">
        <ResourceSchedule
          scale="days"
          date={at(6)}
          resources={RESOURCES}
          events={[]}
          className="w-full"
        />
      </Part>
      <Part name="Tasks">
        <GanttChart tasks={loaded ? TASKS : []} className="w-full" />
      </Part>
    </div>
  )
}
