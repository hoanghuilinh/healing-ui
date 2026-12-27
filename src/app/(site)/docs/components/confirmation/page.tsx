import { ConfirmationDemo } from "@/components/ai-elements/confirmation"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/confirmation")

const COMPOSITION = `group (tên là câu hỏi)
├── icon công cụ
├── câu hỏi và hậu quả
└── Button Deny · Button Approve
→ sau khi trả lời: Trace · TraceLine`

const COMPARE: readonly ComparisonItem[] = [
  ["alert-dialog", "xác nhận phải trả lời ngay, chặn cả trang."],
  ["tool", "lần gọi công cụ không cần hỏi."],
  ["questionnaire", "hỏi nhiều câu, có lựa chọn."],
]

const ROWS = [
  ["Button Deny", 'hierarchy="secondary", đứng trước', ""],
  [
    "Button Approve",
    'hierarchy="primary"; lệnh phá huỷ dữ liệu quan trọng dùng tone nguy hiểm của Button',
    "",
  ],
  ["TraceLine", 'kết quả: "Ran …" hoặc "Denied …"', ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="confirmation"
      status="Stable"
      parts={["button", "trace"]}
      description={
        <p>
          Hỏi ý người dùng trước khi công cụ chạy. Trả lời xong, thẻ hỏi đổi
          thành một dòng Trace.
        </p>
      }
      usage={demoSource("confirmation")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Thẻ là group có tên (câu hỏi) và mô tả (hậu quả): trình đọc màn hình
            nghe đủ trước khi chọn.
          </li>
          <li>
            Câu hỏi nêu đúng lệnh sẽ chạy; nút ghi rõ Deny, Approve, không dùng
            Yes, No.
          </li>
          <li>
            Trả lời xong focus chuyển sang dòng kết quả, không rơi về đầu trang.
          </li>
          <li>
            Thẻ không chặn trang: người dùng vẫn đọc lại hội thoại trước khi
            quyết định.
          </li>
        </>
      }
      comparison={<ComparisonList current="confirmation" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ConfirmationDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          shadcn dùng Item viền; Healing không có Item riêng nên dùng khung viền
          bằng token.
        </li>
      }
    />
  )
}
