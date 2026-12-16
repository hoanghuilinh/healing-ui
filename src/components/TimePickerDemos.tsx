"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { TimePicker } from "@/registry/healing/ui/time-picker"

/** Giờ hẹn trong Field: nhãn nối bằng aria-labelledby, mô tả bằng aria-describedby; trước 8:00 báo lỗi. */
export function TimePickerFieldDemo() {
  const [value, setValue] = React.useState<string | null>("09:30")
  const early = value !== null && value < "08:00"
  return (
    <Field invalid={early} className="max-w-80">
      <FieldLabel id="tp-appointment-label">Giờ hẹn</FieldLabel>
      <TimePicker
        value={value}
        onValueChange={setValue}
        invalid={early}
        aria-labelledby="tp-appointment-label"
        aria-describedby="tp-appointment-hint"
      />
      {early ? (
        <FieldError id="tp-appointment-hint">Phòng khám mở cửa từ 08:00.</FieldError>
      ) : (
        <FieldDescription id="tp-appointment-hint">Đã chọn: {value ?? "chưa có"} (giá trị 24 giờ).</FieldDescription>
      )}
    </Field>
  )
}
