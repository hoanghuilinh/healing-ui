import { ChainOfThoughtDemo } from "@/components/ai-elements/chain-of-thought"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/chain-of-thought")

const COMPOSITION = `Trace
└── TraceCollapsible (tóm tắt)
    ├── TraceCollapsibleTrigger · TraceLine
    └── TraceCollapsibleContent keepMounted
        └── Trace (các bước: TraceLine, TraceCollapsible)`

const COMPARE: readonly ComparisonItem[] = [
  ["reasoning", "lời suy nghĩ dạng văn xuôi."],
  ["task", "một việc cụ thể và các tệp đã đụng tới."],
  ["steps", "quy trình người dùng tự đi qua, không phải việc của trợ lý."],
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
      slug="chain-of-thought"
      status="Stable"
      parts={["trace", "code-block", "badge"]}
      description={
        <p>
          Dòng tóm tắt mở ra các bước trợ lý đã làm: &quot;Researched in 3
          steps&quot;. Mỗi bước là một dòng, có thể mở ra kết quả riêng.
        </p>
      }
      usage={demoSource("chain-of-thought")}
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
          <li>
            keepMounted ở phần tóm tắt: thu lại rồi mở ra, các bước giữ nguyên
            trạng thái mở.
          </li>
        </>
      }
      comparison={<ComparisonList current="chain-of-thought" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ChainOfThoughtDemo />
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
          ChainOfThought của AI SDK Elements: Header là TraceCollapsibleTrigger,
          Step là TraceLine (active thành running, complete thành không đặt
          status), SearchResult là Badge.
        </li>
      }
    />
  )
}
