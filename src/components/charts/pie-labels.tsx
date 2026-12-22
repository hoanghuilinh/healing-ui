"use client"

import { DonutChart } from "@/registry/healing/ui/donut-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const DATA = [
  { key: "search", value: 420 },
  { key: "direct", value: 260 },
  { key: "social", value: 180 },
  { key: "other", value: 140 },
]
const CONFIG = {
  search: { label: "Search" },
  direct: { label: "Direct" },
  social: { label: "Social" },
  other: { label: "Other", color: "var(--color-chart-neutral)" },
}

export function PieLabels() {
  return (
    <ChartCard title="Traffic share" description="Labels on each slice">
      <DonutChart
        variant="pie"
        showDataLabels
        legendPosition="bottom"
        className="m-auto"
        data={DATA}
        config={CONFIG}
        label="Search 42%, Direct 26%, Social 18%, Other 14%"
      />
    </ChartCard>
  )
}
