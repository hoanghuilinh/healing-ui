"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { ContentLabel } from "@/registry/healing/ui/content-label"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import spec from "../../../../../scripts/review/content-label.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/content-label.json. Rộng 320, card 360 như Figma.
export default function ContentLabelReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v) => {
            const size = v.size as "sm" | "md"
            const card = v.container === "card"
            return (
              <ContentLabel
                key={v.container}
                size={size}
                container={card ? "card" : "none"}
                leading={
                  <FeaturedIcon type="soft" color="gray" size={size === "sm" ? "md" : "lg"}>
                    <PlusIcon />
                  </FeaturedIcon>
                }
                title="Title"
                description="Description"
                onRemove={card ? () => {} : undefined}
                className={card ? "w-90" : "w-80"}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
