"use client"

import * as React from "react"

import type { DateRange } from "@/registry/healing/ui/calendar"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"

/** Ngày sinh trong Field: nhãn tự nối với ô; ngày sau hôm nay báo lỗi. */
export function DateInputFieldDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  const future = !!date && date > new Date(2026, 9, 30)
  return (
    <Field invalid={future} size="sm" className="max-w-80">
      <FieldLabel>Date of birth</FieldLabel>
      <DateInput
        value={date}
        onValueChange={setDate}
        invalid={future}
        aria-describedby="di-birth-hint"
      />
      {future ? (
        <FieldError id="di-birth-hint">
          Date of birth can&apos;t be in the future.
        </FieldError>
      ) : (
        <FieldDescription id="di-birth-hint">
          Format MM/DD/YYYY.
        </FieldDescription>
      )}
    </Field>
  )
}

export function DateInputRangeDemo() {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 8),
    to: new Date(2026, 9, 14),
  })
  return (
    <div className="flex max-w-80 flex-col gap-sm">
      <span id="di-stay-label" className="text-sm font-medium text-secondary">
        Stay
      </span>
      <DateInput
        mode="range"
        showIcon
        value={range}
        onValueChange={setRange}
        aria-labelledby="di-stay-label"
      />
      <p className="text-sm text-tertiary" aria-live="polite">
        Từ {range.from ? range.from.toLocaleDateString("vi-VN") : "…"} đến{" "}
        {range.to ? range.to.toLocaleDateString("vi-VN") : "…"}
      </p>
    </div>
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
