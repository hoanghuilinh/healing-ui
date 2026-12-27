"use client"

import { SAMPLE } from "@/lib/color-samples"
import { ColorInput, type ColorInputSize } from "@/registry/healing/ui/color-input"
import { Field, FieldLabel } from "@/registry/healing/ui/field"

import spec from "../../../../../scripts/review/color-input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/color-input.json.
// Figma có nhãn (showLabel) trong set: code dùng Field + FieldLabel, rộng 320.
export default function ColorInputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const v = r.variants[0]
        const invalid = v.invalid === "true"
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            <Field invalid={invalid} disabled={v.state === "disabled"} className="w-80">
              <FieldLabel id={`label-${r.id}`}>Label</FieldLabel>
              <ColorInput
                size={v.size as ColorInputSize}
                defaultValue={SAMPLE.brand}
                invalid={invalid}
                disabled={v.state === "disabled"}
                readOnly={v.state === "read-only"}
                aria-labelledby={`label-${r.id}`}
              />
            </Field>
          </div>
        )
      })}
    </div>
  )
}
