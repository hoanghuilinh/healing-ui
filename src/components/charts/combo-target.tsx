"use client"

import { ComboChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const QUARTERS = ["Q1", "Q2", "Q3", "Q4"]
const SALES = [240, 310, 290, 380]
const TARGET = [250, 280, 310, 340]
const DATA = QUARTERS.map((quarter, i) => ({
  quarter,
  sales: SALES[i],
  target: TARGET[i],
}))

export function ComboTarget() {
  return (
    <ChartCard title="Sales and target" description="Thousands of dollars">
      <ComboChart
        lines={["target"]}
        data={DATA}
        index="quarter"
        config={{ sales: { label: "Sales" }, target: { label: "Target" } }}
        label="Sales beat the target in Q2 and Q4"
      />
    </ChartCard>
  )
}
