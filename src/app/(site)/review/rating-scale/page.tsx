"use client"

import { RatingScale } from "@/registry/healing/ui/rating"

import spec from "../../../../../scripts/review/rating-scale.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/rating-scale.json. Chữ hai đầu như Figma.
type Size = "xs" | "sm" | "md"

export default function RatingScaleReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <RatingScale
              key={i}
              aria-label="Mức độ"
              options={v.type === "emoji" ? "faces" : { from: 0, to: 10 }}
              size={v.size as Size}
              labelStart="Not likely"
              labelEnd="Very likely"
            />
          ))}
        </div>
      ))}
    </div>
  )
}
