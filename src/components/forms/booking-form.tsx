"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import { Button } from "@/registry/healing/ui/button"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Switch } from "@/registry/healing/ui/switch"

const ROOMS = { a: "Phòng A, 6 người", b: "Phòng B, 12 người" }

export function BookingForm() {
  const [sent, setSent] = React.useState<Record<string, unknown>>()

  return (
    <Form
      className="flex w-full max-w-80 flex-col gap-3xl"
      onFormSubmit={(values) => setSent(values)}
      onReset={() => setSent(undefined)}
    >
      <FieldGroup>
        <Field name="title">
          <FieldLabel required>Tên buổi họp</FieldLabel>
          <Input required minLength={3} />
          <FieldError>Tên cần ít nhất 3 ký tự.</FieldError>
        </Field>
        <Field name="room">
          <FieldLabel required>Phòng</FieldLabel>
          <Select items={ROOMS} required>
            <SelectTrigger>
              <SelectValue placeholder="Chọn phòng" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(ROOMS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError>Chọn một phòng.</FieldError>
        </Field>
        <Field name="date">
          <FieldLabel required>Ngày</FieldLabel>
          <DatePicker size="md" required placeholder="Chọn ngày" />
          <FieldError>Chọn ngày họp.</FieldError>
        </Field>
        <Field name="remind" orientation="horizontal">
          <Switch defaultChecked />
          <FieldLabel>Nhắc trước 15 phút</FieldLabel>
        </Field>
      </FieldGroup>
      <div className="flex gap-lg">
        <Button type="submit">Đặt phòng</Button>
        <Button type="reset" hierarchy="secondary">
          Nhập lại
        </Button>
      </div>
      <pre
        aria-live="polite"
        className="font-mono text-sm whitespace-pre-wrap text-tertiary empty:hidden"
      >
        {sent && JSON.stringify(sent, null, 2)}
      </pre>
    </Form>
  )
}
