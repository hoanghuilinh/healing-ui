"use client"

import { useState } from "react"

import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { FieldDescription, FieldError, FieldItem, FieldLabel, FieldLegend } from "@/registry/healing/ui/field"

const CHANNELS = [
  ["web", "Website"],
  ["ios", "Ứng dụng iOS"],
  ["android", "Ứng dụng Android"],
] as const

// Ô Chọn tất cả (docs/mapping/checkbox-group.md mục 10): allValues ở nhóm, parent ở ô cha; nhóm tự đặt indeterminate.
export function SelectAllGroupDemo() {
  const [value, setValue] = useState<string[]>(["web"])
  return (
    <CheckboxGroup value={value} onValueChange={setValue} allValues={CHANNELS.map(([k]) => k)}>
      <FieldLegend variant="label">Kênh phát hành</FieldLegend>
      <FieldItem>
        <Checkbox parent />
        <FieldLabel>Chọn tất cả</FieldLabel>
      </FieldItem>
      {CHANNELS.map(([k, label]) => (
        <FieldItem key={k} className="pl-3xl">
          <Checkbox value={k} />
          <FieldLabel>{label}</FieldLabel>
        </FieldItem>
      ))}
    </CheckboxGroup>
  )
}

// Trong form: đọc giá trị mảng, báo lỗi khi chưa chọn mục nào.
export function FormGroupDemo() {
  const [value, setValue] = useState<string[]>([])
  const [sent, setSent] = useState<string[] | null>(null)
  const invalid = sent !== null && value.length === 0
  return (
    <form
      className="flex flex-col items-start gap-xl"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(value)
      }}
    >
      <CheckboxGroup value={value} onValueChange={setValue} invalid={invalid} name="topics">
        <FieldLegend variant="label">Chủ đề quan tâm</FieldLegend>
        {[
          ["design", "Thiết kế"],
          ["code", "Lập trình"],
          ["research", "Nghiên cứu người dùng"],
        ].map(([k, label]) => (
          <FieldItem key={k}>
            <Checkbox value={k} />
            <FieldLabel>{label}</FieldLabel>
          </FieldItem>
        ))}
        {invalid ? (
          <FieldError>Chọn ít nhất một chủ đề.</FieldError>
        ) : (
          <FieldDescription>Chọn một hoặc nhiều chủ đề.</FieldDescription>
        )}
      </CheckboxGroup>
      <Button type="submit" hierarchy="secondary" size="sm">
        Lưu
      </Button>
      <p className="text-sm text-tertiary" aria-live="polite">
        {sent && sent.length > 0 ? `Đã lưu: ${sent.join(", ")}` : ""}
      </p>
    </form>
  )
}
