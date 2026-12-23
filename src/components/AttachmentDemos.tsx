"use client"

import * as React from "react"

import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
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
