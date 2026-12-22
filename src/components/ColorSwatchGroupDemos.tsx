"use client"

import * as React from "react"

import { LABEL_COLORS } from "@/lib/swatch-colors"
import { ColorSwatchGroup, ColorSwatchGroupItem } from "@/registry/healing/ui/color-swatch-group"

/** Màu nhãn: hiện tên màu đã chọn trong dòng gợi ý (màu không là tín hiệu duy nhất). */
export function LabelColorDemo() {
  const [value, setValue] = React.useState("blue")
  const name = LABEL_COLORS.find((c) => c.value === value)?.name
  return (
    <ColorSwatchGroup label="Màu nhãn" hint={`Đã chọn: ${name}`} value={value} onValueChange={(v) => setValue(v as string)} className="w-full max-w-80">
      {LABEL_COLORS.map((c) => (
        <ColorSwatchGroupItem key={c.value} value={c.value} name={c.name} color={`var(--color-utility-${c.value}-600)`} />
      ))}
    </ColorSwatchGroup>
  )
}
