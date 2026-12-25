"use client"

import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { TimePicker } from "@/registry/healing/ui/time-picker"

/** Giờ hẹn trong Field: gõ không ra giờ thì ô tự có câu lỗi; giờ trước 08:00 là lỗi của form. */
export function TimePickerFieldDemo() {
  const [value, setValue] = React.useState<string | null>("09:30")
  const early = value !== null && value < "08:00"
  return (
    <Field invalid={early} validationMode="onBlur" className="max-w-80">
      <FieldLabel>Giờ hẹn</FieldLabel>
      <TimePicker value={value} onValueChange={setValue} />
      <FieldDescription>
        Đã chọn: {value ?? "chưa có"} (giá trị 24 giờ).
      </FieldDescription>
      <FieldError>{early ? "Phòng khám mở cửa từ 08:00." : null}</FieldError>
    </Field>
  )
}
