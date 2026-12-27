import { AvatarBadge } from "@/registry/healing/ui/avatar"

import spec from "../../../../../scripts/review/avatar-status-bottom.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/avatar-status-bottom.json.
// Figma vẽ từng chấm trong khung status 32; code đặt AvatarBadge giữa khung 32 có --avatar-status 32px.
type Status = "online" | "offline" | "busy" | "away"

export default function AvatarStatusBottomReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <span key={v.type} className="relative block size-8 [--avatar-status:32px]">
              {v.type === "company" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <AvatarBadge image={<img src="/examples/logo.svg" alt="" />} className="top-1/2 left-1/2" />
              ) : (
                <AvatarBadge status={v.type as Status} className="top-1/2 left-1/2" />
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
