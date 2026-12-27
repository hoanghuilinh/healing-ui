"use client"

import { Checkbox } from "@/registry/healing/ui/checkbox"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"

import spec from "../../../../../scripts/review/checkbox-card.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma (Checkbox card): cả hai đọc scripts/review/checkbox-card.json.
const DESC = "Description text goes here. It can wrap onto more lines when it needs more room."

export default function CheckboxCardReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-192">
              <ChoiceCard
                size={v.size as "sm" | "md"}
                control={<Checkbox defaultChecked={v.checked === "true"} />}
                title="Title"
                subtext="Subtext"
                description={DESC}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
