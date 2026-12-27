import { InlineCitationDemo } from "@/components/ai-elements/inline-citation"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/inline-citation")

const COMPOSITION = `HoverCard
├── HoverCardTrigger (thẻ a, số thứ tự)
└── HoverCardContent (tên nguồn, trang, câu trích)`

const COMPARE: readonly ComparisonItem[] = [
  ["sources", "danh sách mọi nguồn ở cuối câu trả lời."],
  ["hover-card", "xem trước một liên kết bất kỳ."],
]

const ROWS = [
  ["href", "địa chỉ nguồn, mở tab mới", ""],
  ["aria-label", "số, tên nguồn và báo mở tab mới", ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="inline-citation"
      status="Stable"
      parts={["hover-card"]}
      description={
        <p>
          Số trích dẫn trong câu trả lời: liên kết thật tới nguồn, rê chuột hoặc
          focus thì xem trước.
        </p>
      }
      usage={demoSource("inline-citation")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Tên đọc đủ nghĩa: &quot;Source 1: HTTP caching (opens in a new
            tab)&quot;, không chỉ là số 1.
          </li>
          <li>Vùng bấm nới thêm quanh số để đạt 24 × 24.</li>
          <li>
            Thẻ xem trước chỉ bổ sung: chạm trên điện thoại mở thẳng nguồn,
            không mất thông tin.
          </li>
        </>
      }
      comparison={<ComparisonList current="inline-citation" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <InlineCitationDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          AI SDK Elements có thêm carousel khi một số trỏ nhiều nguồn; ở đây mỗi
          nguồn một số để không phải lật thẻ.
        </li>
      }
    />
  )
}
