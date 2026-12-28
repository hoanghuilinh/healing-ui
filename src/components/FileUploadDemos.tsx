"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@/registry/healing/ui/field"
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

  const add = (files: File[]) => {
    const first = nextId.current
    nextId.current += files.length
    setItems((list) => [
      ...list,
      ...files.map((f, i) => ({
        id: first + i,
        name: f.name,
        bytes: f.size,
        progress: 0,
        status: (f.size > MAX ? "error" : "uploading") as FileUploadStatus,
      })),
    ])
  }

  return (
    <Field className="max-w-128">
      <FieldLabel>Attachments{type === "fill" ? " (fill)" : ""}</FieldLabel>
      <FileUploadDropzone
        multiple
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

/**
 * Ô chỉ nhận một tệp: chưa có thì hiện vùng thả, có rồi thì hiện dòng tệp với nút thay. Tiến độ giả lập.
 * Tên của ô là FieldLegend vì dòng tệp không phải một ô nhập để nhãn trỏ tới.
 */
export function FileReplaceDemo() {
  const [file, setFile] = React.useState<{ name: string; bytes: number } | null>({ name: "contract-v1.pdf", bytes: 819200 })
  const [progress, setProgress] = React.useState(100)

  React.useEffect(() => {
    if (progress >= 100) return
    const t = window.setTimeout(() => setProgress((now) => Math.min(100, now + 10)), 200)
    return () => window.clearTimeout(t)
  }, [progress])

  const send = (next: File) => {
    setFile({ name: next.name, bytes: next.size })
    setProgress(0)
  }

  return (
    <FieldSet className="max-w-128 gap-sm">
      <FieldLegend variant="label">Signed contract</FieldLegend>
      {file ? (
        <FileUploadList aria-label="Signed contract">
          <FileUploadItem
            name={file.name}
            size={formatFileSize(file.bytes)}
            status={progress < 100 ? "uploading" : "complete"}
            progress={progress}
            accept=".pdf"
            onReplace={send}
            onRemove={() => setFile(null)}
          />
        </FileUploadList>
      ) : (
        <FileUploadDropzone accept=".pdf" hint="One PDF file" onFilesChange={([next]) => next && send(next)} />
      )}
    </FieldSet>
  )
}
