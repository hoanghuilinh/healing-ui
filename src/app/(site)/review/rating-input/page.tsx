"use client"

import { RatingInput } from "@/registry/healing/ui/rating"

import spec from "../../../../../scripts/review/rating-input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/rating-input.json.
type Size = "sm" | "md" | "lg"

export default function RatingInputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <RatingInput
              key={i}
              aria-label="Chấm điểm"
              defaultValue={Number(v.value)}
              size={v.size as Size}
              disabled={v.state === "disabled"}
              invalid={v.state === "invalid"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
