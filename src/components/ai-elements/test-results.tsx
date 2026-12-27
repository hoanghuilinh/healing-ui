import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleDashedIcon from "@healing-icons/react/outline/circle-dashed"
import CircleXmarkIcon from "@healing-icons/react/outline/circle-xmark"
import FlaskIcon from "@healing-icons/react/outline/flask"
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

/** Kết quả test: tóm tắt đếm đủ ba loại; test hỏng mở sẵn kèm lỗi. Mỗi dòng có chữ đọc riêng cho trạng thái. */
export function TestResultsDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <FlaskIcon />
            </TraceIcon>
            <TraceTitle>1 failed, 2 passed, 1 skipped</TraceTitle>
            <TraceDescription>3.2s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine status="error">
                  <TraceIcon>
                    <CircleXmarkIcon />
                  </TraceIcon>
                  <TraceTitle>
                    <span className="sr-only">Failed: </span>applies a coupon
                    twice
                  </TraceTitle>
                  <TraceDescription>48ms</TraceDescription>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <CodeBlock
                  size="sm"
                  wrap
                  tone="error"
                  language="test"
                  code={
                    "Expected: 90\nReceived: 80\n  at checkout.test.ts:42:18"
                  }
                />
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceLine>
              <TraceIcon className="text-fg-success-primary">
                <CircleCheckIcon />
              </TraceIcon>
              <TraceTitle>
                <span className="sr-only">Passed: </span>adds an item to the
                cart
              </TraceTitle>
              <TraceDescription>12ms</TraceDescription>
            </TraceLine>
            <TraceLine>
              <TraceIcon className="text-fg-success-primary">
                <CircleCheckIcon />
              </TraceIcon>
              <TraceTitle>
                <span className="sr-only">Passed: </span>removes an item from
                the cart
              </TraceTitle>
              <TraceDescription>9ms</TraceDescription>
            </TraceLine>
            <TraceLine>
              <TraceIcon>
                <CircleDashedIcon />
              </TraceIcon>
              <TraceTitle>
                <span className="sr-only">Skipped: </span>pays with a saved card
              </TraceTitle>
            </TraceLine>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
