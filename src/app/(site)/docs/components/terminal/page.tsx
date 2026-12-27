import { TerminalDemo, TerminalError } from "@/components/ai-elements/terminal"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/terminal")

const COMPOSITION = `Trace
└── TraceCollapsible
    ├── TraceCollapsibleTrigger · TraceLine ("Ran …")
    └── TraceCollapsibleContent · CodeBlock size="sm" wrap maxHeight`

const COMPARE: readonly ComparisonItem[] = [
  ["code-block", "đoạn mã để đọc và chép."],
  ["tool", "công cụ bất kỳ, có tham số và kết quả."],
]

const ROWS = [
  ['size="sm"', "khung gọn của Code block: chữ 12, đệm 12", ""],
  ["wrap", "xuống dòng thay vì cuộn ngang", ""],
  ["maxHeight", "cao tối đa, px; dài hơn thì cuộn", ""],
  ['tone="error"', "chữ màu lỗi", ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="terminal"
      status="Stable"
      parts={["trace", "code-block"]}
      description={<p>Lệnh trợ lý đã chạy và kết quả in ra.</p>}
      usage={demoSource("terminal")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Khung kết quả nhận focus để cuộn bằng phím, có tên &quot;terminal
            code&quot;.
          </li>
          <li>
            Lệnh hỏng ghi rõ &quot;Failed to run&quot; và mã thoát, không chỉ
            chữ đỏ.
          </li>
        </>
      }
      comparison={<ComparisonList current="terminal" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <TerminalDemo />
            </div>
          </Section>
          <Section level={3} id="error" title="Lệnh hỏng">
            <div className="w-full max-w-(--width-xl)">
              <TerminalError />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          Terminal của AI SDK Elements tô màu mã ANSI; Healing hiện chữ thường,
          bỏ mã ANSI trước khi truyền vào.
        </li>
      }
    />
  )
}
