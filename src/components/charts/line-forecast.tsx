"use client"

import { LineChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const DATA = [
  { month: "Mar", users: 510 },
  { month: "Apr", users: 562 },
  { month: "May", users: 604 },
  { month: "Jun", users: 660, low: 660, high: 660 },
  { month: "Jul", users: 712, low: 680, high: 744 },
  { month: "Aug", users: 768, low: 702, high: 834 },
]

export function LineForecast() {
  return (
    <ChartCard title="Active users" description="Forecast from June">
      <LineChart
        data={DATA}
        index="month"
        config={{ users: { label: "Active users" } }}
        forecast={{ from: "Jun", band: ["low", "high"] }}
        referenceLine={{ value: 900, label: "Goal" }}
        label="Active users may reach 768 in August, below the goal of 900"
      />
    </ChartCard>
  )
}
