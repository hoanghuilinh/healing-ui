import { TaskDemo } from "@/components/ai-elements/task"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/task")

const COMPOSITION = `Trace
└── TraceCollapsible (mỗi việc)
    ├── TraceCollapsibleTrigger · TraceLine
    └── TraceCollapsibleContent · Trace
        └── TraceLine (mỗi thao tác)`

const COMPARE: readonly ComparisonItem[] = [
  ["queue", "danh sách mọi việc, còn và xong."],
  ["chain-of-thought", "gộp mọi bước vào một dòng tóm tắt."],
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
      slug="task"
      status="Stable"
      parts={["trace", "spinner"]}
      description={
        <p>Một việc trợ lý đang làm và các tệp đã đọc, đã sửa trong việc đó.</p>
      }
      usage={demoSource("task")}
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
      comparison={<ComparisonList current="task" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <TaskDemo />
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
      shadcnDiff={<li>Giống shadcn.</li>}
    />
  )
}
