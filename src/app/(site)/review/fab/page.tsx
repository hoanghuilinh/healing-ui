"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { Fab } from "@/registry/healing/ui/fab"

import spec from "../../../../../scripts/review/fab.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/fab.json.
export default function FabReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Fab
              key={i}
              size={v.size as "sm" | "md" | "lg"}
              kind={v.kind as "brand" | "secondary"}
              icon={<PlusIcon />}
              aria-label={v.extended === "true" ? undefined : "Thêm"}
              disabled={v.state === "disabled"}
            >
              {v.extended === "true" ? "Label" : undefined}
            </Fab>
          ))}
        </div>
      ))}
    </div>
  )
}
