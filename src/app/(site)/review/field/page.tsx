import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

import spec from "../../../../../scripts/review/field.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/field.json.
// Figma rộng cố định 320 (w-80); ô mẫu trong slot control là Input xs; gợi ý hiện khi hàng có props.showHint.
export default function FieldReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const invalid = v.invalid === "true"
            const hint = Boolean((r as { props?: { showHint?: boolean } }).props?.showHint)
            return (
              <Field key={i} invalid={invalid} className="w-80">
                <FieldLabel>Label</FieldLabel>
                <Input size="xs" placeholder="Placeholder" />
                {hint && !invalid ? <FieldDescription>Hint text</FieldDescription> : null}
                {hint && invalid ? <FieldError>Hint text</FieldError> : null}
              </Field>
            )
          })}
        </div>
      ))}
    </div>
  )
}
