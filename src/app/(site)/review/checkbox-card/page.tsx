"use client"

import { Checkbox } from "@/registry/healing/ui/checkbox"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"

import spec from "../../../../../scripts/review/checkbox-card.json"
import { cardProps } from "../choice-card/parts"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma (Checkbox card): cả hai đọc scripts/review/checkbox-card.json.

export default function CheckboxCardReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-192">
              <ChoiceCard control={<Checkbox defaultChecked={v.checked === "true"} />} {...cardProps(v.type, v.size as "sm" | "md")} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
