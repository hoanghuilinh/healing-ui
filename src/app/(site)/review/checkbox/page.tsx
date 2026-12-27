import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"

import spec from "../../../../../scripts/review/checkbox.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/checkbox.json.
// text=true là Field ngang (nhãn "Label", mô tả như chữ mặc định của Figma); mô tả cùng cỡ nhãn.
type Variant = {
  checked: string
  indeterminate: string
  size: string
  invalid: string
  state: string
  text: string
  controlPosition: string
}
type Size = "sm" | "md" | "lg"
const HINT_SIZE = { sm: "md", md: "lg", lg: "xl" } as const

function Box({ v }: { v: Variant }) {
  return (
    <Checkbox
      size={v.size as Size}
      checked={v.checked === "true"}
      indeterminate={v.indeterminate === "true"}
      disabled={v.state === "disabled"}
      aria-invalid={v.invalid === "true" || undefined}
      aria-label={v.text === "true" ? undefined : "Checkbox"}
    />
  )
}

export default function CheckboxReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => {
            if (v.text !== "true") return <Box key={i} v={v} />
            const size = v.size as Size
            const content = (
              <FieldContent>
                <FieldLabel size={size}>Label</FieldLabel>
                <FieldDescription>A short description text goes here.</FieldDescription>
              </FieldContent>
            )
            return (
              <Field key={i} orientation="horizontal" size={HINT_SIZE[size]} className="w-fit">
                {v.controlPosition === "trailing" ? (
                  <>
                    {content}
                    <Box v={v} />
                  </>
                ) : (
                  <>
                    <Box v={v} />
                    {content}
                  </>
                )}
              </Field>
            )
          })}
        </div>
      ))}
    </div>
  )
}
