import AiAgentsIcon from "@healing-icons/react/outline/ai-agents"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"
import { Badge } from "@/registry/healing/ui/badge"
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

/** Tác tử phụ: việc được giao, công cụ được dùng, các bước và câu trả lời gửi về. */
export function SubagentDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <AiAgentsIcon />
            </TraceIcon>
            <TraceTitle>Ran the research agent</TraceTitle>
            <TraceDescription>48s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted className="flex flex-col gap-xl">
          <div className="flex flex-wrap gap-sm">
            <Badge size="sm">searchCode</Badge>
            <Badge size="sm">runCommand</Badge>
          </div>
          <p>Find out why image optimization runs again on every deploy.</p>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <MagnifierIcon />
              </TraceIcon>
              <TraceTitle>Searched the code for cacheKey</TraceTitle>
            </TraceLine>
            <TraceLine>
              <TraceIcon>
                <SquareTerminalIcon />
              </TraceIcon>
              <TraceTitle>Ran git log scripts/optimize-images.ts</TraceTitle>
            </TraceLine>
          </Trace>
          <p className="text-secondary">
            The cache key includes the commit, so no deploy can reuse it.
          </p>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

/** Nhiều tác tử chạy song song: mỗi tác tử một dòng, trạng thái riêng. */
export function SubagentStates() {
  return (
    <Trace>
      <TraceLine status="running">
        <TraceIcon>
          <AiAgentsIcon />
        </TraceIcon>
        <TraceTitle>Running the review agent</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <AiAgentsIcon />
        </TraceIcon>
        <TraceTitle>Waiting to run the docs agent</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <AiAgentsIcon />
        </TraceIcon>
        <TraceTitle>Failed to run the test agent</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
