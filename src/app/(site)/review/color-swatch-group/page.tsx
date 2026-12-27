"use client"

import { LABEL_COLORS } from "@/lib/swatch-colors"
import { ColorSwatchGroup, ColorSwatchGroupItem } from "@/registry/healing/ui/color-swatch-group"

import spec from "../../../../../scripts/review/color-swatch-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/color-swatch-group.json. Rộng 320 như Figma.
export default function ColorSwatchGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <ColorSwatchGroup
              key={v.size}
              size={v.size as "sm" | "md" | "lg"}
              label="Label"
              hint="Hint text"
              invalid={v.invalid === "true"}
              defaultValue="blue"
              className="w-80"
            >
              {LABEL_COLORS.map((c) => (
                <ColorSwatchGroupItem key={c.value} value={c.value} name={c.name} color={`var(--color-utility-${c.value}-600)`} />
              ))}
            </ColorSwatchGroup>
          ))}
        </div>
      ))}
    </div>
  )
}
