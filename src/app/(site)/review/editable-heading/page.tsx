"use client"

import { EditableHeading } from "@/registry/healing/ui/editable-heading"

import spec from "../../../../../scripts/review/editable-heading.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/editable-heading.json. Rộng 400 như Figma.
export default function EditableHeadingReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <div key={v.size} className="w-100">
              <EditableHeading
                size={v.size as "h1" | "h2" | "h3"}
                aria-label={`${r.id} ${v.size}`}
                defaultValue={v.state === "placeholder" ? "" : "Title"}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
