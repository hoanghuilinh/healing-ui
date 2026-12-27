import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"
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

const OUTPUT = `$ pnpm build
Creating an optimized production build
Compiled successfully in 8.4s
Generating static pages (214/214)`

/** Lệnh đã chạy và kết quả; kết quả dài thì cuộn trong khung cao tối đa 256. */
export function TerminalDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <SquareTerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran pnpm build</TraceTitle>
            <TraceDescription>21s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock
            size="sm"
            wrap
            maxHeight={256}
            language="terminal"
            code={OUTPUT}
          />
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

/** Lệnh hỏng: dòng và kết quả màu lỗi, chữ nói rõ mã thoát. */
export function TerminalError() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <SquareTerminalIcon />
            </TraceIcon>
            <TraceTitle>Failed to run pnpm typecheck</TraceTitle>
            <TraceDescription>exit code 2</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock
            size="sm"
            wrap
            tone="error"
            language="terminal"
            code={
              "src/app/layout.tsx:12:7\nType 'string | undefined' is not assignable to type 'Theme'."
            }
          />
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
