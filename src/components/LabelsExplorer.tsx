"use client"

import * as React from "react"

import { LabelsTable } from "@/components/LabelsTable"
import { COMPONENT_LABELS } from "@/lib/generated/labels"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import { Field, FieldLabel } from "@/registry/healing/ui/field"

const COMPONENTS = Object.keys(COMPONENT_LABELS)

/** Chọn một component để xem khoá và chữ ba thứ tiếng. */
export function LabelsExplorer() {
  const [component, setComponent] = React.useState("date-picker")
  return (
    <div className="flex flex-col gap-3xl">
      <Field className="w-full max-w-80">
        <FieldLabel>Component</FieldLabel>
        <Combobox
          items={COMPONENTS}
          value={component}
          onValueChange={(value) => value && setComponent(value)}
        >
          <ComboboxInput placeholder="Tìm component" />
          <ComboboxContent>
            <ComboboxEmpty>Không có component khớp.</ComboboxEmpty>
            <ComboboxList>
              {(name: string) => (
                <ComboboxItem key={name} value={name}>
                  {name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <LabelsTable component={component} />
    </div>
  )
}
