"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import {
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
  formatFileSize,
  type FileUploadStatus,
} from "@/registry/healing/ui/file-upload"

type Upload = {
  id: number
  name: string
  bytes: number
  progress: number
  status: FileUploadStatus
  /** Dòng mẫu đứng yên để lúc nào mở trang cũng xem được trạng thái đang tải. */
  sample?: boolean
}

const MAX = 5 * 1024 * 1024

const isRunning = (i: Upload) => i.status === "uploading" && !i.sample

/** Tải nhiều tệp: chọn hoặc thả tệp, tiến độ giả lập, tệp quá 5 MB báo lỗi, thử lại, xoá. */
export function FileUploadDemo({ type = "bar" }: { type?: "bar" | "fill" }) {
  const [items, setItems] = React.useState<Upload[]>([
    { id: 1, name: "q4-report.pdf", bytes: 204800, progress: 100, status: "complete" },
    { id: 2, name: "campaign-cover.png", bytes: 1572864, progress: 40, status: "uploading", sample: true },
    { id: 3, name: "contract.docx", bytes: 819200, progress: 0, status: "error" },
  ])
  const nextId = React.useRef(10)

  React.useEffect(() => {
    if (!items.some(isRunning)) return
    const t = window.setInterval(() => {
      setItems((list) =>
        list.map((i) => {
          if (!isRunning(i)) return i
          const progress = Math.min(100, i.progress + 7)
          return { ...i, progress, status: progress >= 100 ? "complete" : "uploading" }
        })
      )
    }, 400)
    return () => window.clearInterval(t)
  }, [items])

  const add = (files: File[]) =>
    setItems((list) => [
      ...list,
      ...files.map((f) => ({
        id: nextId.current++,
        name: f.name,
        bytes: f.size,
        progress: 0,
        status: (f.size > MAX ? "error" : "uploading") as FileUploadStatus,
      })),
    ])

  const id = React.useId()
  return (
    <Field className="max-w-128">
      <FieldLabel id={`${id}-label`}>Attachments{type === "fill" ? " (fill)" : ""}</FieldLabel>
      <FileUploadDropzone
        multiple
        aria-labelledby={`${id}-label ${id}-drop`}
        id={`${id}-drop`}
        hint="PDF, PNG or MP4, up to 5 MB each"
        onFilesChange={add}
      />
      <FieldDescription>Files over 5 MB are rejected.</FieldDescription>
      <FileUploadList aria-label="Selected files" className="mt-md">
        {items.map((i) => (
          <FileUploadItem
            key={i.id}
            type={type}
            name={i.name}
            size={i.status === "uploading" ? `${formatFileSize((i.bytes * i.progress) / 100)} / ${formatFileSize(i.bytes)}` : formatFileSize(i.bytes)}
            status={i.status}
            statusText={i.status === "error" ? (i.bytes > MAX ? "File is over 5 MB" : undefined) : undefined}
            progress={i.progress}
            onRemove={() => setItems((list) => list.filter((x) => x.id !== i.id))}
            onRetry={
              i.bytes > MAX
                ? undefined
                : () => setItems((list) => list.map((x) => (x.id === i.id ? { ...x, status: "uploading", progress: 0 } : x)))
            }
          />
        ))}
      </FileUploadList>
    </Field>
  )
}
