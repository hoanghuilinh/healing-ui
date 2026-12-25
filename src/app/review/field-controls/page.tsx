"use client"

import * as React from "react"

import { FieldSet } from "@/registry/healing/ui/field"
import { Toggle } from "@/registry/healing/ui/toggle"

import { CASES } from "./cases"
import { FormCase } from "./form-case"

// Trang thử của tests/field-controls.spec.ts: mọi loại ô nhập đặt trong Field. Nhãn của Field phải là tên của ô (hoặc của cả
// nhóm), gợi ý phải được đọc kèm, bấm vào nhãn thì tới đúng ô mà không đổi giá trị.

export default function FieldControlsPage() {
  const [disabled, setDisabled] = React.useState(false)
  const [locked, setLocked] = React.useState(false)
  const [invalid, setInvalid] = React.useState(false)
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Ô nhập trong Field</h1>
      <div className="flex gap-xl">
        <Toggle pressed={disabled} onPressedChange={setDisabled}>
          Khoá mọi Field
        </Toggle>
        <Toggle pressed={locked} onPressedChange={setLocked}>
          Khoá FieldSet
        </Toggle>
        <Toggle pressed={invalid} onPressedChange={setInvalid}>
          Báo lỗi mọi Field
        </Toggle>
      </div>
      <FieldSet disabled={locked}>
        {Object.entries(CASES).map(([name, control]) => (
          <FormCase key={name} {...{ name, disabled, invalid }}>
            {control}
          </FormCase>
        ))}
      </FieldSet>
    </div>
  )
}
