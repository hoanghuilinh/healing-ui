"use client"

import * as React from "react"

import { Attachment, Attachments, type AttachmentProps } from "@/registry/healing/ui/attachment"
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/registry/healing/ui/dialog"
import {
  PromptInput,
  PromptInputAttachButton,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/registry/healing/ui/prompt-input"

const FILES = [
  { id: "a", type: "file" as const, name: "Bao-cao-quy-4-2026.pdf", size: "1,2 MB" },
  { id: "b", type: "file" as const, name: "Ngân sách marketing năm 2027 bản cuối cùng.xlsx", size: "86 KB" },
  { id: "c", type: "image" as const, name: "Ảnh chụp màn hình trang chủ", src: "/examples/sample-video-poster.jpg" },
]

/** Tệp đính kèm trong Prompt input: bấm X để gỡ (focus chuyển sang ô nhập). */
export function AttachmentPromptDemo() {
  const [files, setFiles] = React.useState(FILES)
  const ref = React.useRef<HTMLDivElement>(null)
  return (
    <div ref={ref} className="w-full max-w-(--width-xl)">
      <PromptInput aria-label="Lời nhắc có tệp đính kèm">
        {files.length ? (
          <Attachments>
            {files.map((f) => (
              <Attachment
                key={f.id}
                type={f.type}
                name={f.name}
                size={"size" in f ? f.size : undefined}
                src={"src" in f ? f.src : undefined}
                onRemove={() => {
                  setFiles((list) => list.filter((x) => x.id !== f.id))
                  ref.current?.querySelector("textarea")?.focus()
                }}
              />
            ))}
          </Attachments>
        ) : null}
        <PromptInputTextarea />
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputAttachButton onClick={() => setFiles(FILES)} />
          </PromptInputTools>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
  )
}

/** Hai type, có nút gỡ (Figma showRemove mặc định bật) và tệp đã gửi: không nút gỡ, bấm để mở. */
export function AttachmentTypesDemo() {
  const [removed, setRemoved] = React.useState<string[]>([])
  const remove = (id: string) => () => setRemoved((r) => [...r, id])
  return (
    <div className="flex flex-col gap-xl">
      <Attachments aria-label="Tệp mẫu">
        {removed.includes("pdf") ? null : <Attachment name="Bao-cao-quy-4-2026.pdf" size="1,2 MB" onRemove={remove("pdf")} />}
        {removed.includes("img") ? null : (
          <Attachment type="image" name="Ảnh chụp màn hình" src="/examples/sample-video-poster.jpg" onRemove={remove("img")} />
        )}
      </Attachments>
      <Attachments aria-label="Tệp đã gửi">
        <Attachment name="Hop-dong.docx" size="240 KB" href="#Hop-dong.docx" />
        <Attachment
          type="image"
          name="Ảnh sản phẩm"
          src="/examples/sample-video-poster.jpg"
          href="/examples/sample-video-poster.jpg"
          target="_blank"
        />
      </Attachments>
    </div>
  )
}

const PHOTO = "/examples/sample-video-poster.jpg"

type Upload = Pick<AttachmentProps, "type" | "name" | "size" | "src" | "status" | "progress" | "statusText"> & {
  /** Tải lại được: mất kết nối thì được, tệp quá lớn thì không. */
  retry?: boolean
}

const UPLOADS: Upload[] = [
  { name: "Bao-cao-quy-4-2026.pdf", size: "1,2 MB", status: "uploading", progress: 64 },
  { name: "Phu-luc.docx", size: "86 KB", status: "uploading", statusText: "Đang quét virus" },
  { name: "Ngan-sach-2027.xlsx", size: "340 KB", status: "error", statusText: "Mất kết nối", retry: true },
  { name: "Buoi-hop.mp4", size: "48 MB", status: "error", statusText: "Tệp lớn hơn 10 MB" },
  { type: "image", name: "Ảnh 1", src: PHOTO, status: "uploading", progress: 64 },
  { type: "image", name: "Ảnh 2", src: PHOTO, status: "uploading" },
  { type: "image", name: "Ảnh 3", src: PHOTO, status: "error", statusText: "Mất kết nối", retry: true },
]

/** Chỉ tệp vừa bấm thử lại mới chạy; các mẫu đang tải đứng yên để lúc nào mở trang cũng xem được. */
const isRunning = (file: Upload) => !!file.retry && file.status === "uploading"

function step({ progress = 0, ...file }: Upload): Upload {
  return progress < 100 ? { ...file, progress: progress + 10 } : { ...file, status: "complete" }
}

/** Đang tải (biết và chưa biết bao nhiêu), tải hỏng có lý do. Bấm thử lại: tiến độ giả lập tới khi xong. */
export function AttachmentStatusDemo() {
  const [files, setFiles] = React.useState(UPLOADS)

  React.useEffect(() => {
    if (!files.some(isRunning)) return
    const timer = window.setInterval(
      () => setFiles((list) => list.map((file) => (isRunning(file) ? step(file) : file))),
      200
    )
    return () => window.clearInterval(timer)
  }, [files])

  const retryUpload = (name: string) =>
    setFiles((list) =>
      list.map((file) => (file.name === name ? { ...file, status: "uploading", progress: 0 } : file))
    )

  return (
    <Attachments aria-label="Tệp đang tải lên">
      {files.map(({ retry, ...file }) => (
        <Attachment
          key={file.name}
          {...file}
          onRetry={retry ? () => retryUpload(file.name) : undefined}
          onRemove={() => setFiles((list) => list.filter((other) => other.name !== file.name))}
        />
      ))}
    </Attachments>
  )
}

/** Một tệp và bản xem trước của nó: DialogTrigger phủ cả thẻ. */
function Preview({ children, ...file }: AttachmentProps & { children: React.ReactNode }) {
  return (
    <Dialog>
      <Attachment {...file} render={<DialogTrigger />} />
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>{file.name}</DialogTitle>
        </DialogHeader>
        <DialogBody>{children}</DialogBody>
      </DialogContent>
    </Dialog>
  )
}

/** Bấm vào thẻ hoặc ảnh để xem trước trong Dialog. */
export function AttachmentPreviewDemo() {
  return (
    <Attachments aria-label="Tệp xem trước được">
      <Preview name="Ghi-chu-hop.txt" size="2 KB">
        <p className="text-sm text-tertiary">
          Chốt lịch ra mắt vào thứ hai tuần sau. Nhóm nội dung gửi bản cuối trước 17 giờ thứ sáu.
        </p>
      </Preview>
      <Preview type="image" name="Ảnh sản phẩm" src={PHOTO}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ảnh mẫu, giống ảnh người dùng tải lên */}
        <img src={PHOTO} alt="Khinh khí cầu bay qua một thung lũng lúc hoàng hôn" className="w-full rounded-md" />
      </Preview>
    </Attachments>
  )
}
