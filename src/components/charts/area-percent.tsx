"use client"

import { AreaChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const FREE = [620, 640, 610, 590, 560, 520]
const TEAM = [260, 270, 300, 330, 360, 400]
const BUSINESS = [80, 90, 110, 140, 170, 210]
const DATA = MONTHS.map((month, i) => ({
  month,
  free: FREE[i],
  team: TEAM[i],
  business: BUSINESS[i],
}))

export function AreaPercent() {
  return (
    <ChartCard title="Share of plans" description="Percent of active accounts">
      <AreaChart
        type="percent"
        fill="solid"
        data={DATA}
        index="month"
        config={{
          free: { label: "Free" },
          team: { label: "Team" },
          business: { label: "Business" },
        }}
        label="Free accounts fell from 65% to 46% while Team and Business grew"
      />
    </ChartCard>
  )
}
