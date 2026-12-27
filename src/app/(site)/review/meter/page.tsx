"use client"

import { Meter, type MeterSize } from "@/registry/healing/ui/meter"

import spec from "../../../../../scripts/review/meter.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/meter.json.
// Giá trị đo từ vạch trong Figma: zones 78 (mục tiêu 60), single 72 (mục tiêu 85). Chữ tiếng Anh như Figma.
const ZONES = [
  { to: 40, tone: "error", label: "Poor" },
  { to: 70, tone: "warning", label: "Fair" },
  { to: 100, tone: "success", label: "Good" },
] as const

export default function MeterReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const single = r.id.startsWith("single")
        const withTarget = "props" in r
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            {r.variants.map((v, i) => (
              <Meter
                key={i}
                label="Label"
                valueText="Value"
                type={single ? "single" : "zones"}
                size={v.size as MeterSize}
                zones={ZONES}
                value={single ? 72 : 78}
                target={withTarget ? (single ? 85 : 60) : undefined}
                getAriaValueText={() => "Value"}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}
