"use client"

import { SliderField } from "@/registry/healing/ui/slider-field"

import spec from "../../../../../scripts/review/slider-field.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/slider-field.json.
// Figma: rộng 320, giá trị 60%. dragging, typing là trạng thái thật, xem mục Hiệu ứng.
export default function SliderFieldReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <SliderField
              key={i}
              className="w-80"
              label="Label"
              defaultValue={60}
              format={{ style: "unit", unit: "percent" }}
              size={v.size as "xs" | "sm" | "md" | "lg"}
              tone={v.tone as "neutral" | "brand"}
              disabled={v.state === "disabled"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
