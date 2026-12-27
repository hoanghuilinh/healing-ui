import { NumberInput } from "@/registry/healing/ui/number-input"

import spec from "../../../../../scripts/review/number-input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/number-input.json.
// Figma tắt showLabel để chỉ so ô; ô rộng 240 như biến thể Figma (w-60). Hover, focus do review-shots ép.
const WITH_VALUE = ["filled", "focused", "read-only"]

export default function NumberInputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-60">
              <NumberInput
                size={v.size as "xs" | "sm" | "md" | "lg"}
                controls={v.controls as "horizontal" | "vertical"}
                placeholder="Placeholder"
                inputProps={{ "aria-label": "Number" }}
                defaultValue={WITH_VALUE.includes(v.state) ? 10 : undefined}
                invalid={v.invalid === "true"}
                disabled={v.state === "disabled"}
                readOnly={v.state === "read-only"}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
