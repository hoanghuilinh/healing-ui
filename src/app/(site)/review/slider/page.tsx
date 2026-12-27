"use client"

import { cn } from "@/registry/healing/lib/utils"
import {
  Slider,
  type SliderSize,
  type SliderThumbStyle,
  type SliderTone,
  type SliderValueLabel,
} from "@/registry/healing/ui/slider"

import spec from "../../../../../scripts/review/slider.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/slider.json.
// Giá trị như Figma: một núm 50%, hai núm 25% và 75%; rộng 320. Hàng overlay nền tối như khung Figma.
type V = { tone: string; size: string; style: string; mode: string; label: string; ticks?: boolean; disabled?: boolean }
const PERCENT = { style: "unit", unit: "percent" } as const

export default function SliderReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className={cn("inline-flex w-fit items-center gap-4xl p-4xl", r.id === "overlay" ? "bg-inverse-solid" : "bg-primary")}
        >
          {(r.variants as V[]).map((v, i) => (
            <div key={i} className="w-80">
              <Slider
                aria-label="Mẫu"
                thumbLabels={["Thấp", "Cao"]}
                tone={v.tone as SliderTone}
                size={v.size as SliderSize}
                thumbStyle={v.style as SliderThumbStyle}
                valueLabel={v.label as SliderValueLabel}
                defaultValue={v.mode === "range" ? [25, 75] : 50}
                format={PERCENT}
                ticks={v.ticks}
                disabled={v.disabled}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
