"use client"

import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { Switch } from "@/registry/healing/ui/switch"

import spec from "../../../../../scripts/review/switch-card.json"
import { cardProps } from "../choice-card/parts"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma (Switch card type switch): cả hai đọc scripts/review/switch-card.json.
// Mỗi thẻ rộng 768 như Figma; nhãn "Title Subtext", mô tả như Figma, Switch bên phải.

export default function SwitchCardReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-192">
              <ChoiceCard
                control={<Switch defaultChecked={v.checked === "true"} disabled={v.state === "disabled"} />}
                controlPosition="end"
                {...cardProps(v.type, v.size as "sm" | "md")}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
