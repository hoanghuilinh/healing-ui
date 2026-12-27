"use client"

import { SocialButton, type SocialNetwork } from "@/registry/healing/ui/social-button"

import spec from "../../../../../scripts/review/social-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/social-button.json.
export default function SocialButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <SocialButton
              key={i}
              social={(v.social === "x" ? "x" : v.social) as SocialNetwork}
              theme={v.theme as "brand" | "color" | "gray"}
              size={v.size as "md" | "lg"}
              iconOnly={v.showSupportingText === "false"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
