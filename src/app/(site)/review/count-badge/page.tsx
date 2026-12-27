import { CountBadge } from "@/registry/healing/ui/count-badge"

import spec from "../../../../../scripts/review/count-badge.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/count-badge.json.
// Số mặc định như Figma ("3"); hàng có props.count dùng số đó ("99+" là count 100).
type Variant = { size: string; color: string; type: string }
type Row = {
  id: string
  variants: Variant[]
  props?: { count?: string }
}

const toCount = (s = "3") => (s.endsWith("+") ? Number(s.slice(0, -1)) + 1 : Number(s))

export default function CountBadgeReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {(spec.rows as Row[]).map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          {r.variants.map((v, i) => (
            <CountBadge
              key={i}
              size={v.size as "sm" | "md" | "lg"}
              color={v.color as "error" | "brand" | "gray"}
              type={v.type as "solid" | "soft"}
              count={toCount(r.props?.count)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
