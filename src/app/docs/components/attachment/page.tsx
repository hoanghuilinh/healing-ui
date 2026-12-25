import type { Metadata } from "next"

import { AttachmentPromptDemo, AttachmentTypesDemo } from "@/components/AttachmentDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { ATTACHMENT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Attachment" }

const PROPS = [
  ["name", "tên tệp (cắt bằng dấu ba chấm, rộng tối đa 280; alt của ảnh)", ""],
  ["type", "file (icon 40, tên, dung lượng) · image (ảnh 56 × 56)", "file"],
  ["size", "dung lượng, ví dụ 1,2 MB", ""],
  ["src", "ảnh thu nhỏ (type image)", ""],
  ["icon", "icon loại tệp 40 (type file)", "FileTypeIcon theo đuôi tệp"],
  ["href, target, download", "địa chỉ tệp đã gửi: bấm cả thẻ hoặc ảnh để mở", ""],
  ["onRemove", "có thì hiện nút gỡ (Figma showRemove); tệp đã gửi thì bỏ", ""],
  ["removeLabel", "tên nút gỡ", "Remove + tên tệp"],
] as const
const PROPS_LIST = [["aria-label", "tên danh sách", "Attachments"]] as const

const CODE = `"use client"

import * as React from "react"
import { Attachment, Attachments } from "@/components/ui/attachment"

export function SelectedFiles() {
  const [files, setFiles] = React.useState(["Bao-cao.pdf", "Hop-dong.pdf"])

  return (
    <Attachments>
      {files.map((name) => (
        <Attachment
          key={name}
          name={name}
          size="1,2 MB"
          onRemove={() =>
            setFiles((now) => now.filter((file) => file !== name))
          }
        />
      ))}
      <Attachment type="image" name="Ảnh chụp màn hình" src="/anh-chup.png" />
    </Attachments>
  )
}`

const COMPOSITION = `Attachments (ul, aria-label)
└── Attachment (li; type file, image)
    ├── icon loại tệp hoặc ảnh
    ├── tên (liên kết khi có href), dung lượng
    └── nút gỡ (ButtonUtility)`

const COMPARE: readonly ComparisonItem[] = [
  ["attachment", "tệp đã chọn, trước khi gửi lời nhắc hoặc trong tin đã gửi; không có tiến độ."],
  ["file-upload", "khu thả tệp và danh sách đang tải lên có tiến độ, lỗi, thử lại."],
  ["message", "tin nhắn dạng dòng có tên tệp, giờ gửi (Message type file)."],
]

export default function AttachmentPage() {
  return (
    <ComponentDoc
      slug="attachment"
      status="Stable"
      figmaNodeId="18365-906"
      description={
        <p>
          Tệp đã đính kèm: thẻ có icon loại tệp, tên, dung lượng, hoặc ảnh thu nhỏ; nút gỡ khi chưa gửi. Đặt trong Prompt input
          trước ô nhập, hoặc trong bong bóng chat đã gửi (không có nút gỡ).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Attachments là danh sách có tên (mặc định Attachments), mỗi tệp một mục; tên tệp đọc được, ảnh có alt là tên tệp.</li>
          <li>Có href thì tên tệp là liên kết phủ cả thẻ (ảnh: liên kết có tên là tên tệp), focus vẽ vòng quanh thẻ.</li>
          <li>Nút gỡ có tên &quot;Remove&quot; kèm tên tệp và tooltip; gỡ xong chuyển focus về ô nhập (nơi dùng đặt, xem ví dụ) để không mất vị trí.</li>
          <li>Nút gỡ ảnh 20 nằm góc ảnh 56: tâm cách nút khác ít nhất 24 nên đạt vùng chạm tối thiểu (2.5.8).</li>
        </>
      }
      comparison={<ComparisonList current="attachment" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="type" title="Type" note="file: viền border-secondary, bo 12, đệm 8, icon 40, tên Text sm Medium, dung lượng Text xs. image: 56 × 56 bo 12, nút gỡ Button utility elevated 4xs ở góc. Hàng dưới: tệp đã gửi, không có onRemove, có href nên bấm để mở.">
            <AttachmentTypesDemo />
          </Section>
          <Section level={3} id="prompt" title="Trong Prompt input" note="Attachments đặt trước ô nhập; bấm X để gỡ, nút kẹp giấy thêm lại tệp mẫu.">
            <AttachmentPromptDemo />
          </Section>
        </>
      }
      api={[
        { name: "Attachment", rows: PROPS },
        { name: "Attachments", rows: PROPS_LIST },
      ]}
      shadcnMap={ATTACHMENT_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn ghép Attachment từ 8 phần con; Healing nhận tên, dung lượng, ảnh qua prop, vì Figma chỉ có hai kiểu thẻ (tệp, ảnh).</li>
          <li>Tệp đang tải lên hoặc tải lỗi: shadcn đặt state trên Attachment, Healing dùng FileUploadItem (tiến độ, huỷ, thử lại).</li>
          <li>Nhiều tệp thì xuống dòng, không cuộn ngang như AttachmentGroup: tệp nào cũng thấy ngay, không phải vuốt.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma Prompt attachment và File upload item trùng vai trò; code giữ FileUploadItem (đã Stable, có tiến độ) và thêm Attachment cho tệp đã chọn, không tiến độ.</li>
          <li>Figma chọn loại tệp bằng tay ở File type icon; code lấy theo đuôi trong tên tệp, vẫn thay được qua prop icon.</li>
          <li>href là phần thêm trong code: tệp đã gửi mở được bằng chuột và bàn phím.</li>
          <li>showRemove là có hay không onRemove.</li>
        </>
      }
    />
  )
}
