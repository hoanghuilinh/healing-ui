"use client"

import { NativeSelect, NativeSelectOption } from "@/registry/healing/ui/native-select"
import { Select, SelectTrigger, SelectValue, type SelectSize } from "@/registry/healing/ui/select"

// Native select không có set Figma (khung như Select): đặt cạnh Select (đã Stable) từng size để test so cỡ, viền, chữ, mũi tên.
const SIZES = ["xs", "sm", "md", "lg"] as const
const ITEMS = { a: "Tiếng Việt" }

export default function NativeSelectReview() {
  return (
    <main className="flex flex-col items-start gap-xl p-xl">
      {SIZES.map((size) => (
        <div key={size} id={`row-${size}`} data-review-row className="inline-flex w-fit items-center gap-xl bg-primary p-xl">
          <div className="w-60">
            <Select size={size as SelectSize} items={ITEMS} defaultValue="a">
              <SelectTrigger aria-label={`Select ${size}`}>
                <SelectValue />
              </SelectTrigger>
            </Select>
          </div>
          <div className="w-60">
            <NativeSelect size={size} aria-label={`Native ${size}`} defaultValue="a">
              <NativeSelectOption value="a">Tiếng Việt</NativeSelectOption>
            </NativeSelect>
          </div>
        </div>
      ))}
    </main>
  )
}
