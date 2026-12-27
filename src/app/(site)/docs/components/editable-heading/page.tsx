import { TaskTitleDemo } from "@/components/EditableHeadingDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { EDITABLE_HEADING_SHADCN_MAP } from "@/lib/shadcn-map"
import { EditableHeading } from "@/registry/healing/ui/editable-heading"

export const metadata = docMetadata("/docs/components/editable-heading")

const PROPS = [
  ["size", "h1 (Display sm, tiêu đề trang) · h2 (Display xs, panel, drawer) · h3 (Text xl, khối, thẻ)", "h1"],
  ["value, defaultValue", "giá trị đã lưu (điều khiển hoặc không)", ""],
  ["onValueChange", "gọi khi lưu (Enter hoặc rời ô) với giá trị đã cắt khoảng trắng; không gọi khi rỗng hay không đổi", ""],
  ["onCancel", "gọi khi Esc huỷ hoặc rời ô lúc trống (giữ giá trị cũ)", ""],
  ["level", "1 đến 6: bọc trong thẻ h1 đến h6 để giữ cấu trúc tiêu đề trang; bỏ trống thì không bọc", ""],
  ["placeholder", "chữ gợi ý khi trống", "Untitled"],
  ["aria-label", "bắt buộc khi không có nhãn: tên ô cho trình đọc (ví dụ Tên task)", ""],
  ["disabled, readOnly, name", "như textarea", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { EditableHeading } from "@/components/ui/editable-heading"

export function TaskTitle() {
  const [title, setTitle] = React.useState("Sửa luồng thanh toán")

  return (
    <EditableHeading
      level={1}
      aria-label="Tên task"
      value={title}
      onValueChange={setTitle}
    />
  )
}`

const COMPOSITION = `EditableHeading (textarea tự giãn, một tiêu đề, tự xuống dòng)
└── bọc h1 đến h6 khi đặt level`

const COMPARE: readonly ComparisonItem[] = [
  ["editable-heading", "tên bản ghi người dùng tự đặt, sửa ngay trên trang, trông như chữ thường."],
  ["input", "trường trong form có nhãn và viền luôn hiện."],
  ["textarea", "nội dung nhiều đoạn, Enter xuống dòng."],
  ["table-cell-editor", "sửa chữ ngay trong ô của bảng, đi giữa các ô bằng mũi tên."],
]

export default function EditableHeadingPage() {
  return (
    <ComponentDoc
      slug="editable-heading"
      status="Stable"
      figmaNodeId="18559-306234"
      description={
        <p>
          Tiêu đề sửa tại chỗ cho trang chi tiết (task, tài liệu, board, file): trông như chữ thường, rê chuột thì có nền báo bấm
          được, bấm vào thành ô nhập một tiêu đề, tự xuống dòng khi dài.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Là textarea thật (không contenteditable trơn), có aria-label; đặt level để trình đọc vẫn thấy tiêu đề trong cấu trúc trang.</li>
          <li>Enter lưu, Esc huỷ và trả giá trị cũ; xuống dòng bị bỏ (tiêu đề một đoạn, dán nhiều dòng thì nối bằng dấu cách).</li>
          <li>Trống khi rời ô thì giữ giá trị cũ, không lưu tiêu đề rỗng.</li>
          <li>Vòng focus luôn hiện khi đang sửa (cả khi bấm chuột), vì ô không có viền lúc thường.</li>
        </>
      }
      comparison={<ComparisonList current="editable-heading" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="task" title="Tên task" note="Sửa rồi Enter để lưu, Esc để huỷ; xoá trống rồi bấm ra ngoài thì giữ tên cũ.">
            <TaskTitleDemo />
          </Section>

          <Section level={3} id="sizes" title="Size" note="h1 Display sm (cao 46), h2 Display xs (cao 40), h3 Text xl (cao 38). Đệm 4 dọc, 8 ngang, bo radius-md.">
            <div className="flex w-full max-w-100 flex-col gap-xl">
              {(["h1", "h2", "h3"] as const).map((size) => (
                <EditableHeading key={size} size={size} aria-label={`Ví dụ size ${size}`} defaultValue="Title" />
              ))}
            </div>
          </Section>

          <Section level={3} id="placeholder" title="Trống" note="Chữ gợi ý màu text-placeholder, mặc định Untitled.">
            <div className="w-full max-w-100">
              <EditableHeading size="h3" aria-label="Tên tài liệu mới" />
            </div>
          </Section>
        </>
      }
      api={[{ name: "EditableHeading", rows: PROPS }]}
      shadcnMap={EDITABLE_HEADING_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Tên theo Figma; là component chứ không phải block vì có API riêng (lưu, huỷ, level).</li>
        </>
      }
      figmaDiff={
        <>
          <li>state hover, focused là trạng thái thật của trình duyệt; placeholder, filled theo giá trị.</li>
          <li>Thêm level để giữ cấu trúc tiêu đề trang, onCancel để báo huỷ.</li>
        </>
      }
    />
  )
}
