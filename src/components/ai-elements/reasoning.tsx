"use client"

import * as React from "react"
import BrainIcon from "@healing-icons/react/outline/brain"
import { Button } from "@/registry/healing/ui/button"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

/** Phần suy nghĩ: tự mở khi đang nghĩ, tự thu khi xong; người dùng bấm thì giữ theo ý người dùng. */
export function ReasoningDemo() {
  const [thinking, setThinking] = React.useState(false)
  const [open, setOpen] = React.useState<boolean>()
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <div className="flex flex-col items-start gap-2xl">
      <Trace>
        <TraceCollapsible open={open ?? thinking} onOpenChange={setOpen}>
          <TraceCollapsibleTrigger>
            <TraceLine status={thinking ? "running" : undefined}>
              <TraceIcon>
                <BrainIcon />
              </TraceIcon>
              <TraceTitle>
                {thinking ? "Thinking" : "Thought for 4 seconds"}
              </TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent className="flex flex-col gap-md">
            <p>
              The error only happens on the first request after a deploy, so I
              looked at what a deploy resets.
            </p>
            <p>
              The rate limiter keeps its counters in memory. A new instance
              starts at zero and lets a burst through.
            </p>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <p className="text-md text-secondary" aria-live="polite">
          {thinking
            ? ""
            : "Move the counters to shared storage so a deploy does not reset them."}
        </p>
      </Trace>
      <Button
        size="sm"
        hierarchy="secondary"
        disabled={thinking}
        onClick={() => {
          setOpen(undefined)
          setThinking(true)
          timer.current = setTimeout(() => setThinking(false), 2500)
        }}
      >
        Think again
      </Button>
    </div>
  )
}
