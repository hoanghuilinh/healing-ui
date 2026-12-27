"use client"

import DotsIcon from "@healing-icons/react/outline/dots"

import { Avatar, AvatarImage } from "@/registry/healing/ui/avatar"
import {
  AvatarGroup,
  AvatarGroupCount,
} from "@/registry/healing/ui/avatar-group"
import {
  DayPlanner,
  type PlannerEvent,
} from "@/registry/healing/ui/day-planner"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Ngày cố định để demo và ảnh so không đổi theo ngày chạy.
const TODAY = new Date(2026, 9, 8)
const NOW = new Date(2026, 9, 8, 13, 20)
const at = (day: number, h: number, m = 0) => new Date(2026, 9, day, h, m)

function Team() {
  return (
    <AvatarGroup size="sm">
      {[1, 2, 3].map((i) => (
        <Avatar key={i}>
          <AvatarImage src={`/examples/avatar-${i}.svg`} alt="" />
        </Avatar>
      ))}
      <AvatarGroupCount label="5 more attendees">+5</AvatarGroupCount>
    </AvatarGroup>
  )
}

const EVENTS: PlannerEvent[] = [
  {
    id: "p1",
    title: "Wireframe review",
    start: at(8, 9),
    end: at(8, 10),
    color: "purple",
    description: "Done",
    attendees: <Team />,
  },
  {
    id: "p2",
    title: "Design system sync",
    start: at(8, 11),
    end: at(8, 12),
    color: "blue",
    description: "Done",
    attendees: <Team />,
  },
  {
    id: "p3",
    title: "Product demo",
    start: at(8, 13),
    end: at(8, 15, 30),
    color: "brand",
    description: "In progress",
    attendees: <Team />,
    note: "Walk through the new dashboard and the Q&A flow. Final colors wait for approval.",
  },
  {
    id: "p4",
    title: "Usability test",
    start: at(8, 16, 30),
    end: at(8, 17, 30),
    color: "teal",
    description: "Upcoming",
    attendees: <Team />,
  },
  {
    id: "p5",
    title: "Planning",
    start: at(5, 10),
    end: at(5, 11),
    color: "indigo",
    description: "Done",
  },
  {
    id: "p6",
    title: "Interview",
    start: at(6, 14),
    end: at(6, 15),
    color: "orange",
    description: "Done",
  },
  {
    id: "p7",
    title: "Standup",
    start: at(9, 9),
    end: at(9, 9, 15),
    color: "gray",
    description: "Upcoming",
  },
  {
    id: "p8",
    title: "Retro",
    start: at(9, 9, 30),
    end: at(9, 10, 30),
    color: "pink",
    description: "Upcoming",
    note: "Bring one thing that went well.",
  },
]

const actions = (e: PlannerEvent) => (
  <IconButton
    size="2xs"
    hierarchy="tertiary"
    icon={<DotsIcon />}
    accessibleLabel={`More options for ${e.title}`}
    tooltip="More options"
  />
)

export function DayPlannerDemo() {
  return (
    <div className="w-full max-w-112">
      <DayPlanner
        events={EVENTS}
        today={TODAY}
        now={NOW}
        eventActions={actions}
      />
    </div>
  )
}

export function DayPlannerCloseEventsDemo() {
  return (
    <div className="w-full max-w-90">
      <DayPlanner
        events={EVENTS}
        today={TODAY}
        defaultDate={at(9, 0)}
        now={NOW}
        startHour={9}
        endHour={12}
      />
    </div>
  )
}
