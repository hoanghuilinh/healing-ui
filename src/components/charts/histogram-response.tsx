"use client"

import { ChartCard } from "@/registry/healing/ui/chart-card"
import { Histogram } from "@/registry/healing/ui/histogram"

// Đếm sẵn ở máy chủ: chỉ gửi số lượng từng khoảng, không gửi mọi lượt gọi.
const BINS = [12, 48, 96, 71, 39, 21, 11, 6, 3, 1].map((count, i) => ({
  from: 80 + i * 40,
  to: 120 + i * 40,
  count,
}))

export function HistogramResponse() {
  return (
    <ChartCard
      title="Response time"
      description="308 requests in the last hour"
    >
      <Histogram
        data={BINS}
        mean={211}
        valueFormatter={(value) => `${value} ms`}
        countLabel="Requests"
        label="Response time. Most requests take 120 to 240 ms"
      />
    </ChartCard>
  )
}
