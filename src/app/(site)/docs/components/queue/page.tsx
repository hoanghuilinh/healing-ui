import { QueueDemo } from "@/components/ai-elements/queue"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/queue")

const COMPOSITION = `Trace
├── TraceCollapsible ("3 to do")
│   └── Trace · TraceLine (running, pending)
└── TraceCollapsible ("1 completed")
    └── Trace · TraceLine`

const COMPARE: readonly ComparisonItem[] = [
  ["plan", "các bước dự định, chưa theo dõi tiến độ."],
  ["steps", "quy trình người dùng tự đi qua."],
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
      slug="queue"
      status="Stable"
      parts={["trace", "spinner", "button"]}
      description={
        <p>
          Danh sách việc của trợ lý, chia phần còn lại và phần đã xong; việc
          đang làm có vòng quay.
        </p>
      }
      usage={demoSource("queue")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Số việc trong tiêu đề đổi thì được đọc lại (aria-live polite).
          </li>
          <li>
            Việc đã xong nằm trong nhóm &quot;completed&quot;, không chỉ khác
            icon.
          </li>
        </>
      }
      comparison={<ComparisonList current="queue" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <QueueDemo />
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
          Queue của AI SDK Elements có thêm ảnh và tệp trong mục; ở đây đặt
          Attachment vào TraceCollapsibleContent khi cần.
        </li>
      }
    />
  )
}
