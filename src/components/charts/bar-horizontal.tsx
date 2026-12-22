"use client"

import { BarChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const DATA = [
  { page: "Home", views: 4820 },
  { page: "Pricing", views: 3160 },
  { page: "Documentation", views: 2740 },
  { page: "Blog", views: 1890 },
  { page: "Contact", views: 640 },
]

export function BarHorizontal() {
  return (
    <ChartCard title="Top pages" description="Views in the last 30 days">
      <BarChart
        layout="horizontal"
        yAxisWidth={104}
        data={DATA}
        index="page"
        config={{ views: { label: "Views" } }}
        label="Home has the most views with 4,820"
      />
    </ChartCard>
  )
}
