import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

import spec from "../../../../../scripts/review/avatar-empty-icon.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/avatar-empty-icon.json.
// Figma vẽ riêng từng hình trong khung 40; code là AvatarFallback trống của Avatar size lg (40), bỏ nền, viền và bo tròn để chỉ so hình (trong Avatar thật hình bị cắt theo khung tròn).
const KIND = { "avatar-placeholder": "person", "company-placeholder": "company", "image-placeholder": "image" } as const

export default function AvatarEmptyIconReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <Avatar key={v.type} size="lg" className="rounded-none [--avatar-radius:0px] after:hidden">
              <AvatarFallback className="bg-transparent" placeholder={KIND[v.type as keyof typeof KIND]} />
            </Avatar>
          ))}
        </div>
      ))}
    </div>
  )
}
