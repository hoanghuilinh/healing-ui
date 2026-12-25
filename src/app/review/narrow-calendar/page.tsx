"use client"

import {
  EventCalendar,
  type CalendarEvent,
} from "@/registry/healing/ui/event-calendar"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"

// Trang thử của tests/event-calendar.spec.ts và tests/time-slot-picker.spec.ts: lịch và chọn khung giờ đặt trong cột hẹp hơn
// 640 trên màn rộng; giờ hiện tại sát giờ tròn.

const at = (day: number, hour: number, minute = 0) =>
  new Date(2026, 9, day, hour, minute)

const TODAY = at(8, 0)
const NOW = at(8, 14, 5)

const EVENTS: CalendarEvent[] = [
  { id: "a", title: "Team offsite", start: at(6, 0), allDay: true },
  { id: "b", title: "Design review", start: at(8, 9), end: at(8, 10) },
  { id: "c", title: "Usability tests", start: at(8, 13), end: at(8, 15) },
  { id: "d", title: "Release notes", start: at(9, 11), end: at(9, 12) },
]

const SLOTS = [8, 9, 12].flatMap((day) =>
  [9, 10, 14, 18].map((hour) => ({ start: at(day, hour) }))
)

function Column({ name, children }: React.PropsWithChildren<{ name: string }>) {
  return (
    <section aria-label={name} className="flex w-140 flex-col gap-xl">
      <h2 className="text-md font-semibold">{name}</h2>
      {children}
    </section>
  )
}

export default function Page() {
  return (
    <div className="flex flex-col gap-4xl p-4xl">
      <h1 className="text-xl font-semibold">Calendars in a narrow column</h1>
      {(["month", "week", "day"] as const).map((view) => (
        <Column key={view} name={view}>
          <div className={view === "month" ? undefined : "h-200"}>
            <EventCalendar
              events={EVENTS}
              today={TODAY}
              now={NOW}
              defaultView={view}
              className={view === "month" ? undefined : "h-full"}
            />
          </div>
        </Column>
      ))}
      <Column name="slots">
        <TimeSlotPicker today={TODAY} slots={SLOTS} aria-label="Visit" />
      </Column>
      <section aria-label="wide week" className="h-200">
        <EventCalendar
          events={EVENTS}
          today={TODAY}
          now={NOW}
          defaultView="week"
          className="h-full"
        />
      </section>
    </div>
  )
}
