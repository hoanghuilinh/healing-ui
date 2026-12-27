import { PlanDemo, PlanRunning } from "@/components/ai-elements/plan"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/plan")

const COMPOSITION = `Trace
└── TraceCollapsible defaultOpen
    ├── TraceCollapsibleTrigger · TraceLine ("Plan: …")
    └── TraceCollapsibleContent (đoạn tóm tắt, danh sách ol)`

const COMPARE: readonly ComparisonItem[] = [
  ["queue", "theo dõi việc nào đã xong, việc nào còn lại."],
  ["confirmation", "cần người dùng đồng ý rồi mới chạy."],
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
      slug="plan"
      status="Stable"
      parts={["trace"]}
      description={
        <p>
          Kế hoạch trợ lý định làm: tóm tắt và các bước. Mở sẵn để người dùng
          đọc trước khi cho chạy.
        </p>
      }
      usage={demoSource("plan")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Các bước là danh sách có thứ tự (ol): trình đọc màn hình đọc số bước
            và tổng số.
          </li>
        </>
      }
      comparison={<ComparisonList current="plan" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <PlanDemo />
            </div>
          </Section>
          <Section level={3} id="running" title="Đang viết kế hoạch">
            <div className="w-full max-w-(--width-xl)">
              <PlanRunning />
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
          Plan của AI SDK Elements là Card; shadcn và Healing dùng Trace để cùng
          nhịp với các dòng khác trong câu trả lời.
        </li>
      }
    />
  )
}
