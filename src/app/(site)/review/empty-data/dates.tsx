import * as React from "react"

import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { DayPlanner } from "@/registry/healing/ui/day-planner"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import { GanttChart } from "@/registry/healing/ui/gantt-chart"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { TimePicker } from "@/registry/healing/ui/time-picker"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"

import type { Cases } from "./cases"

const DAY = new Date(2026, 9, 8)

export const DATES: Cases = {
  "date-input": { none: <DateInput aria-label="Date" /> },
  "date-picker": {
    "no times": <DatePicker aria-label="Date" times={[]} today={DAY} />,
    "no presets": (
      <DatePicker mode="range" aria-label="Dates" presets={[]} today={DAY} />
    ),
  },
  "time-picker": {
    none: <TimePicker aria-label="Time" value={null} />,
  },
  "time-slot-picker": {
    none: <TimeSlotPicker slots={[]} today={DAY} />,
    one: (
      <TimeSlotPicker
        slots={[{ start: new Date(2026, 9, 8, 9) }]}
        today={DAY}
      />
    ),
    full: (
      <TimeSlotPicker
        slots={[{ start: new Date(2026, 9, 8, 9), disabled: true }]}
        today={DAY}
      />
    ),
  },
  "event-calendar": {
    month: <EventCalendar events={[]} today={DAY} />,
    week: <EventCalendar events={[]} view="week" today={DAY} />,
    day: <EventCalendar events={[]} view="day" today={DAY} />,
    agenda: <EventCalendar events={[]} view="agenda" today={DAY} />,
    "no views": <EventCalendar events={[]} views={[]} today={DAY} />,
    "one view": <EventCalendar events={[]} views={["week"]} today={DAY} />,
  },
  "day-planner": {
    none: <DayPlanner events={[]} today={DAY} now={DAY} />,
  },
  "gantt-chart": {
    none: <GanttChart tasks={[]} today={DAY} />,
    group: (
      <GanttChart
        tasks={[{ id: "a", name: "Research", children: [] }]}
        today={DAY}
      />
    ),
    "no dates": <GanttChart tasks={[{ id: "a", name: "Plan" }]} today={DAY} />,
  },
  "resource-schedule": {
    none: <ResourceSchedule resources={[]} events={[]} date={DAY} />,
    days: (
      <ResourceSchedule resources={[]} events={[]} date={DAY} scale="days" />
    ),
    "one resource": (
      <ResourceSchedule
        resources={[{ id: "ava", name: "Ava" }]}
        events={[]}
        date={DAY}
      />
    ),
    "stray event": (
      <ResourceSchedule
        resources={[]}
        events={[
          {
            id: "1",
            resourceId: "ava",
            title: "Review",
            start: new Date(2026, 9, 8, 9),
            end: new Date(2026, 9, 8, 10),
          },
        ]}
        date={DAY}
      />
    ),
  },
}
