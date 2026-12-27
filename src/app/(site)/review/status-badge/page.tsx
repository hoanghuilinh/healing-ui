import { StatusBadge } from "@/registry/healing/ui/status-badge"

import spec from "../../../../../scripts/review/status-badge.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/status-badge.json.
type Status = "to-do" | "in-progress" | "in-review" | "done" | "blocked" | "cancelled"
type Row = { id: string; variants: { size: string; status: string }[] }

export default function StatusBadgeReview() {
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
            <StatusBadge key={i} size={v.size as "sm" | "md" | "lg"} status={v.status as Status} />
          ))}
        </div>
      ))}
    </div>
  )
}
