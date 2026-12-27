import BookIcon from "@healing-icons/react/outline/book"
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

const STEPS = [
  "Store the theme in a cookie",
  "Read the cookie before the first paint",
  "Add a toggle to Settings, Appearance",
]

/** Kế hoạch trước khi làm: tóm tắt và các bước; mở sẵn để người dùng đọc rồi duyệt. */
export function PlanDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <BookIcon />
            </TraceIcon>
            <TraceTitle>Plan: dark mode for settings</TraceTitle>
            <TraceDescription>3 steps</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-col gap-md text-secondary">
          <p>
            The theme moves from local storage to a cookie, so the page does not
            flash.
          </p>
          <ol className="flex list-decimal flex-col gap-xs ps-2xl marker:text-tertiary">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

/** Đang viết kế hoạch: status running, chưa mở được. */
export function PlanRunning() {
  return (
    <Trace>
      <TraceLine status="running">
        <TraceIcon>
          <BookIcon />
        </TraceIcon>
        <TraceTitle>Writing a plan</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
