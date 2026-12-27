import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Textarea } from "@/registry/healing/ui/textarea"

import spec from "../../../../../scripts/review/textarea.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/textarea.json.
// Mỗi ô như instance Figma: nhãn "Label" (14 px ở cả 3 size), ô rộng 320, dòng dưới chỉ có bộ đếm 0/500 (showHint=false).
type Variant = { size: string; invalid: string; state: string }
type Size = "sm" | "md" | "lg"
const HINT = { sm: "sm", md: "md", lg: "md" } as const
const VALUE = "Value text goes here. It can wrap to a second line when needed."

export default function TextareaReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => {
            const size = v.size as Size
            const filled = v.state === "filled" || v.state === "read-only" || v.state === "focused"
            return (
              <Field key={i} size={HINT[size]} invalid={v.invalid === "true"} disabled={v.state === "disabled"} className="w-80">
                <FieldLabel size="sm">Label</FieldLabel>
                <Textarea
                  size={size}
                  placeholder="Placeholder"
                  defaultValue={filled ? VALUE : undefined}
                  readOnly={v.state === "read-only"}
                />
                <FieldDescription aside="0/500" />
              </Field>
            )
          })}
        </div>
      ))}
    </div>
  )
}
