"use client"

import { Rating } from "@/registry/healing/ui/rating"

import spec from "../../../../../scripts/review/rating.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/rating.json. Điểm 4,5 như Figma.
type Size = "sm" | "md" | "lg"

export default function RatingReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Rating
              key={i}
              value={4.5}
              size={v.size as Size}
              type={v.type as "stars" | "compact"}
              tone={v.tone as "default" | "neutral"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
