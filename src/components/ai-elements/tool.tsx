import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"
import WrenchIcon from "@healing-icons/react/outline/wrench"
import { CodeBlock } from "@/registry/healing/ui/code-block"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

/** Một lần gọi công cụ: dòng nói đã làm gì, mở ra tham số và kết quả. */
export function ToolDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <WrenchIcon />
            </TraceIcon>
            <TraceTitle>Checked the weather in Da Nang</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-col gap-md">
          <p className="font-medium text-secondary">Input</p>
          <CodeBlock
            size="sm"
            language="json"
            code={'{ "city": "Da Nang", "unit": "celsius" }'}
          />
          <p className="font-medium text-secondary">Output</p>
          <CodeBlock
            size="sm"
            language="json"
            code={'{ "temperature": 27, "sky": "cloudy" }'}
          />
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

/** Thì của câu nói trạng thái: đang chạy, đã xong, hỏng, bị từ chối, đang chờ. */
export function ToolStates() {
  return (
    <Trace>
      <TraceLine status="running">
        <TraceIcon>
          <SquareTerminalIcon />
        </TraceIcon>
        <TraceTitle>Running pnpm test</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <SquareTerminalIcon />
        </TraceIcon>
        <TraceTitle>Ran git status</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <SquareTerminalIcon />
        </TraceIcon>
        <TraceTitle>Failed to run pnpm dev</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <SquareTerminalIcon />
        </TraceIcon>
        <TraceTitle>Denied rm -rf dist</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <SquareTerminalIcon />
        </TraceIcon>
        <TraceTitle>Waiting to run pnpm build</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
