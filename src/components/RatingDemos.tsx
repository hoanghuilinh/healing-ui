"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { RatingInput } from "@/registry/healing/ui/rating"

const CAPTION = ["", "Poor", "Fair", "Good", "Very good", "Excellent"]

/** Rating field (Figma 18769:2614): Field + RatingInput + chữ diễn giải mức đã chọn (aria-live) + gợi ý hoặc lỗi. */
export function RatingFieldDemo({ size = "sm", invalid = false }: { size?: "sm" | "md"; invalid?: boolean }) {
  const [value, setValue] = React.useState(invalid ? 0 : 4)
  const showError = invalid && value === 0
  return (
    <Field invalid={showError} size={size} className="w-80">
      <FieldLabel>Product quality</FieldLabel>
      <div className="flex items-center gap-md">
        <RatingInput value={value} onValueChange={setValue} size={size === "sm" ? "md" : "lg"} invalid={showError} aria-required />
        <span aria-live="polite" className={size === "sm" ? "text-sm text-tertiary" : "text-md text-tertiary"}>
          {CAPTION[value]}
        </span>
      </div>
      {showError ? <FieldError>Pick at least 1 star to submit your review.</FieldError> : <FieldDescription>Your rating helps other shoppers.</FieldDescription>}
    </Field>
  )
}
