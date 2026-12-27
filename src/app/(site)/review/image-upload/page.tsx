"use client"

import { ImageUpload } from "@/registry/healing/ui/image-upload"

import spec from "../../../../../scripts/review/image-upload.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/image-upload.json. Rộng 584 như Figma.
export default function ImageUploadReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <ImageUpload
              key={v.status}
              className="w-146"
              alignment={v.alignment as "vertical" | "horizontal"}
              title="Title"
              description="Description text goes here. It can wrap onto more lines when it needs more room."
              uploading={v.status === "uploading"}
              src={v.status === "uploaded" ? "/examples/avatar-2.svg" : undefined}
              onRemove={v.status === "uploaded" ? () => {} : undefined}
              error={v.status === "error" ? "Error message" : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
