"use client"

import { ComboChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const VISITS = [1860, 2140, 1980, 2460, 2720, 3180]
const RATE = [2.4, 2.6, 2.5, 3.1, 3.4, 3.8]
const DATA = MONTHS.map((month, i) => ({
  month,
  visits: VISITS[i],
  rate: RATE[i],
}))

export function ComboDual() {
  return (
    <ChartCard
      title="Visits and conversion"
      description="Visits on the left, rate on the right"
    >
      <ComboChart
        axis="dual"
        lines={["rate"]}
        data={DATA}
        index="month"
        config={{
          visits: { label: "Visits" },
          rate: { label: "Conversion rate" },
        }}
        yAxisLabel="Visits"
        rightAxisLabel="Conversion rate"
        lineValueFormatter={(value) => `${value}%`}
        label="Conversion rate rose with visits, from 2.4% to 3.8%"
      />
    </ChartCard>
  )
}
