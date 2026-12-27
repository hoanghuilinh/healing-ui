"use client"

import { FileUploadItem, FileUploadList } from "@/registry/healing/ui/file-upload"

import spec from "../../../../../scripts/review/file-upload-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/file-upload-item.json. Dòng rộng 512, chữ như Figma.
const TEXT = {
  "in-progress": { size: "160 KB of 200 KB", text: "Uploading..." },
  complete: { size: "200 KB of 200 KB", text: "Complete" },
  error: { size: "0 KB of 200 KB", text: "Failed" },
} as const
const STATUS = { "in-progress": "uploading", complete: "complete", error: "error" } as const
const noop = () => {}

export default function FileUploadItemReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const s = v.status as keyof typeof TEXT
            const fill = v.type === "progress-fill"
            return (
              <FileUploadList key={i} className="w-128">
                <FileUploadItem
                  name="File name.pdf"
                  size={fill ? "200 KB" : TEXT[s].size}
                  status={STATUS[s]}
                  statusText={TEXT[s].text}
                  progress={fill ? 70 : 80}
                  type={fill ? "fill" : "bar"}
                  onRemove={noop}
                  onRetry={noop}
                  retryLabel="Try again"
                />
              </FileUploadList>
            )
          })}
        </div>
      ))}
    </div>
  )
}
