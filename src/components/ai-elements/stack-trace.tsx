import CircleXmarkIcon from "@healing-icons/react/outline/circle-xmark"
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

const MESSAGE = "TypeError: Cannot read properties of undefined (reading 'map')"
const FRAMES = [
  { call: "InvoiceList", file: "app/invoices/list.tsx", at: "18:22" },
  { call: "InvoicePage", file: "app/invoices/page.tsx", at: "9:10" },
]
const LIBRARY = [
  "at renderWithHooks (react-dom/client.js:5529:18)",
  "at beginWork (react-dom/client.js:8941:16)",
]

/** Lỗi kèm vị trí trong mã: khung gọi của dự án hiện trước, phần thư viện thu lại. */
export function StackTraceDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <CircleXmarkIcon />
            </TraceIcon>
            {/* Tin lỗi phải đọc được hết: cho xuống dòng thay vì cắt. */}
            <TraceTitle className="whitespace-normal">{MESSAGE}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-col gap-md">
          <ul
            aria-label="Stack frames"
            className="flex flex-col gap-xs font-mono text-xs"
          >
            {FRAMES.map((frame) => (
              <li key={frame.file}>
                <span className="text-primary">{frame.call}</span> {frame.file}:
                {frame.at}
              </li>
            ))}
          </ul>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceTitle>{LIBRARY.length} library frames</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <CodeBlock
                size="sm"
                wrap
                language="stack trace"
                code={LIBRARY.join("\n")}
              />
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
