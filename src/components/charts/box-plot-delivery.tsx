"use client"

import { BoxPlot } from "@/registry/healing/ui/box-plot"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const DATA = [
  { method: "Air", days: { min: 0.5, q1: 1, median: 1.4, q3: 2, max: 3.1 } },
  {
    method: "Road",
    days: { min: 1, q1: 2, median: 2.8, q3: 3.6, max: 5.6, outliers: [7.2] },
  },
  { method: "Rail", days: { min: 2, q1: 3.1, median: 4, q3: 5.2, max: 7.4 } },
  {
    method: "Sea",
    days: { min: 6, q1: 8.5, median: 10, q3: 12, max: 16, outliers: [19] },
  },
]

export function BoxPlotDelivery() {
  return (
    <ChartCard title="Delivery time" description="Days, by shipping method">
      <BoxPlot
        data={DATA}
        index="method"
        config={{ days: { label: "Delivery time" } }}
        label="Delivery time. Air is fastest with a median of 1.4 days, sea slowest with 10"
      />
    </ChartCard>
  )
}
