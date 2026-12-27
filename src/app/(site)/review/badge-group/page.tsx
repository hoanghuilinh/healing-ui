"use client"

import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import type {
  BadgeGroupColor,
  BadgeGroupPosition,
  BadgeGroupSize,
  BadgeGroupType,
} from "@/registry/healing/ui/badge-group-variants"

import spec from "../../../../../scripts/review/badge-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/badge-group.json.
// Chữ như mặc định Figma: label "Label", message "Message". state do review-shots ép bằng CSS.
type Variant = {
  badge: string
  size: string
  type: string
  color: string
  state: string
}

export default function BadgeGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          {r.variants.map((v: Variant, i) => (
            <BadgeGroup
              key={i}
              badge={v.badge as BadgeGroupPosition}
              size={v.size as BadgeGroupSize}
              type={v.type as BadgeGroupType}
              color={v.color as BadgeGroupColor}
              label="Label"
            >
              Message
            </BadgeGroup>
          ))}
        </div>
      ))}
    </div>
  )
}
