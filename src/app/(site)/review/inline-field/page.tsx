"use client"

import { InlineField, InlineFieldColor, InlineFieldInput, InlineFieldNumber, InlineFieldSelectTrigger } from "@/registry/healing/ui/inline-field"
import { Select, SelectContent, SelectItem } from "@/registry/healing/ui/select"

import spec from "../../../../../scripts/review/inline-field.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/inline-field.json. Rộng 320 như Figma.
type V = { size: string; type: string; state: string }

function Value({ v }: { v: V }) {
  switch (v.type) {
    case "select":
      return (
        <Select items={[{ value: "v", label: "Value" }]} defaultValue="v" size="xs">
          <InlineFieldSelectTrigger />
          <SelectContent>
            <SelectItem value="v">Value</SelectItem>
          </SelectContent>
        </Select>
      )
    case "color":
      return <InlineFieldColor />
    case "number":
      return <InlineFieldNumber defaultValue={0} />
    default:
      return <InlineFieldInput defaultValue="Value" autoFocus={v.state === "focused"} />
  }
}

export default function InlineFieldReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-80">
              <InlineField label="Label" size={v.size as "xs" | "sm" | "md"} disabled={v.state === "disabled"}>
                <Value v={v} />
              </InlineField>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
