"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { RatingInput } from "@/registry/healing/ui/rating"

const CAPTION = ["", "Kém", "Tạm", "Tốt", "Rất tốt", "Tuyệt vời"]

/** Rating field (Figma 18769:2614): Field + RatingInput + chữ diễn giải mức đã chọn (aria-live) + gợi ý hoặc lỗi. */
export function RatingFieldDemo({ size = "sm", invalid = false }: { size?: "sm" | "md"; invalid?: boolean }) {
  const [value, setValue] = React.useState(invalid ? 0 : 4)
  const showError = invalid && value === 0
  return (
    <Field invalid={showError} size={size} className="w-80">
      <FieldLabel>Chất lượng sản phẩm</FieldLabel>
      <div className="flex items-center gap-md">
        <RatingInput value={value} onValueChange={setValue} size={size === "sm" ? "md" : "lg"} invalid={showError} aria-required />
        <span aria-live="polite" className={size === "sm" ? "text-sm text-tertiary" : "text-md text-tertiary"}>
          {CAPTION[value]}
        </span>
      </div>
      {showError ? <FieldError>Chấm ít nhất 1 sao để gửi đánh giá.</FieldError> : <FieldDescription>Đánh giá giúp người mua sau chọn đúng.</FieldDescription>}
    </Field>
  )
}
