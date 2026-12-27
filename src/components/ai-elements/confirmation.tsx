"use client"

import * as React from "react"
import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"
import { Button } from "@/registry/healing/ui/button"
import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

/** Hỏi trước khi công cụ chạy. Trả lời xong thì thẻ thành một dòng Trace. */
export function ConfirmationDemo() {
  const [answer, setAnswer] = React.useState<"approved" | "denied" | null>(null)
  const id = React.useId()
  const result = React.useRef<HTMLDivElement>(null)
  // Nút vừa bấm biến mất: chuyển focus sang kết quả để bàn phím không rơi về đầu trang.
  React.useEffect(() => {
    if (answer) result.current?.focus()
  }, [answer])

  if (answer) {
    return (
      <Trace ref={result} tabIndex={-1} className="outline-none">
        <TraceLine>
          <TraceIcon>
            <SquareTerminalIcon />
          </TraceIcon>
          <TraceTitle>
            {answer === "approved" ? "Ran rm -rf dist" : "Denied rm -rf dist"}
          </TraceTitle>
        </TraceLine>
      </Trace>
    )
  }
  return (
    <div
      role="group"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      className="flex w-full flex-wrap items-center gap-xl rounded-xl bg-primary p-xl inset-ring inset-ring-(--color-border-secondary)"
    >
      <SquareTerminalIcon className="size-5 shrink-0 text-fg-quaternary" />
      <div className="flex min-w-48 flex-1 flex-col gap-xxs">
        <p
          id={`${id}-title`}
          className="text-sm font-semibold wrap-anywhere text-primary"
        >
          Run <code className="font-mono">rm -rf dist</code>?
        </p>
        <p id={`${id}-description`} className="text-sm text-tertiary">
          This deletes the build folder in this project.
        </p>
      </div>
      <div className="flex gap-md">
        <Button
          size="sm"
          hierarchy="secondary"
          onClick={() => setAnswer("denied")}
        >
          Deny
        </Button>
        <Button size="sm" onClick={() => setAnswer("approved")}>
          Approve
        </Button>
      </div>
    </div>
  )
}
