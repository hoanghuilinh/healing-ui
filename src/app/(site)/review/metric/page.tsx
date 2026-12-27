"use client"

import ChartLineIcon from "@healing-icons/react/outline/chart-line"

import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

import spec from "../../../../../scripts/review/metric.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/metric.json. Khung rộng 280 như Figma.
// Figma dùng Featured icon modern gray có emoji (code không có emoji): icon ẩn trong Figma là chart-line, code dùng ChartLineIcon.
type Size = "xs" | "sm" | "md" | "lg" | "xl"
type Placement = "top" | "start" | "end" | "bottom"

export default function MetricReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Metric
              key={i}
              className="w-70"
              size={v.size as Size}
              iconPlacement={v.iconPlacement as Placement}
              label="Label"
              value="Value"
              icon={
                "props" in r
                  ? undefined
                  : (size) => (
                      <FeaturedIcon size={size} type="modern" color="gray">
                        <ChartLineIcon />
                      </FeaturedIcon>
                    )
              }
              trend={<MetricTrend type="soft" value="100%" comparison="vs last month" />}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
