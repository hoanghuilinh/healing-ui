"use client"

import { InlineField, InlineFieldColor, InlineFieldInput, InlineFieldNumber, InlineFieldSelectTrigger } from "@/registry/healing/ui/inline-field"
import { Select, SelectContent, SelectItem } from "@/registry/healing/ui/select"

const FONTS = [
  { value: "inter", label: "Inter" },
  { value: "roboto", label: "Roboto" },
  { value: "be-vietnam", label: "Be Vietnam Pro" },
]

/** Panel thuộc tính: mỗi dòng một Inline field, nhãn ngắn người dùng đã quen. */
export function InspectorDemo() {
  return (
    <section aria-label="Thuộc tính lớp" className="flex w-full max-w-80 flex-col gap-md">
      <InlineField label="Tên">
        <InlineFieldInput defaultValue="Nút chính" />
      </InlineField>
      <div className="grid grid-cols-2 gap-md">
        <InlineField label="W">
          <InlineFieldNumber defaultValue={120} min={0} />
        </InlineField>
        <InlineField label="H">
          <InlineFieldNumber defaultValue={40} min={0} />
        </InlineField>
      </div>
      <InlineField label="Opacity">
        <InlineFieldNumber defaultValue={100} min={0} max={100} step={10} />
      </InlineField>
      <InlineField label="Font">
        <Select items={FONTS} defaultValue="inter" size="xs">
          <InlineFieldSelectTrigger />
          <SelectContent>
            {FONTS.map((f) => (
              <SelectItem key={f.value} value={f.value}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </InlineField>
      <InlineField label="Fill">
        <InlineFieldColor />
      </InlineField>
    </section>
  )
}
