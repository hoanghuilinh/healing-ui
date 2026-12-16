"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { TagInput } from "@/registry/healing/ui/tag-input"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Mời người theo email: validate báo thẻ sai, Field báo số thẻ sai. */
export function TagInputEmailDemo() {
  const [emails, setEmails] = React.useState(["linh@healing.vn", "an@healing", "mai@healing.vn"])
  const wrong = emails.filter((e) => !EMAIL.test(e)).length
  return (
    <Field invalid={wrong > 0} className="max-w-100">
      <FieldLabel>Mời thành viên</FieldLabel>
      <TagInput value={emails} onValueChange={setEmails} validate={(e) => EMAIL.test(e)} placeholder="Nhập email, Enter để thêm" invalid={wrong > 0} />
      {wrong > 0 ? (
        <FieldError>{wrong} email chưa đúng định dạng. Bấm X để xoá rồi nhập lại.</FieldError>
      ) : (
        <FieldDescription>Dán nhiều email cách nhau bằng dấu phẩy.</FieldDescription>
      )}
    </Field>
  )
}
