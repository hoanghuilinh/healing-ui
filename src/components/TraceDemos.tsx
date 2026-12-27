import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import FileIcon from "@healing-icons/react/outline/file"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"

import { CodeBlock } from "@/registry/healing/ui/code-block"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

/** Ba dòng của một lượt làm việc: tìm, chạy lệnh (mở ra kết quả), đang viết câu trả lời. */
export function TraceDemo() {
  return (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <MagnifierIcon />
        </TraceIcon>
        <TraceTitle>Searched the code for cacheKey</TraceTitle>
        <TraceDescription>4 results</TraceDescription>
      </TraceLine>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <SquareTerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran pnpm test cache</TraceTitle>
            <TraceDescription>3s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock
            size="sm"
            wrap
            language="terminal"
            code={"Test Files  1 passed\nTests  8 passed"}
          />
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="running">
        <TraceIcon>
          <SpinnerGraphic size="inline" />
        </TraceIcon>
        <TraceTitle>Writing the answer</TraceTitle>
      </TraceLine>
    </Trace>
  )
}

const STATES = [
  { status: undefined, title: "Read the project files" },
  { status: "running", title: "Reading the project files" },
  { status: "error", title: "Failed to read the project files" },
  { status: "pending", title: "Waiting to read the project files" },
] as const

export function TraceStates() {
  return (
    <Trace>
      {STATES.map(({ status, title }) => (
        <TraceLine key={title} status={status}>
          <TraceIcon>
            <FileIcon />
          </TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      ))}
    </Trace>
  )
}

/** Trace trong Trace: bước nằm trong phần tóm tắt, nối bằng đường kẻ. */
export function TraceNested() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <CircleCheckIcon />
            </TraceIcon>
            <TraceTitle>Explored 2 files</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            {[
              "src/theme/tokens.ts",
              "src/app/a/very/long/path/that/does/not/fit/on/a/small/screen/layout.tsx",
            ].map((file) => (
              <TraceLine key={file}>
                <TraceIcon>
                  <FileIcon />
                </TraceIcon>
                <TraceTitle>Read {file}</TraceTitle>
              </TraceLine>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
