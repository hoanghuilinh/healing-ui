"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { GanttChart, type GanttTask } from "@/registry/healing/ui/gantt-chart"

// Ngày cố định (như Figma: 8 tuần từ Aug 31, hôm nay Sep 30) để demo và ảnh so không đổi.
const TODAY = new Date(2026, 8, 30)
const d = (m: number, day: number) => new Date(2026, m - 1, day)

function Who({ children }: { children: string }) {
  return (
    <Avatar size="xs" color="blue">
      <AvatarFallback>{children}</AvatarFallback>
    </Avatar>
  )
}

const TASKS: GanttTask[] = [
  {
    id: "research",
    name: "Research",
    children: [
      {
        id: "interviews",
        name: "User interviews",
        start: d(8, 31),
        end: d(9, 11),
        color: "indigo",
        assignee: <Who>MC</Who>,
      },
      {
        id: "audit",
        name: "Competitor audit",
        start: d(9, 7),
        end: d(9, 18),
        color: "indigo",
        assignee: <Who>LT</Who>,
      },
    ],
  },
  {
    id: "design",
    name: "Design",
    children: [
      {
        id: "wireframes",
        name: "Wireframes",
        start: d(9, 14),
        end: d(9, 25),
        color: "pink",
        assignee: <Who>AD</Who>,
      },
      {
        id: "ui",
        name: "UI design",
        start: d(9, 21),
        end: d(10, 7),
        color: "pink",
        assignee: <Who>AD</Who>,
      },
      {
        id: "signoff",
        name: "Design sign-off",
        type: "milestone",
        start: d(10, 9),
        color: "pink",
      },
    ],
  },
  {
    id: "build",
    name: "Build",
    children: [
      {
        id: "frontend",
        name: "Frontend",
        start: d(9, 28),
        end: d(10, 15),
        color: "teal",
        assignee: <Who>LT</Who>,
      },
      {
        id: "qa",
        name: "QA & fixes",
        start: d(10, 12),
        end: d(10, 22),
        color: "orange",
        assignee: <Who>MC</Who>,
      },
      {
        id: "beta",
        name: "Beta launch",
        type: "milestone",
        start: d(10, 24),
        color: "brand",
      },
    ],
  },
]

export function GanttChartDemo() {
  return <GanttChart tasks={TASKS} weeks={8} today={TODAY} />
}

export function GanttChartCollapsedDemo() {
  const [open, setOpen] = React.useState<string[]>(["design"])
  return (
    <div className="flex flex-col gap-md">
      <GanttChart
        tasks={TASKS}
        weeks={8}
        today={TODAY}
        expanded={open}
        onExpandedChange={setOpen}
      />
      <p className="text-xs text-tertiary" aria-live="polite">
        Open groups: {open.length ? open.join(", ") : "none"}
      </p>
    </div>
  )
}
