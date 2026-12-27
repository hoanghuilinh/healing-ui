import { FieldContent, FieldDescription, FieldItem, FieldLabel } from "@/registry/healing/ui/field"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

import spec from "../../../../../scripts/review/radio.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/radio.json.
// Mỗi vòng nằm trong một RadioGroup riêng (Base UI cần nhóm). text=true là FieldItem: nhãn "Label",
// mô tả như chữ mặc định của Figma, cùng cỡ nhãn.
type Variant = { checked: string; size: string; invalid: string; state: string; text: string; controlPosition: string }
type Size = "sm" | "md" | "lg"
const HINT_SIZE = { sm: "md", md: "lg", lg: "xl" } as const

function One({ v }: { v: Variant }) {
  const size = v.size as Size
  const item = (
    <RadioGroupItem
      value="x"
      size={size}
      disabled={v.state === "disabled"}
      aria-label={v.text === "true" ? undefined : "Radio"}
    />
  )
  const content = (
    <FieldContent>
      <FieldLabel size={size}>Label</FieldLabel>
      <FieldDescription size={HINT_SIZE[size]}>A short description text goes here.</FieldDescription>
    </FieldContent>
  )
  return (
    <RadioGroup aria-label="Radio" invalid={v.invalid === "true"} defaultValue={v.checked === "true" ? "x" : null}>
      {v.text !== "true" ? (
        item
      ) : (
        <FieldItem>
          {v.controlPosition === "trailing" ? (
            <>
              {content}
              {item}
            </>
          ) : (
            <>
              {item}
              {content}
            </>
          )}
        </FieldItem>
      )}
    </RadioGroup>
  )
}

export default function RadioReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => (
            <One key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
