import PinTack2Icon from "@healing-icons/react/fill/pin-tack-2"
import PlusIcon from "@healing-icons/react/fill/plus"
import StarIcon from "@healing-icons/react/fill/star"
import XmarkIcon from "@healing-icons/react/fill/xmark"

import { AvatarBadge } from "@/registry/healing/ui/avatar"

import spec from "../../../../../scripts/review/avatar-status-top.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/avatar-status-top.json.
// Figma vẽ từng badge trong khung status 32; code đặt AvatarBadge position top giữa khung 32 có --avatar-status 32px.
const ICON = {
  pin: { color: "violet", icon: <PinTack2Icon /> },
  favorite: { color: "green", icon: <StarIcon /> },
  add: { color: "gray", icon: <PlusIcon /> },
  remove: { color: "red", icon: <XmarkIcon /> },
} as const

export default function AvatarStatusTopReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <span key={v.type} className="relative block size-8 [--avatar-status:32px]">
              {v.type === "notification" || v.type === "verified" ? (
                <AvatarBadge status={v.type} position="top" className="top-1/2 left-1/2" />
              ) : (
                <AvatarBadge position="top" color={ICON[v.type as keyof typeof ICON].color} className="top-1/2 left-1/2">
                  {ICON[v.type as keyof typeof ICON].icon}
                </AvatarBadge>
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
