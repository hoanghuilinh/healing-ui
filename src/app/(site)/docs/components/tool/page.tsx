import { ToolDemo, ToolStates } from "@/components/ai-elements/tool"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/tool")

const COMPOSITION = `Trace
└── TraceCollapsible
    ├── TraceCollapsibleTrigger · TraceLine
    └── TraceCollapsibleContent
        ├── Input · CodeBlock size="sm"
        └── Output · CodeBlock size="sm"`

const COMPARE: readonly ComparisonItem[] = [
  ["terminal", "riêng cho lệnh dòng lệnh."],
  ["confirmation", "phải hỏi trước khi chạy."],
  ["subagent", "giao việc cho tác tử khác."],
]

const ROWS = [
  [
    "running",
    'đang chạy: chữ text-secondary, viết thì hiện tại ("Running pnpm test")',
    "",
  ],
  [
    "(không đặt)",
    'đã xong: chữ text-tertiary, viết thì quá khứ ("Ran pnpm test")',
    "",
  ],
  ["error", 'hỏng: chữ text-error-primary ("Failed to run pnpm test")', ""],
  ["pending", 'chưa tới lượt: icon mờ ("Waiting to run pnpm test")', ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="tool"
      status="Stable"
      parts={["trace", "code-block"]}
      description={
        <p>
          Một lần trợ lý gọi công cụ: dòng nói đã làm gì, mở ra tham số và kết
          quả.
        </p>
      }
      usage={demoSource("tool")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Icon trang trí (aria-hidden): trạng thái nằm trong câu chữ
            (&quot;Running…&quot;, &quot;Failed to…&quot;), không chỉ ở màu.
          </li>
        </>
      }
      comparison={<ComparisonList current="tool" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ToolDemo />
            </div>
          </Section>
          <Section level={3} id="states" title="Trạng thái">
            <div className="w-full max-w-(--width-xl)">
              <ToolStates />
            </div>
          </Section>
        </>
      }
      api={[
        {
          name: "TraceLine status",
          heads: ["status", "Khi nào và cách viết"],
          rows: ROWS,
        },
      ]}
      shadcnDiff={
        <li>
          Tool của AI SDK Elements hiện tên hàm và Badge trạng thái; ở đây câu
          chữ nói cả việc lẫn trạng thái.
        </li>
      }
    />
  )
}
