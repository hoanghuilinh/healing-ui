"use client"

import { AreaChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const DESKTOP = [1260, 1420, 1310, 1580, 1720, 1960]
const MOBILE = [600, 720, 670, 880, 1000, 1220]
const DATA = MONTHS.map((month, i) => ({
  month,
  desktop: DESKTOP[i],
  mobile: MOBILE[i],
}))

export function AreaStacked() {
  return (
    <ChartCard
      title="Visitors by device"
      description="Desktop and mobile, added up"
    >
      <AreaChart
        type="stacked"
        fill="solid"
        data={DATA}
        index="month"
        config={{ desktop: { label: "Desktop" }, mobile: { label: "Mobile" } }}
        label="Visitors by device, January to June. Desktop leads every month"
      />
    </ChartCard>
  )
}
