"use client"

import { SnackbarView } from "@/registry/healing/ui/toast"

import spec from "../../../../../scripts/review/snackbar.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/snackbar.json.
export default function SnackbarReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <SnackbarView
              key={i}
              className="w-[361px]"
              message="Message"
              action={v.showAction ? { label: "Action" } : undefined}
              onClose={v.showClose ? () => {} : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
