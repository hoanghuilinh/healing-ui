"use client"

import * as React from "react"
import OfficeIcon from "@healing-icons/react/outline/office"
import PresentationIcon from "@healing-icons/react/outline/presentation"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import {
  ResourceSchedule,
  type ScheduleEvent,
  type ScheduleResource,
} from "@/registry/healing/ui/resource-schedule"

// Ngày cố định để demo và ảnh so không đổi theo ngày chạy.
const DATE = new Date(2026, 9, 8)
const NOW = new Date(2026, 9, 8, 13, 20)
const at = (day: number, h: number, m = 0) => new Date(2026, 9, day, h, m)

function Initials({
  children,
  color,
}: {
  children: string
  color: "blue" | "purple" | "sky"
}) {
  return (
    <Avatar size="sm" color={color}>
      <AvatarFallback>{children}</AvatarFallback>
    </Avatar>
  )
}

function Room({ icon: Icon }: { icon: typeof OfficeIcon }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-fg-quaternary forced-edge">
      <Icon className="size-4" aria-hidden />
    </span>
  )
}

const RESOURCES: ScheduleResource[] = [
  {
    id: "ava",
    name: "Ava Wright",
    shortName: "Ava",
    description: "Product designer",
    avatar: <Initials color="blue">AW</Initials>,
  },
  {
    id: "noah",
    name: "Noah Kim",
    shortName: "Noah",
    description: "Engineer",
    avatar: <Initials color="purple">NK</Initials>,
  },
  {
    id: "mia",
    name: "Mia Chen",
    shortName: "Mia",
    description: "Researcher",
    avatar: <Initials color="sky">MC</Initials>,
  },
  {
    id: "r1",
    name: "Room Aurora",
    shortName: "Aurora",
    description: "8 seats",
    avatar: <Room icon={OfficeIcon} />,
  },
  {
    id: "r2",
    name: "Room Atlas",
    shortName: "Atlas",
    description: "12 seats, projector",
    avatar: <Room icon={PresentationIcon} />,
  },
]

const HOUR_EVENTS: ScheduleEvent[] = [
  {
    id: "h1",
    resourceId: "ava",
    title: "Wireframe review",
    start: at(8, 9),
    end: at(8, 10, 30),
    color: "purple",
  },
  {
    id: "h2",
    resourceId: "ava",
    title: "Design critique",
    start: at(8, 13),
    end: at(8, 14),
    color: "pink",
  },
  {
    id: "h3",
    resourceId: "noah",
    title: "Sprint planning",
    start: at(8, 10),
    end: at(8, 12),
    color: "blue",
  },
  {
    id: "h4",
    resourceId: "noah",
    title: "Pairing",
    start: at(8, 14),
    end: at(8, 16),
    color: "teal",
  },
  {
    id: "h5",
    resourceId: "mia",
    title: "User interviews",
    start: at(8, 11),
    end: at(8, 13),
    color: "green",
  },
  {
    id: "h6",
    resourceId: "r1",
    title: "Sprint planning",
    start: at(8, 10),
    end: at(8, 12),
    color: "blue",
  },
  {
    id: "h7",
    resourceId: "r2",
    title: "All hands",
    start: at(8, 15),
    end: at(8, 16, 30),
    color: "orange",
  },
]

const DAY_EVENTS: ScheduleEvent[] = [
  {
    id: "d1",
    resourceId: "ava",
    title: "Design sprint",
    start: at(5, 0),
    end: at(8, 0),
    color: "purple",
  },
  {
    id: "d2",
    resourceId: "ava",
    title: "Off",
    start: at(10, 0),
    end: at(11, 0),
    color: "gray",
  },
  {
    id: "d3",
    resourceId: "noah",
    title: "Release week",
    start: at(6, 0),
    end: at(10, 0),
    color: "blue",
  },
  {
    id: "d4",
    resourceId: "mia",
    title: "Field study",
    start: at(8, 0),
    end: at(10, 0),
    color: "green",
  },
  {
    id: "d5",
    resourceId: "r1",
    title: "Workshop",
    start: at(7, 0),
    end: at(8, 0),
    color: "orange",
  },
  {
    id: "d6",
    resourceId: "r2",
    title: "Training",
    start: at(9, 0),
    end: at(11, 0),
    color: "indigo",
  },
]

const LABEL = (
  <>
    <span className="desktop:hidden">Team</span>
    <span className="max-desktop:hidden">Team &amp; rooms</span>
  </>
)

export function ResourceScheduleDemo() {
  const [selected, setSelected] = React.useState<string | undefined>("h3")
  return (
    <ResourceSchedule
      resources={RESOURCES}
      events={HOUR_EVENTS}
      date={DATE}
      now={NOW}
      today={DATE}
      resourceLabel={LABEL}
      selectedEventId={selected}
      onEventSelect={(e) => setSelected(e.id)}
    />
  )
}

export function ResourceScheduleDaysDemo() {
  return (
    <ResourceSchedule
      scale="days"
      resources={RESOURCES}
      events={DAY_EVENTS}
      date={DATE}
      now={NOW}
      today={DATE}
      resourceLabel={LABEL}
    />
  )
}
