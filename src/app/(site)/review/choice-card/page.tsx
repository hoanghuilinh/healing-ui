"use client"

import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

import spec from "../../../../../scripts/review/choice-card.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma (Radio card): cả hai đọc scripts/review/choice-card.json.
// Mỗi thẻ rộng 768 như Figma, nằm trong RadioGroup riêng để đặt chọn từng thẻ. Chữ như Figma.
const DESC = "Description text goes here. It can wrap onto more lines when it needs more room."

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
              <ChoiceCard
                size={v.size as "sm" | "md"}
                control={<RadioGroupItem value="a" />}
                title="Title"
                subtext="Subtext"
                description={DESC}
              />
            </RadioGroup>
          ))}
        </div>
      ))}
    </div>
  )
}
