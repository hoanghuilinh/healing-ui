import { ContextDemo } from "@/components/ai-elements/context"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/context")

const COMPOSITION = `Popover
├── PopoverTrigger · Button (vòng Progress, chữ phần trăm)
└── PopoverContent
    ├── PopoverTitle, đã dùng trên tổng
    ├── Meter shape="bar"
    └── DescriptionList`

const COMPARE: readonly ComparisonItem[] = [
  ["hover-card", "chỉ xem trước liên kết, không dùng được trên màn hình chạm."],
  ["meter", "một thanh số đo hiện sẵn, không cần chi tiết."],
]

const ROWS = [
  ["dưới 75%", "vòng và thanh màu brand", ""],
  ["từ 75%", "màu warning và câu khuyên", ""],
  ["từ 95%", "màu error và câu khuyên", ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="context"
      status="Stable"
      parts={["popover", "progress", "meter", "description-list", "button"]}
      description={
        <p>
          Cho biết trợ lý đã dùng bao nhiêu phần cửa sổ ngữ cảnh. Nút hiện phần
          trăm, bấm để xem chi tiết.
        </p>
      }
      usage={demoSource("context")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Phần trăm luôn hiện bằng chữ trên nút; vòng nhỏ chỉ trang trí.
          </li>
          <li>Mở bằng bấm, chạm hoặc phím; Esc đóng và trả focus về nút.</li>
          <li>
            Thanh trong khung chi tiết là số đo (role meter), không phải tiến
            độ: trình đọc nói phần trăm kèm tên mức, ví dụ &quot;78%, Running
            low&quot;.
          </li>
          <li>Màu cảnh báo từ 75% luôn kèm câu khuyên việc nên làm.</li>
        </>
      }
      comparison={<ComparisonList current="context" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ContextDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          shadcn dùng Hover card. Healing dùng Popover vì thông tin này phải xem
          được trên điện thoại và bằng phím.
        </li>
      }
    />
  )
}
