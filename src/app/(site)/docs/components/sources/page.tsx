import { SourcesDemo } from "@/components/ai-elements/sources"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/sources")

const COMPOSITION = `Trace
└── TraceCollapsible
    ├── TraceCollapsibleTrigger · TraceLine
    └── TraceCollapsibleContent · Trace
        └── a · TraceLine (tên nguồn, trang)`

const COMPARE: readonly ComparisonItem[] = [
  ["inline-citation", "số trích dẫn ngay trong câu."],
  ["list", "danh sách liên kết thường."],
]

const ROWS = [
  ["a", "bọc ngoài TraceLine; Trace tự thêm vòng focus và màu khi rê", ""],
  [
    "TraceDescription",
    "tên trang, rộng nhất nửa dòng; tên nguồn dài thì cắt",
    "",
  ],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="sources"
      status="Stable"
      parts={["trace"]}
      description={
        <p>
          Các nguồn trợ lý đã dùng để trả lời, thu gọn thành một dòng &quot;Used
          3 sources&quot;.
        </p>
      }
      usage={demoSource("sources")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Mỗi nguồn là liên kết có tên nguồn, tên trang và báo mở tab mới.
          </li>
        </>
      }
      comparison={<ComparisonList current="sources" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <SourcesDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={<li>Giống shadcn.</li>}
    />
  )
}
