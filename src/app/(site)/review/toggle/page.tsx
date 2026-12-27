import TextBoldIcon from "@healing-icons/react/outline/text-bold"

import { Toggle, type ToggleSize } from "@/registry/healing/ui/toggle"

import spec from "../../../../../scripts/review/toggle.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/toggle.json.
// Chữ "Label" và icon text-bold như instance mặc định của Figma; tắt tooltip để ảnh không có lớp nổi.
type Variant = { size: string; iconOnly: string; pressed: string; state: string }

export default function ToggleReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => {
            const common = {
              size: v.size as ToggleSize,
              pressed: v.pressed === "true",
              disabled: v.state === "disabled",
            }
            return v.iconOnly === "true" ? (
              <Toggle key={i} {...common} icon={<TextBoldIcon />} accessibleLabel={`In đậm ${i}`} tooltip={false} />
            ) : (
              <Toggle key={i} {...common}>
                Label
              </Toggle>
            )
          })}
        </div>
      ))}
    </div>
  )
}
