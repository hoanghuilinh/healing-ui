"use client"

import * as React from "react"

import { Avatar, AvatarImage } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import {
  EventCalendar,
  type CalendarEvent,
} from "@/registry/healing/ui/event-calendar"

// Ngày cố định để demo và ảnh so không đổi theo ngày chạy.
const TODAY = new Date(2026, 9, 8)
const at = (day: number, h: number, m = 0, month = 9) =>
  new Date(2026, month, day, h, m)

function Team({ n = 3 }: { n?: number }) {
  return (
    <AvatarGroup size="sm">
      {Array.from({ length: n }, (_, i) => (
        <Avatar key={i}>
          <AvatarImage src={`/examples/avatar-${(i % 3) + 1}.svg`} alt="" />
        </Avatar>
      ))}
    </AvatarGroup>
  )
}

const EVENTS: CalendarEvent[] = [
  {
    id: "e1",
    title: "Monthly catch-up",
    start: at(1, 9),
    end: at(1, 9, 30),
    color: "gray",
  },
  {
    id: "e2",
    title: "Design sync",
    start: at(2, 10),
    end: at(2, 11),
    color: "blue",
    dot: true,
  },
  {
    id: "e3",
    title: "Product demo",
    start: at(5, 14),
    end: at(5, 15),
    color: "indigo",
  },
  {
    id: "e4",
    title: "Coffee with Ana",
    start: at(6, 8, 30),
    end: at(6, 9),
    color: "pink",
  },
  {
    id: "e5",
    title: "Team standup",
    start: at(8, 9),
    end: at(8, 9, 15),
    color: "brand",
    description: "Room 2, every weekday",
    attendees: <Team />,
  },
  {
    id: "e6",
    title: "Lunch with Olivia",
    start: at(8, 12),
    end: at(8, 13),
    color: "green",
    description: "Corner bistro",
  },
  {
    id: "e7",
    title: "Usability tests",
    start: at(8, 14),
    end: at(8, 16),
    color: "purple",
    description: "Lab B, five sessions",
    attendees: <Team n={2} />,
  },
  {
    id: "e8",
    title: "Roadmap review",
    start: at(8, 16, 30),
    end: at(8, 17, 30),
    color: "orange",
  },
  {
    id: "e9",
    title: "Yoga class",
    start: at(8, 18),
    end: at(8, 19),
    color: "teal",
  },
  {
    id: "e10",
    title: "Sprint planning",
    start: at(9, 10),
    end: at(9, 11, 30),
    color: "blue",
    description: "Main room",
    attendees: <Team />,
  },
  {
    id: "e11",
    title: "Dentist",
    start: at(12, 15),
    end: at(12, 16),
    color: "yellow",
    dot: true,
  },
  {
    id: "e12",
    title: "Workshop prep",
    start: at(14, 9),
    end: at(14, 12),
    color: "indigo",
  },
  {
    id: "e13",
    title: "All-hands meeting",
    start: at(16, 16),
    end: at(16, 17),
    color: "brand",
  },
  {
    id: "e14",
    title: "Hiking trip",
    start: at(18, 7),
    end: at(18, 15),
    color: "green",
  },
  {
    id: "e15",
    title: "1:1 with Mai",
    start: at(20, 11),
    end: at(20, 11, 30),
    color: "gray",
  },
  {
    id: "e16",
    title: "Quarterly review",
    start: at(22, 13),
    end: at(22, 15),
    color: "purple",
  },
  {
    id: "e17",
    title: "Release day",
    start: at(27, 9),
    end: at(27, 10),
    color: "orange",
    dot: true,
  },
  {
    id: "e18",
    title: "Halloween party",
    start: at(31, 19),
    end: at(31, 22),
    color: "pink",
  },
]

export function EventCalendarMonthDemo() {
  const [selected, setSelected] = React.useState<string | undefined>("e7")
  return (
    <div className="h-228 w-full max-desktop:h-auto">
      <EventCalendar
        events={EVENTS}
        today={TODAY}
        selectedEventId={selected}
        onEventSelect={(e) => setSelected(e.id)}
        onAddEvent={() => {}}
        onSearch={() => {}}
        className="h-full"
      />
    </div>
  )
}

export function EventCalendarAgendaDemo() {
  return (
    <div className="w-full">
      <EventCalendar
        events={EVENTS}
        today={TODAY}
        defaultView="agenda"
        onAddEvent={() => {}}
      />
    </div>
  )
}

export function EventCalendarSundayDemo() {
  return (
    <div className="h-200 w-full max-desktop:h-auto">
      <EventCalendar
        events={EVENTS.slice(0, 8)}
        today={TODAY}
        weekStartsOn={0}
        views={["month"]}
        className="h-full"
      />
    </div>
  )
}
