import { StackTraceDemo } from "@/components/ai-elements/stack-trace"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/stack-trace")

const COMPOSITION = `Trace
└── TraceCollapsible (TraceLine status="error")
    └── TraceCollapsibleContent
        ├── ul (khung gọi của dự án)
        └── TraceCollapsible (khung của thư viện) · CodeBlock size="sm"`

const COMPARE: readonly ComparisonItem[] = [
  ["terminal", "kết quả của một lệnh."],
  ["code-block", "đoạn mã, không phải lỗi."],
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
      slug="stack-trace"
      status="Stable"
      parts={["trace", "code-block"]}
      description={
        <p>
          Lỗi kèm vị trí trong mã: khung gọi của dự án hiện trước, khung của thư
          viện thu lại.
        </p>
      }
      usage={demoSource("stack-trace")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>Khung gọi là danh sách có tên &quot;Stack frames&quot;.</li>
          <li>Nút chép có trong Code block để gửi lỗi cho người khác.</li>
        </>
      }
      comparison={<ComparisonList current="stack-trace" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <StackTraceDemo />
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
          StackTrace của AI SDK Elements tự tách chuỗi lỗi; ở đây dữ liệu khung
          gọi do ứng dụng đưa vào.
        </li>
      }
    />
  )
}
