import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { FileReplaceDemo, FileUploadDemo } from "@/components/FileUploadDemos"
import { docMetadata } from "@/lib/page-metadata"
import { FILE_UPLOAD_SHADCN_MAP } from "@/lib/shadcn-map"
import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"
import { FileUploadDropzone, FileUploadItem, FileUploadList } from "@/registry/healing/ui/file-upload"

export const metadata = docMetadata("/docs/components/file-upload")

const PROPS_DROPZONE = [
  ["size", "sm (một hàng cao 64, khung hẹp) · md (cao 124, canh giữa)", "md"],
  ["accept, multiple", "kiểu tệp nhận, chọn nhiều (như input file)", ""],
  ["onFilesChange", "nhận mảng File đã chọn hoặc thả vào", ""],
  ["action, dragText", "chữ hành động (màu brand) và chữ sau", "\"Click to upload\", \"or drag and drop\""],
  ["hint", "gợi ý định dạng, dung lượng", ""],
  ["invalid", "viền lỗi; trong Field lỗi thì tự có", "false"],
  ["icon", "icon trong featured icon", "cloud-upload"],
  ["disabled", "khoá", "false"],
] as const

const PROPS_ITEM = [
  ["name", "tên tệp (cắt một dòng)", ""],
  ["size", "dung lượng, ví dụ \"20 KB / 200 KB\"", ""],
  ["status", "uploading · complete · error", "uploading"],
  ["progress", "0 đến 100 khi uploading", "0"],
  ["type", "bar (thanh tiến độ) · fill (nền dòng tô theo tiến độ, chữ phần trăm)", "bar"],
  ["icon", "icon loại tệp hoặc ảnh thu nhỏ (alt rỗng)", "icon file"],
  ["statusText", "chữ trạng thái, ví dụ nguyên nhân lỗi", "Uploading..., Complete, Upload failed"],
  ["onRemove", "nút X (huỷ khi đang tải) hoặc thùng rác (xoá); tên kèm tên tệp", ""],
  ["onReplace", "nút thay tệp trước nút xoá: bấm mở hộp chọn tệp, chọn xong nhận tệp mới (File)", ""],
  ["accept, replaceLabel", "kiểu tệp nhận khi thay; tên đọc của nút", "\"Replace\" kèm tên tệp"],
  ["onRetry", "dòng lỗi có nút Try again", ""],
  ["retryLabel", "chữ nút thử lại", "\"Try again\""],
] as const

const PROPS_HELPERS = [["formatFileSize(bytes, locale?)", "đổi byte thành chữ gọn: 200 KB, 1.2 MB (vi-VN: 1,2 MB)", "en-US"]] as const

const CODE = `"use client"

import * as React from "react"
import {
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
  formatFileSize,
} from "@/components/ui/file-upload"

export function Reports() {
  const [files, setFiles] = React.useState<File[]>([])

  return (
    <div className="flex flex-col gap-xl">
      <FileUploadDropzone
        multiple
        hint="PDF or PNG, up to 5 MB"
        onFilesChange={setFiles}
      />
      <FileUploadList aria-label="Selected files">
        {files.map((file) => (
          <FileUploadItem
            key={file.name}
            name={file.name}
            size={formatFileSize(file.size)}
            status="uploading"
            progress={40}
            onRemove={() =>
              setFiles((now) => now.filter((other) => other !== file))
            }
          />
        ))}
      </FileUploadList>
    </div>
  )
}`

const COMPOSITION = `FileUploadDropzone (nút mở hộp chọn tệp, nhận kéo thả; size, hint, invalid)
FileUploadList (ul)
└── FileUploadItem (li: tên, dung lượng, trạng thái, tiến độ, nút thay tệp, nút huỷ hoặc xoá, nút Try again)`

const COMPARE: readonly ComparisonItem[] = [
  ["file-upload", "đính kèm tài liệu, ảnh, media; một hoặc nhiều tệp, có tiến độ."],
  ["button", "chỉ cần nút chọn tệp gọn trong form."],
  ["image-upload", "ảnh đại diện, logo: một ảnh, có xem trước."],
  ["attachment", "tệp đã đính kèm vào tin nhắn, phiếu: thẻ nhỏ, bấm để mở."],
]

export default function FileUploadPage() {
  return (
    <ComponentDoc
      slug="file-upload"
      status="Stable"
      figmaNodeId="1175-101149"
      description={
        <p>
          Tải tệp lên: vùng bấm để chọn hoặc kéo thả tệp, và hàng đợi tệp có tiến độ, trạng thái, nút huỷ, xoá, thử lại.
          Component chỉ lo giao diện và cách chọn tệp; việc gửi tệp lên máy chủ do ứng dụng làm rồi truyền progress, status.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Vùng thả là button mở hộp chọn tệp; kéo thả chỉ là cách phụ nên ai dùng phím cũng tải được.</li>
          <li>Trong Field, tên nút là nhãn rồi tới chữ hành động và gợi ý; gợi ý, lỗi của Field được đọc kèm. Bấm nhãn mở hộp chọn tệp như input file. Button không nhận aria-invalid, nên lỗi phải có chữ (FieldError).</li>
          <li>Tiến độ là progressbar có tên kèm tên tệp. Lỗi đọc ngay (role alert) và có chữ, không chỉ màu.</li>
          <li>Nút trên dòng tệp có tên kèm tên tệp: &quot;Cancel upload of report.pdf&quot;, &quot;Replace report.pdf&quot;, &quot;Remove report.pdf&quot;.</li>
        </>
      }
      comparison={<ComparisonList current="file-upload" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="queue" title="Nhiều tệp, có tiến độ" note="Chọn hoặc thả tệp để thử: tiến độ giả lập, tệp quá 5 MB báo lỗi, dòng lỗi có nút Try again. Dòng mẫu đứng ở 40% để xem trạng thái đang tải.">
            <FileUploadDemo />
          </Section>

          <Section level={3} id="fill" title="Nền tô theo tiến độ" note="type fill: nền dòng tô bg-secondary theo phần trăm, chữ phần trăm thay thanh.">
            <FileUploadDemo type="fill" />
          </Section>

          <Section level={3} id="replace" title="Chỉ một tệp" note="Chưa có tệp thì hiện vùng thả, có rồi thì hiện dòng tệp. onReplace thêm nút thay tệp (Figma showReplace): chọn tệp mới ngay, không phải xoá tệp cũ trước.">
            <FileReplaceDemo />
          </Section>

          <Section level={3} id="size" title="Size" note="sm: một hàng cao 64 cho khung hẹp (chat, bảng, sidebar); md: cao 124, canh giữa.">
            <div className="flex max-w-128 flex-col gap-xl">
              <FileUploadDropzone size="sm" hint="PNG or JPG, up to 2 MB" />
              <FileUploadDropzone hint="PNG or JPG, up to 2 MB" />
            </div>
          </Section>

          <Section level={3} id="states" title="Lỗi và khoá" note="invalid: viền border-error; disabled: nền bg-secondary, chữ mờ.">
            <div className="flex max-w-128 flex-col gap-xl">
              <FileUploadDropzone size="sm" invalid hint="At least one file is required" />
              <FileUploadDropzone size="sm" disabled hint="10 of 10 files added" />
            </div>
          </Section>

          <Section level={3} id="status" title="Trạng thái dòng tệp" note="Đang tải (thanh tiến độ), đã xong, lỗi (viền đỏ 2).">
            <FileUploadList aria-label="File statuses" className="max-w-128">
              <FileUploadItem name="project-plan.pdf" size="80 KB / 200 KB" status="uploading" progress={40} />
              <FileUploadItem name="project-plan.pdf" size="200 KB" status="complete" />
              <FileUploadItem name="project-plan.pdf" size="200 KB" status="error" statusText="Connection lost" />
            </FileUploadList>
          </Section>

          <Section level={3} id="file-type" title="Icon loại tệp" note="Figma iconType file-type: FileTypeIcon trong prop icon, nhãn và màu theo đuôi tệp.">
            <FileUploadList aria-label="Files by type" className="max-w-128">
              {(
                [
                  ["quarterly-report.pdf", "1.2 MB"],
                  ["budget-2026.xlsx", "340 KB"],
                  ["team-photo.jpg", "4.8 MB"],
                ] as const
              ).map(([name, size]) => (
                <FileUploadItem
                  key={name}
                  name={name}
                  size={size}
                  status="complete"
                  icon={<FileTypeIcon format={name} />}
                />
              ))}
            </FileUploadList>
          </Section>
        </>
      }
      api={[
        { name: "FileUploadDropzone", rows: PROPS_DROPZONE },
        { name: "FileUploadItem", rows: PROPS_ITEM },
        { name: "Hàm", rows: PROPS_HELPERS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có File upload; gần nhất là Attachment với state uploading, error (không có vùng thả tệp). Healing dựng theo Figma, không thêm thư viện (react-dropzone).</li>
        </>
      }
      shadcnMap={FILE_UPLOAD_SHADCN_MAP}
      figmaDiff={
        <>
          <li>File upload (khung có nhãn, gợi ý) là Field + FileUploadDropzone + FileUploadList; showLabel, showHint là FieldLabel, FieldDescription.</li>
          <li>status in-progress là uploading; iconType file-type là FileTypeIcon trong prop icon, thumbnail là ảnh (alt rỗng) trong prop icon.</li>
          <li>breakpoint desktop, mobile: vùng thả rộng theo khung chứa.</li>
          <li>Image upload (ảnh đại diện, ảnh bìa) là component riêng ImageUpload.</li>
        </>
      }
    />
  )
}
