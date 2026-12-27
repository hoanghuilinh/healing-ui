import GlobeIcon from "@healing-icons/react/outline/globe"
import LinkIcon from "@healing-icons/react/outline/link"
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

const SOURCES = [
  {
    title: "Image component",
    site: "nextjs.org",
    url: "https://nextjs.org/docs/app/api-reference/components/image",
  },
  {
    title: "HTTP caching",
    site: "developer.mozilla.org",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  },
  {
    title: "Optimize images",
    site: "web.dev",
    url: "https://web.dev/articles/fast#optimize_your_images",
  },
]

/** Nguồn trợ lý đã dùng: mỗi nguồn là một liên kết mở tab mới. */
export function SourcesDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <GlobeIcon />
            </TraceIcon>
            <TraceTitle>Used {SOURCES.length} sources</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                <TraceLine>
                  <TraceIcon>
                    <LinkIcon />
                  </TraceIcon>
                  <TraceTitle>{source.title}</TraceTitle>
                  <TraceDescription>
                    {source.site}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </TraceDescription>
                </TraceLine>
              </a>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
