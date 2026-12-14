"use client"

import { useState } from "react"

import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/registry/healing/ui/field"

const ITEMS = [
  ["web", "Website"],
  ["ios", "Ứng dụng iOS"],
  ["android", "Ứng dụng Android"],
] as const

// "Chọn tất cả" (docs/mapping/checkbox.md mục 16): indeterminate khi chọn một phần.
// CheckboxGroup (Base UI, prop parent) làm sau theo bảng mapping (P1).
export function SelectAllDemo() {
  const [value, setValue] = useState<string[]>(["web"])
  const all = value.length === ITEMS.length
  const some = value.length > 0 && !all
  return (
    <FieldSet className="max-w-80">
      <FieldLegend variant="label">Kênh phát hành</FieldLegend>
      <FieldGroup className="gap-lg">
        <Field orientation="horizontal">
          <Checkbox
            checked={all}
            indeterminate={some}
            onCheckedChange={(c) => setValue(c ? ITEMS.map(([k]) => k) : [])}
          />
          <FieldLabel>Chọn tất cả</FieldLabel>
        </Field>
        {ITEMS.map(([k, label]) => (
          <Field key={k} orientation="horizontal" className="pl-3xl">
            <Checkbox
              checked={value.includes(k)}
              onCheckedChange={(c) => setValue((v) => (c ? [...v, k] : v.filter((x) => x !== k)))}
            />
            <FieldLabel>{label}</FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
  )
}
