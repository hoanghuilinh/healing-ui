import {
  AttachmentPreviewDemo,
  AttachmentPromptDemo,
  AttachmentStatusDemo,
  AttachmentTypesDemo,
} from "@/components/AttachmentDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { ATTACHMENT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/attachment")

const PROPS = [
  ["name", "tên tệp (cắt bằng dấu ba chấm, rộng tối đa 280; alt của ảnh)", ""],
  ["type", "file (icon 40, tên, dung lượng) · image (ảnh 56 × 56)", "file"],
  ["size", "dung lượng, ví dụ 1,2 MB", ""],
  ["src", "ảnh thu nhỏ (type image); chưa có hoặc trình duyệt không mở được (ảnh HEIC trên Chrome) thì là ô xám có icon", ""],
  ["icon", "icon loại tệp 40 (type file)", "FileTypeIcon theo đuôi tệp"],
  ["status", "uploading (đang tải lên) · complete · error (tải hỏng: viền đỏ, lý do; ảnh hỏng thành thẻ)", "complete"],
  ["progress", "0 đến 100 khi uploading: thanh tiến độ; không truyền thì là vòng quay", ""],
  ["statusText", "chữ trạng thái: việc đang làm khi chưa biết tiến độ, lý do khi hỏng", "Uploading..., Upload failed"],
  ["onRetry", "tệp hỏng có nút thử lại", ""],
  ["retryLabel", "tên nút thử lại", "Retry upload of + tên tệp"],
  ["href, target, download", "địa chỉ tệp đã gửi: bấm cả thẻ hoặc ảnh để mở", ""],
  ["render", "phần tử để mở của bạn, phủ cả thẻ: <DialogTrigger />, <Link href=\"…\" />", ""],
  ["onOpen", "bấm cả thẻ hoặc ảnh thì gọi hàm này, khi bạn tự giữ trạng thái mở", ""],
  ["openLabel", "tên nút mở", "Open + tên tệp; link thì là tên tệp"],
  ["onRemove", "có thì hiện nút gỡ (Figma showRemove), lúc đang tải là nút huỷ; tệp đã gửi thì bỏ", ""],
  ["removeLabel", "tên nút gỡ", "Remove + tên tệp; đang tải: Cancel upload of + tên tệp"],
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
└── Attachment (li; type file, image; status)
    ├── icon loại tệp hoặc ảnh
    ├── tên (phủ cả thẻ khi có href, render, onOpen)
    ├── dung lượng, thanh tiến độ, hoặc lý do lỗi
    └── nút thử lại, nút gỡ (ButtonUtility)`

const COMPARE: readonly ComparisonItem[] = [
  ["attachment", "tệp kèm theo lời nhắc hoặc tin nhắn: thẻ nhỏ nằm cạnh nhau, trong ô soạn hoặc trong bong bóng đã gửi."],
  ["file-upload", "tải tệp là việc chính của form: khu thả tệp, mỗi tệp một dòng rộng có dung lượng đã tải."],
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
          Tệp đính kèm: thẻ có icon loại tệp, tên, dung lượng, hoặc ảnh thu nhỏ. Có trạng thái đang tải lên, tải hỏng, và bấm để
          mở xem trước. Đặt trong Prompt input trước ô nhập, hoặc trong bong bóng chat đã gửi (không có nút gỡ).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Attachments là danh sách có tên (mặc định Attachments), mỗi tệp một mục; tên tệp đọc được, ảnh có alt là tên tệp.</li>
          <li>Có href, render hoặc onOpen thì tên tệp là liên kết hoặc nút phủ cả thẻ, focus vẽ vòng quanh thẻ. Liên kết có tên là tên tệp, nút có tên &quot;Open&quot; kèm tên tệp.</li>
          <li>Đang tải: thanh tiến độ có tên &quot;Uploading&quot; kèm tên tệp. Tải hỏng: đọc ngay tên tệp và lý do (role alert), nên nhiều tệp cùng tải vẫn biết tệp nào hỏng.</li>
          <li>Nút thử lại, huỷ, gỡ có tên kèm tên tệp và tooltip. Bấm thử lại bằng bàn phím thì focus sang nút huỷ; gỡ xong chuyển focus về ô nhập (nơi dùng đặt, xem ví dụ).</li>
          <li>Tải xong không tự đọc lên. Nếu người dùng đang chờ (nút gửi khoá tới khi tải xong), đặt câu báo trong một phần tử role=&quot;status&quot;.</li>
          <li>Nút gỡ ảnh 20 nằm góc ảnh 56: tâm cách nút khác ít nhất 24 nên đạt vùng chạm tối thiểu (2.5.8).</li>
        </>
      }
      comparison={<ComparisonList current="attachment" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="type" title="Type" note="file: viền border-secondary, bo 12, đệm 8, icon 40, tên Text sm Medium, dung lượng Text xs. image: 56 × 56 bo 12, nút gỡ Button utility elevated 4xs ở góc. Hàng dưới: tệp đã gửi, không có onRemove, có href nên bấm để mở.">
            <AttachmentTypesDemo />
          </Section>
          <Section level={3} id="status" title="Đang tải lên, tải hỏng" note="progress: thanh tiến độ; không truyền thì là vòng quay kèm statusText. error: viền đỏ 2, lý do trong statusText, có onRetry thì có nút thử lại. Ảnh hỏng thành thẻ để có chỗ cho lý do. Bấm thử lại để xem tiến độ giả lập.">
            <AttachmentStatusDemo />
          </Section>
          <Section level={3} id="preview" title="Mở xem trước" note="render={<DialogTrigger />}: bấm bất kỳ đâu trên thẻ hoặc ảnh để mở, đóng lại thì focus về đúng tệp đó. Nút gỡ, nút thử lại vẫn bấm riêng được. Bạn tự giữ trạng thái mở thì dùng onOpen.">
            <AttachmentPreviewDemo />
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
          <li>Trạng thái dùng cùng tên với FileUploadItem: status uploading, complete, error. state processing của shadcn là uploading không có progress, kèm statusText.</li>
          <li>Nút thử lại, tiến độ, lời báo lỗi có sẵn; shadcn để bạn tự ghép từ AttachmentAction và chữ trong AttachmentDescription.</li>
          <li>Nhiều tệp thì xuống dòng, không cuộn ngang như AttachmentGroup: tệp nào cũng thấy ngay, không phải vuốt.</li>
        </>
      }
      figmaDiff={
        <>
          <li>status processing của Figma là uploading không có progress: cùng một việc đang chạy, chỉ khác đã biết phần trăm hay chưa. percent là progress; processingText, errorText là statusText.</li>
          <li>Figma chọn loại tệp bằng tay ở File type icon; code lấy theo đuôi trong tên tệp, vẫn thay được qua prop icon.</li>
          <li>href, render, onOpen là phần thêm trong code: tệp mở được bằng chuột và bàn phím.</li>
          <li>showRemove, showRetry là có hay không onRemove, onRetry.</li>
        </>
      }
    />
  )
}
