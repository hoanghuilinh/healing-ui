import PlusIcon from "@healing-icons/react/outline/plus"

import {
  FeaturedIcon,
  type FeaturedIconColor,
  type FeaturedIconSize,
  type FeaturedIconType,
} from "@/registry/healing/ui/featured-icon"

import spec from "../../../../../scripts/review/featured-icon.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/featured-icon.json.
// Icon plus ở cả hai bên (Figma đổi bằng swap).
type Variant = { size: string; color: string; type: string }

export default function FeaturedIconReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => (
            <FeaturedIcon
              key={i}
              size={v.size as FeaturedIconSize}
              color={v.color as FeaturedIconColor}
              type={v.type as FeaturedIconType}
            >
              <PlusIcon />
            </FeaturedIcon>
          ))}
        </div>
      ))}
    </div>
  )
}
