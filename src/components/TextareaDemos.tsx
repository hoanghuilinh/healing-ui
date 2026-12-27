"use client"

import { useState } from "react"
import PaperPlaneIcon from "@healing-icons/react/outline/paper-plane"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/registry/healing/ui/input-group"
import { Textarea } from "@/registry/healing/ui/textarea"

// Bộ đếm ký tự (docs/mapping/textarea.md mục 11): FieldDescription aside, như Input group.
// Chỉ đọc to (aria-live polite) khi còn 20 ký tự trở xuống. Xoá hết chữ thì báo lỗi: bộ đếm nằm trên dòng lỗi
// (FieldError aside), đổi màu lỗi như Figma.
export function TextareaCounterDemo() {
  const max = 200
  const [value, setValue] = useState("Giao diện dễ dùng, mong có thêm chế độ tối.")
  const left = max - value.length
  const counter = (
    <span aria-live={left <= 20 ? "polite" : "off"}>
      {value.length}/{max}
    </span>
  )
  return (
    <Field className="max-w-96" invalid={value.trim() === ""}>
      <FieldLabel>Nhận xét</FieldLabel>
      <Textarea maxLength={max} value={value} onValueChange={setValue} />
      <FieldDescription aside={counter}>Nhận xét hiện công khai trên trang sản phẩm.</FieldDescription>
      <FieldError aside={counter}>Viết vài chữ trước khi gửi.</FieldError>
    </Field>
  )
}

// Có nút gửi: Input group với addon block-end (mục 13).
export function TextareaSendDemo() {
  const [value, setValue] = useState("")
  return (
    <InputGroup className="max-w-96">
      <InputGroupTextarea aria-label="Tin nhắn" placeholder="Viết tin nhắn..." value={value} onValueChange={setValue} />
      <InputGroupAddon align="block-end" className="justify-between">
        <InputGroupText>{value.length}/280</InputGroupText>
        <InputGroupButton hierarchy="primary" iconLeading={<PaperPlaneIcon className="rtl:-scale-x-100" />} disabled={!value.trim()}>
          Gửi
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
