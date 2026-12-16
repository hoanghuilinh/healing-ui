"use client"

import { useState } from "react"

import { Button } from "@/registry/healing/ui/button"
import { FieldDescription, FieldError, FieldItem, FieldLabel, FieldLegend } from "@/registry/healing/ui/field"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

const PLANS = [
  ["free", "Miễn phí"],
  ["pro", "Pro"],
  ["team", "Nhóm"],
] as const

// Trong form: bắt buộc chọn một gói; bấm Lưu khi chưa chọn thì báo lỗi.
export function FormRadioDemo() {
  const [value, setValue] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const invalid = sent && value === null
  return (
    <form
      className="flex flex-col items-start gap-xl"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <RadioGroup value={value} onValueChange={(v) => setValue(v as string)} invalid={invalid} name="plan">
        <FieldLegend variant="label">Gói sử dụng</FieldLegend>
        {PLANS.map(([k, label]) => (
          <FieldItem key={k}>
            <RadioGroupItem value={k} />
            <FieldLabel>{label}</FieldLabel>
          </FieldItem>
        ))}
        {invalid ? <FieldError>Chọn một gói để tiếp tục.</FieldError> : <FieldDescription>Có thể đổi gói bất cứ lúc nào.</FieldDescription>}
      </RadioGroup>
      <Button type="submit" hierarchy="secondary" size="sm">
        Lưu
      </Button>
      <p className="text-sm text-tertiary" aria-live="polite">
        {sent && value ? `Đã lưu: ${value}` : ""}
      </p>
    </form>
  )
}
