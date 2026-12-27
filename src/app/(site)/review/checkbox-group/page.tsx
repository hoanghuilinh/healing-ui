import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { FieldDescription, FieldError, FieldItem, FieldLabel, FieldLegend } from "@/registry/healing/ui/field"

import spec from "../../../../../scripts/review/checkbox-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/checkbox-group.json.
// Như instance mặc định của Figma: nhãn nhóm "Label", 3 mục "Label" (mục đầu đã chọn), gợi ý.
type Variant = { orientation: string; size: string; invalid: string }
const HINT = "Hint text goes here to help users."

export default function CheckboxGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => {
            const invalid = v.invalid === "true"
            return (
              <CheckboxGroup
                key={i}
                orientation={v.orientation as "vertical" | "horizontal"}
                size={v.size as "sm" | "md"}
                invalid={invalid}
                defaultValue={invalid ? [] : ["a"]}
              >
                <FieldLegend variant="label">Label</FieldLegend>
                {["a", "b", "c"].map((x) => (
                  <FieldItem key={x}>
                    <Checkbox value={x} />
                    <FieldLabel>Label</FieldLabel>
                  </FieldItem>
                ))}
                {invalid ? <FieldError>{HINT}</FieldError> : <FieldDescription>{HINT}</FieldDescription>}
              </CheckboxGroup>
            )
          })}
        </div>
      ))}
    </div>
  )
}
