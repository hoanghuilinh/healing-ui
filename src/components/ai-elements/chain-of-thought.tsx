import CheckListIcon from "@healing-icons/react/outline/check-list"
import GlobeIcon from "@healing-icons/react/outline/globe"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"
import { Badge } from "@/registry/healing/ui/badge"
import { CodeBlock } from "@/registry/healing/ui/code-block"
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

const SITES = ["nextjs.org", "github.com", "web.dev"]

/** Dòng tóm tắt mở ra các bước; mỗi bước lại mở ra kết quả của nó. */
export function ChainOfThoughtDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <CheckListIcon />
            </TraceIcon>
            <TraceTitle>Researched in 3 steps</TraceTitle>
            <TraceDescription>12s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <SquareTerminalIcon />
                  </TraceIcon>
                  <TraceTitle>Read the build log</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <CodeBlock
                  size="sm"
                  language="log"
                  code={"Image cache: MISS\nOptimized 214 images in 96s"}
                />
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <GlobeIcon />
                  </TraceIcon>
                  <TraceTitle>
                    Searched the web for “image cache key”
                  </TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent className="flex flex-wrap gap-sm">
                {SITES.map((site) => (
                  <Badge key={site} size="sm">
                    {site}
                  </Badge>
                ))}
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceLine>
              <TraceIcon>
                <MagnifierIcon />
              </TraceIcon>
              <TraceTitle>Searched the code for cacheKey</TraceTitle>
            </TraceLine>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <p className="text-md text-secondary">
        The cache key includes the commit, so every deploy starts from an empty
        cache.
      </p>
    </Trace>
  )
}
