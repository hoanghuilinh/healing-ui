"use client"

import * as React from "react"
import CheckListIcon from "@healing-icons/react/outline/check-list"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleDashedIcon from "@healing-icons/react/outline/circle-dashed"
import ClockIcon from "@healing-icons/react/outline/clock"
import { Button } from "@/registry/healing/ui/button"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

const TASKS = [
  "Add a dark variant to the theme tokens",
  "Read the theme from a cookie",
  "Add a toggle to the settings page",
  "Check contrast on the charts",
]

/** Danh sách việc: phần còn lại và phần đã xong. Bấm nút để chạy từng việc. */
export function QueueDemo() {
  const [current, setCurrent] = React.useState(1)
  const pending = TASKS.slice(current)
  const done = TASKS.slice(0, current)
  return (
    <div className="flex flex-col items-start gap-2xl">
      <Trace aria-live="polite">
        {pending.length > 0 && (
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <ClockIcon />
                </TraceIcon>
                <TraceTitle>{pending.length} to do</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <Trace>
                {pending.map((task, i) => (
                  <TraceLine
                    key={task}
                    status={i === 0 ? "running" : "pending"}
                  >
                    <TraceIcon>
                      {i === 0 ? (
                        <SpinnerGraphic size="inline" />
                      ) : (
                        <CircleDashedIcon />
                      )}
                    </TraceIcon>
                    <TraceTitle>{task}</TraceTitle>
                  </TraceLine>
                ))}
              </Trace>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        )}
        {done.length > 0 && (
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <CheckListIcon />
                </TraceIcon>
                <TraceTitle>{done.length} completed</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <Trace>
                {done.map((task) => (
                  <TraceLine key={task}>
                    <TraceIcon>
                      <CircleCheckIcon />
                    </TraceIcon>
                    <TraceTitle>{task}</TraceTitle>
                  </TraceLine>
                ))}
              </Trace>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        )}
      </Trace>
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => setCurrent((n) => (n + 1) % (TASKS.length + 1))}
      >
        {pending.length > 0 ? "Finish current task" : "Start over"}
      </Button>
    </div>
  )
}
