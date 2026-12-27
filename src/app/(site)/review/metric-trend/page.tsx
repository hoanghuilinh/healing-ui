"use client"

import { MetricTrend } from "@/registry/healing/ui/metric"

import spec from "../../../../../scripts/review/metric-trend.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/metric-trend.json. Giá trị 100% như Figma.
type Trend = "positive" | "negative" | "neutral"
type Type = "arrow" | "trend" | "outline" | "soft"

export default function MetricTrendReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <MetricTrend key={i} type={v.type as Type} trend={v.trend as Trend} value="100%" />
          ))}
        </div>
      ))}
    </div>
  )
}
