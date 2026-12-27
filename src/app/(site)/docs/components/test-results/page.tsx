import { TestResultsDemo } from "@/components/ai-elements/test-results"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/test-results")

const COMPOSITION = `Trace
└── TraceCollapsible (tóm tắt)
    └── TraceCollapsibleContent · Trace
        ├── TraceCollapsible (test hỏng) · CodeBlock tone="error"
        └── TraceLine (test đạt, bỏ qua)`

const COMPARE: readonly ComparisonItem[] = [
  ["terminal", "kết quả thô của lệnh chạy test."],
  ["table", "so sánh nhiều lần chạy."],
]

const ROWS = [
  ["hỏng", 'TraceLine status="error", CircleXmarkIcon', ""],
  ["đạt", "CircleCheckIcon màu fg-success-primary", ""],
  ["bỏ qua", "CircleDashedIcon", ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="test-results"
      status="Stable"
      parts={["trace", "code-block"]}
      description={
        <p>
          Kết quả chạy test: số hỏng, đạt, bỏ qua; test hỏng mở sẵn kèm lỗi.
        </p>
      }
      usage={demoSource("test-results")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Mỗi test có chữ ẩn &quot;Passed&quot;, &quot;Failed&quot;,
            &quot;Skipped&quot; trước tên cho trình đọc màn hình.
          </li>
          <li>Mỗi trạng thái một hình icon khác nhau, không chỉ khác màu.</li>
        </>
      }
      comparison={<ComparisonList current="test-results" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <TestResultsDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={<li>Giống shadcn, thêm chữ ẩn cho từng trạng thái.</li>}
    />
  )
}
