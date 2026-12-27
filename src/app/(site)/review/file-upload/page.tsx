"use client"

import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"

import spec from "../../../../../scripts/review/file-upload.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/file-upload.json. Vùng thả rộng 512, chữ như Figma.
export default function FileUploadReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <FileUploadDropzone
              key={i}
              className="w-128"
              size={v.size as "sm" | "md"}
              invalid={v.invalid === "true"}
              action="Link"
              dragText="or drag and drop"
              hint="Hint text"
            />
          ))}
        </div>
      ))}
    </div>
  )
}
