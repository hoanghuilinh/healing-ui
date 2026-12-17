"use client"

import * as React from "react"

import { SAMPLE, SAVED_COLORS as SAVED } from "@/lib/color-samples"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"


/** Bảng chọn màu đầy đủ, hiện giá trị ra ngoài. */
export function ColorPickerDemo() {
  const [value, setValue] = React.useState(SAMPLE.brand)
  return (
    <div className="flex flex-col items-start gap-xl">
      <ColorPicker value={value} onValueChange={setValue} swatches={SAVED} />
      <p className="text-sm text-tertiary" data-testid="color-picker-value">
        Giá trị: <span className="font-medium text-primary tabular-nums">{value}</span>
      </p>
    </div>
  )
}

/** Màu thương hiệu trong Field: nhãn, mô tả, lỗi khi gõ sai mã. */
export function ColorInputFieldDemo() {
  const [value, setValue] = React.useState(SAMPLE.brand)
  const [bad, setBad] = React.useState(false)
  return (
    <Field invalid={bad} className="max-w-80">
      <FieldLabel id="ci-brand-label">Màu thương hiệu</FieldLabel>
      <ColorInput
        value={value}
        onValueChange={setValue}
        onValidityChange={(valid) => setBad(!valid)}
        swatches={SAVED}
        aria-labelledby="ci-brand-label"
        aria-describedby="ci-brand-hint"
        invalid={bad}
      />
      {bad ? (
        <FieldError id="ci-brand-hint">Nhập mã 6 số, ví dụ {SAMPLE.brand}.</FieldError>
      ) : (
        <FieldDescription id="ci-brand-hint">Dùng cho nút và liên kết. Giá trị: {value}</FieldDescription>
      )}
    </Field>
  )
}

/** Color picker dropdown: 5 kiểu nút mở (Figma type swatch-sm, swatch-md, swatch-button, swatch-button-link, select). */
export function ColorPickerPopoverDemo() {
  const [value, setValue] = React.useState(SAMPLE.brand)
  return (
    <div className="flex w-full flex-col gap-3xl">
      <div className="flex flex-wrap items-center gap-3xl">
        <ColorPickerPopover trigger="swatch-sm" label="Màu nền" value={value} onValueChange={setValue} swatches={SAVED} />
        <ColorPickerPopover trigger="swatch-md" label="Màu nền" value={value} onValueChange={setValue} swatches={SAVED} />
        <ColorPickerPopover trigger="button" label="Màu" value={value} onValueChange={setValue} swatches={SAVED} />
        <ColorPickerPopover trigger="link" label="Màu" value={value} onValueChange={setValue} swatches={SAVED} />
      </div>
      <ColorPickerPopover trigger="select" label="Màu chủ đề" value={value} onValueChange={setValue} swatches={SAVED} />
      <p className="text-sm text-tertiary" data-testid="color-popover-value">
        Giá trị: <span className="font-medium text-primary tabular-nums">{value}</span>
      </p>
    </div>
  )
}
