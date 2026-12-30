"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import { Button } from "@/registry/healing/ui/button"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import { TimePicker } from "@/registry/healing/ui/time-picker"

/** Luật của bạn đứng cạnh luật của trình duyệt. Mỗi lúc một câu, câu của trình duyệt trước. */
export function FieldRuleDemo() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) =>
        String(value).endsWith("@vidu.com")
          ? null
          : "Dùng email công ty, đuôi @vidu.com."
      }
      className="max-w-80"
    >
      <FieldLabel required>Email công ty</FieldLabel>
      <Input type="email" required placeholder="ten@vidu.com" />
      <FieldDescription>Dùng để đăng nhập.</FieldDescription>
      <FieldError match="valueMissing">Nhập email công ty.</FieldError>
      <FieldError match="typeMismatch">Email có dạng ten@vidu.com.</FieldError>
      <FieldError match="customError" />
    </Field>
  )
}

/** Form của Base UI: gom giá trị theo name của từng Field, đưa focus về ô lỗi đầu tiên. */
export function FieldFormDemo() {
  const [sent, setSent] = React.useState<Record<string, unknown>>()
  return (
    <Form
      className="flex w-full max-w-80 flex-col gap-3xl"
      onFormSubmit={(values) => setSent(values)}
    >
      <Field name="date">
        <FieldLabel required>Ngày đến</FieldLabel>
        <DatePicker
          size="md"
          required
          placeholder="Chọn ngày"
          today={new Date(2026, 9, 6)}
        />
        <FieldError match="valueMissing">Chọn ngày đến.</FieldError>
      </Field>
      <Field name="time">
        <FieldLabel>Giờ đến</FieldLabel>
        <TimePicker defaultValue="18:30" />
        <FieldError />
      </Field>
      <Field name="guests">
        <FieldLabel>Số khách</FieldLabel>
        <NumberInput defaultValue={2} min={1} max={12} />
        <FieldError />
      </Field>
      <Field name="area">
        <FieldLabel>Chỗ ngồi</FieldLabel>
        <SegmentedControl defaultValue="indoor">
          <SegmentedControlItem value="indoor">Trong nhà</SegmentedControlItem>
          <SegmentedControlItem value="garden">Sân vườn</SegmentedControlItem>
        </SegmentedControl>
      </Field>
      <Button type="submit">Đặt bàn</Button>
      <pre
        aria-live="polite"
        className="font-mono text-sm whitespace-pre-wrap text-tertiary empty:hidden"
      >
        {sent && JSON.stringify(sent, null, 2)}
      </pre>
    </Form>
  )
}
