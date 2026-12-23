"use client"

import { LineChart } from "@/registry/healing/ui/line-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const THIS_YEAR = [42, 45, 51, 49, 58, 64]
const LAST_YEAR = [38, 40, 41, 44, 47, 50]
const DATA = MONTHS.map((month, i) => ({
  month,
  revenue: THIS_YEAR[i],
  previous: LAST_YEAR[i],
}))

export function LineComparison() {
  return (
    <ChartCard
      title="Revenue"
      description="Thousands of dollars"
      value="$309k"
      delta={{ value: "+18.8%", direction: "up" }}
      note="vs last year"
    >
      <LineChart
        data={DATA}
        index="month"
        config={{ revenue: { label: "This year" } }}
        comparison={{ key: "previous", label: "Last year" }}
        valueFormatter={(value) => (value ? `$${value}k` : "$0")}
        label="Revenue is above last year in every month"
      />
    </ChartCard>
  )
}
