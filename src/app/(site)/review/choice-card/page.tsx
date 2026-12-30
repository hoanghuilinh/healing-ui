"use client"

import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

import spec from "../../../../../scripts/review/choice-card.json"
import { cardProps } from "./parts"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma (Radio card): cả hai đọc scripts/review/choice-card.json.
// Mỗi thẻ rộng 768 như Figma, nằm trong RadioGroup riêng để đặt chọn từng thẻ. Chữ như Figma.

export default function ChoiceCardReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <RadioGroup
              key={i}
              aria-label="Radio card"
              size={v.size as "sm" | "md"}
              defaultValue={v.selected === "true" ? "a" : undefined}
              disabled={v.state === "disabled"}
              className="w-192"
            >
              <ChoiceCard control={<RadioGroupItem value="a" />} {...cardProps(v.type, v.size as "sm" | "md")} />
            </RadioGroup>
          ))}
        </div>
      ))}
    </div>
  )
}
