import { SubagentDemo, SubagentStates } from "@/components/ai-elements/subagent"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/subagent")

const COMPOSITION = `Trace
└── TraceCollapsible
    ├── TraceCollapsibleTrigger · TraceLine
    └── TraceCollapsibleContent keepMounted
        ├── Badge (công cụ)
        ├── việc được giao
        ├── Trace (các bước)
        └── câu trả lời`

const COMPARE: readonly ComparisonItem[] = [
  ["tool", "một lần gọi công cụ, không có bước con."],
  ["task", "việc do chính trợ lý làm."],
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
      slug="subagent"
      status="Stable"
      parts={["trace", "badge"]}
      description={
        <p>
          Tác tử phụ được giao một việc riêng: việc giao, công cụ dùng được, các
          bước và câu trả lời gửi về.
        </p>
      }
      usage={demoSource("subagent")}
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
      comparison={<ComparisonList current="subagent" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <SubagentDemo />
            </div>
          </Section>
          <Section level={3} id="states" title="Nhiều tác tử song song">
            <div className="w-full max-w-(--width-xl)">
              <SubagentStates />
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
          Agent của AI SDK Elements hiện cả lược đồ công cụ; ở đây chỉ hiện tên
          công cụ.
        </li>
      }
    />
  )
}
