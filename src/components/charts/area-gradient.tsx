"use client"

import { AreaChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const DATA = [1860, 2140, 1980, 2460, 2720, 3180].map((visitors, i) => ({
  month: MONTHS[i],
  visitors,
}))

export function AreaGradient() {
  return (
    <ChartCard
      title="Visitors"
      description="January to June"
      value="14,340"
      delta={{ value: "+16.9%", direction: "up" }}
      note="vs last month"
    >
      <AreaChart
        data={DATA}
        index="month"
        config={{ visitors: { label: "Visitors" } }}
        curve="smooth"
        label="Visitors rose from 1,860 in January to 3,180 in June"
      />
    </ChartCard>
  )
}
