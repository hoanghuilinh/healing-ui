"use client"

import { WheelPicker, WheelPickerColumn, WheelPickerLabel, type WheelPickerAlign } from "@/registry/healing/ui/wheel-picker"

import spec from "../../../../../scripts/review/wheel-picker.json"
import columns from "./columns.json"

type Col = { o?: string[]; v?: string; a?: string; label?: string }

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/wheel-picker.json; cột mẫu theo chữ trong Figma.
export default function WheelPickerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          <WheelPicker aria-label={r.label} className="w-[324px]">
            {(columns as Record<string, Col[]>)[r.id].map((c, i) =>
              c.label ? (
                <WheelPickerLabel key={i}>{c.label}</WheelPickerLabel>
              ) : (
                <WheelPickerColumn key={i} aria-label={`Cột ${i + 1}`} options={c.o!} defaultValue={c.v} align={c.a as WheelPickerAlign} />
              )
            )}
          </WheelPicker>
        </div>
      ))}
    </div>
  )
}
