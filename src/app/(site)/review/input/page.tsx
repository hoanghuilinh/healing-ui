import { Input } from "@/registry/healing/ui/input"

import spec from "../../../../../scripts/review/input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/input.json.
// Figma tắt showLabel để chỉ so ô; ô rộng cố định 320 (w-80). Hover, focus do review-shots ép.
const WITH_VALUE = ["filled", "focused", "read-only"]

export default function InputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-80">
              <Input
                size={v.size as "xs" | "sm" | "md" | "lg"}
                aria-label="Input"
                placeholder="Placeholder"
                defaultValue={WITH_VALUE.includes(v.state) ? "Value" : undefined}
                aria-invalid={v.invalid === "true" || undefined}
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
