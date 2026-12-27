import BadgeCheckIcon from "@healing-icons/react/fill/badge-check"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  type AvatarColor,
  type AvatarShape,
  type AvatarSize,
} from "@/registry/healing/ui/avatar"

import spec from "../../../../../scripts/review/avatar.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/avatar.json.
// Không có hàng ảnh vì ảnh mẫu Figma khác ảnh demo; badge như mặc định Figma: bottom online, top verified.
type Variant = { content: string; size: string; shape: string; color: string }
type Row = { id: string; props?: { initials?: string; showBottomStatus?: boolean; showTopStatus?: boolean }; variants: Variant[] }

export default function AvatarReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {(spec.rows as Row[]).map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Avatar key={i} size={v.size as AvatarSize} shape={v.shape as AvatarShape} color={v.color as AvatarColor}>
              <AvatarFallback>{v.content === "initials" ? r.props?.initials : null}</AvatarFallback>
              {r.props?.showBottomStatus ? <AvatarBadge status="online" /> : null}
              {r.props?.showTopStatus ? (
                <AvatarBadge position="top" label="Đã xác minh">
                  <BadgeCheckIcon />
                </AvatarBadge>
              ) : null}
            </Avatar>
          ))}
        </div>
      ))}
    </div>
  )
}
