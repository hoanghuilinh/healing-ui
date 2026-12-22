"use client"

import { BarChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const DATA = [
  { day: "Mon", orders: 86 },
  { day: "Tue", orders: 94 },
  { day: "Wed", orders: 78 },
  { day: "Thu", orders: 112 },
  { day: "Fri", orders: 138 },
  { day: "Sat", orders: 164 },
  { day: "Sun", orders: 121 },
]

export function BarDefault() {
  return (
    <ChartCard
      title="Orders by day"
      description="This week"
      value="793"
      delta={{ value: "-3.2%", direction: "down", positive: false }}
      note="vs last week"
    >
      <BarChart
        showDataLabels
        data={DATA}
        index="day"
        config={{ orders: { label: "Orders" } }}
        label="Orders by day. Saturday is highest with 164"
      />
    </ChartCard>
  )
}
