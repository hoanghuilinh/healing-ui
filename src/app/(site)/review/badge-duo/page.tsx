import { BadgeDuo } from "@/registry/healing/ui/badge-duo"

import spec from "../../../../../scripts/review/badge-duo.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/badge-duo.json.
// Chữ mặc định như Figma (Label, 100%); hàng có props dùng chữ đó.
type Row = {
  id: string
  variants: { color: string }[]
  props?: { label?: string; value?: string }
}

export default function BadgeDuoReview() {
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
            <BadgeDuo
              key={i}
              color={v.color as "brand" | "error" | "success" | "gray"}
              label={r.props?.label ?? "Label"}
              value={r.props?.value ?? "100%"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
