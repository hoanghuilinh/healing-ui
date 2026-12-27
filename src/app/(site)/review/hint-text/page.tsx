"use client"

import { Field, FieldDescription, FieldError } from "@/registry/healing/ui/field"

import spec from "../../../../../scripts/review/hint-text.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/hint-text.json.
// Figma .Hint text rộng 320, bật showIcon; code là FieldDescription (tone, surface) hoặc FieldError trong Field cùng size.
type V = { size: string; invalid: string; tone: string; surface: string }
type Size = "sm" | "md" | "lg" | "xl"

function Hint({ v }: { v: V }) {
  const size = v.size as Size
  return (
    <Field size={size} invalid={v.invalid === "true"} className="w-80 shrink-0">
      {v.invalid === "true" ? (
        <FieldError>Hint text</FieldError>
      ) : v.tone === "default" ? (
        <FieldDescription icon surface={v.surface as "default" | "on-brand"}>
          Hint text
        </FieldDescription>
      ) : (
        <FieldDescription tone={v.tone as "warning" | "success"}>Hint text</FieldDescription>
      )}
    </Field>
  )
}

export default function HintTextReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Hint key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
