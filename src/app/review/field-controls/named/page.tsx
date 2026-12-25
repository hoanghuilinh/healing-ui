"use client"

import * as React from "react"

import { Label } from "@/registry/healing/ui/label"

import { CASES } from "../cases"

// Trang thử của tests/field-controls.spec.ts: ô nhập đứng riêng, không có Field. Mẫu đầu: tên và gợi ý đặt thẳng lên component bằng
// aria-label, aria-describedby. Mẫu sau: Label trỏ tới id.

// Tên của mấy loại này đặt ở phần con (SelectTrigger, ComboboxInput...): không có gì để thử ở đây.
const PARTS =
  /^(input-select|input-group|select|combobox|inline-field|radio-group-)/

// Một ô hoặc một nút: Label trỏ tới được. Các loại còn lại là nhóm nhiều phần, chỉ đặt tên bằng aria-label, aria-labelledby.
const LABELLED =
  /^(input|textarea|password-input|number-input|search-bar|tag-input.*|color-input|.*-popover.*|native-select|date-input(-time)?|date-picker.*|time-picker|checkbox|switch|file-upload)$/

type Own = Pick<
  React.HTMLAttributes<Element>,
  "id" | "aria-label" | "aria-describedby"
>

export default function NamedControlsPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Ô nhập tự đặt tên</h1>
      <p id="own-hint">Own hint</p>
      {Object.entries(CASES)
        .filter(([name]) => !PARTS.test(name))
        .map(([name, control]) => {
          const draw = (own: Own) =>
            React.cloneElement(control as React.ReactElement<Own>, own)
          return (
            <div key={name} data-case={name} className="flex flex-col gap-md">
              {draw({
                "aria-label": `Name of ${name}`,
                "aria-describedby": "own-hint",
              })}
              {LABELLED.test(name) ? (
                <>
                  <Label htmlFor={`id-${name}`}>Label of {name}</Label>
                  {draw({ id: `id-${name}` })}
                </>
              ) : null}
            </div>
          )
        })}
    </div>
  )
}
