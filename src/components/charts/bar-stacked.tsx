"use client"

import { BarChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const CARD = [320, 340, 360, 390, 420, 460]
const TRANSFER = [180, 170, 190, 200, 190, 210]
const DATA = MONTHS.map((month, i) => ({
  month,
  card: CARD[i],
  transfer: TRANSFER[i],
}))

export function BarStacked() {
  return (
    <ChartCard
      title="Payments by method"
      description="Stripes tell the parts apart without color"
    >
      <BarChart
        type="stacked"
        pattern
        data={DATA}
        index="month"
        config={{
          card: { label: "Card" },
          transfer: { label: "Bank transfer" },
        }}
        label="Payments by method, January to June. Card grew each month"
      />
    </ChartCard>
  )
}
