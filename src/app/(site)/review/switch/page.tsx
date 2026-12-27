import { Field, FieldContent, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Switch, type SwitchSize, type SwitchVariant } from "@/registry/healing/ui/switch"

import spec from "../../../../../scripts/review/switch.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/switch.json.
// text=true là Field ngang (nhãn "Label", mô tả như chữ mặc định của Figma); mô tả cùng cỡ nhãn.
type Variant = {
  type: string
  checked: string
  size: string
  invalid: string
  state: string
  text: string
  controlPosition: string
}
const HINT_SIZE = { sm: "md", md: "lg", lg: "xl" } as const

function Control({ v }: { v: Variant }) {
  return (
    <Switch
      variant={v.type as SwitchVariant}
      size={v.size as SwitchSize}
      checked={v.checked === "true"}
      disabled={v.state === "disabled"}
      aria-invalid={v.invalid === "true" || undefined}
      aria-label={v.text === "true" ? undefined : "Switch"}
    />
  )
}

export default function SwitchReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => {
            if (v.text !== "true") return <Control key={i} v={v} />
            const size = v.size as SwitchSize
            const trailing = v.controlPosition === "trailing"
            const content = (
              <FieldContent>
                <FieldLabel size={size}>Label</FieldLabel>
                <FieldDescription>A short description text goes here.</FieldDescription>
              </FieldContent>
            )
            return (
              <Field key={i} orientation="horizontal" size={HINT_SIZE[size]} className={trailing ? "w-79.5" : "w-fit"}>
                {trailing ? (
                  <>
                    {content}
                    <Control v={v} />
                  </>
                ) : (
                  <>
                    <Control v={v} />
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
