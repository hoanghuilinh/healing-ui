"use client"

import * as React from "react"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"

import type { DateRange } from "@/registry/healing/ui/calendar"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import {
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/healing/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

/** Ngày sinh trong Field: nhãn tự nối với ô; gõ sai thì ô tự có câu lỗi, ngày sau hôm nay là lỗi của form. */
export function DateInputFieldDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  const future = !!date && date > new Date(2026, 9, 30)
  return (
    <Field
      invalid={future}
      validationMode="onBlur"
      size="sm"
      className="max-w-80"
    >
      <FieldLabel>Date of birth</FieldLabel>
      <DateInput autoComplete="bday" value={date} onValueChange={setDate} />
      <FieldDescription>Format MM/DD/YYYY.</FieldDescription>
      <FieldError>
        {future ? "Date of birth can't be in the future." : null}
      </FieldError>
    </Field>
  )
}

export function DateInputRangeDemo() {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 8),
    to: new Date(2026, 9, 14),
  })
  return (
    <Field validationMode="onBlur" size="sm" className="max-w-80">
      <FieldLabel>Stay</FieldLabel>
      <DateInput mode="range" showIcon value={range} onValueChange={setRange} />
      <FieldDescription>
        Từ {range.from ? range.from.toLocaleDateString("vi-VN") : "…"} đến{" "}
        {range.to ? range.to.toLocaleDateString("vi-VN") : "…"}
      </FieldDescription>
      <FieldError />
    </Field>
  )
}

/** Ngày kèm giờ, có nút trợ giúp cuối ô. Mới gõ một nửa thì chưa có giá trị. */
export function DateInputTimeDemo() {
  const [start, setStart] = React.useState<Date | undefined>(
    new Date(2026, 9, 8, 10, 30)
  )
  return (
    <Field validationMode="onBlur" size="sm" className="max-w-80">
      <FieldLabel>Meeting starts</FieldLabel>
      <DateInput showTime showIcon value={start} onValueChange={setStart}>
        <InputGroupAddon align="inline-end">
          <Popover>
            <PopoverTrigger
              openOnHover
              render={
                <InputGroupButton
                  icon={<CircleQuestionIcon />}
                  accessibleLabel="Which time zone?"
                  tooltip={false}
                  className="[&_svg]:size-4"
                />
              }
            />
            <PopoverContent side="top" className="w-70 gap-xxs">
              <PopoverTitle>Time zone</PopoverTitle>
              <PopoverDescription>
                Times are shown in your own time zone.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </DateInput>
      <FieldDescription>
        Giá trị:{" "}
        {start
          ? start.toLocaleString("vi-VN", {
              dateStyle: "short",
              timeStyle: "short",
            })
          : "chưa có"}
      </FieldDescription>
      <FieldError />
    </Field>
  )
}

export function DateInputSizesDemo() {
  return (
    <div className="flex max-w-80 flex-col gap-xl">
      {(["xs", "sm", "md", "lg"] as const).map((size) => (
        <DateInput
          key={size}
          size={size}
          showIcon
          aria-label={`Date, size ${size}`}
        />
      ))}
    </div>
  )
}

export function DateInputStatesDemo() {
  const value = new Date(2026, 9, 8)
  return (
    <div className="flex max-w-80 flex-col gap-xl">
      <DateInput defaultValue={value} invalid aria-label="Date, invalid" />
      <DateInput defaultValue={value} disabled aria-label="Date, disabled" />
      <DateInput defaultValue={value} readOnly aria-label="Date, read-only" />
    </div>
  )
}
