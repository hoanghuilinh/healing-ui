"use client"

import { RadioGroup } from "@base-ui/react/radio-group"

import { ColorSwatch, ColorSwatchAction, type ColorSwatchActionSize, ColorSwatchItem } from "@/registry/healing/ui/color-picker"

import spec from "../../../../../scripts/review/color-swatch.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/color-swatch.json.
// Màu utility-brand-600 như Figma. Ô chọn (ColorSwatchItem) vùng bấm 24, lề -2 để ô 20 nằm đúng chỗ như Figma.
const COLOR = "var(--color-utility-brand-600)"
const SIZE: Record<string, string> = { sm: "size-4", md: "size-5", lg: "size-6", xl: "size-7" }

export default function ColorSwatchReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.id === "size"
            ? r.variants.map((v) => <ColorSwatch key={v.size} color={COLOR} className={SIZE[v.size]} />)
            : r.id === "action"
              ? r.variants.map((v) => <ColorSwatchAction key={v.size} size={v.size as ColorSwatchActionSize} />)
              : r.variants.map((v, i) => (
                  <RadioGroup key={i} aria-label="Màu" defaultValue={v.selected === "true" ? "a" : undefined} className="flex">
                    <ColorSwatchItem value="a" color={COLOR} aria-label="Brand" className="-m-xxs" />
                  </RadioGroup>
                ))}
        </div>
      ))}
    </div>
  )
}
