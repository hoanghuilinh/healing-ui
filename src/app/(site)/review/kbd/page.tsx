import { Kbd } from "@/registry/healing/ui/kbd"

import spec from "../../../../../scripts/review/kbd.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/kbd.json.
// Chữ phím lấy từ props.key của hàng (Figma: property key).
export default function KbdReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Kbd key={i} size={v.size as "sm" | "md"}>
              {r.props.key}
            </Kbd>
          ))}
        </div>
      ))}
    </div>
  )
}
