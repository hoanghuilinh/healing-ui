"use client"

import { ChartCard } from "@/registry/healing/ui/chart-card"
import { WaterfallChart } from "@/registry/healing/ui/waterfall-chart"

export function WaterfallCash() {
  return (
    <ChartCard
      title="Cash flow"
      description="This quarter"
      value="$505k"
      delta={{ value: "+$25k", direction: "up" }}
      note="since October"
    >
      <WaterfallChart
        showDataLabels
        data={[
          { label: "October", value: 480, total: true },
          { label: "Sales", value: 220 },
          { label: "Services", value: 90 },
          { label: "Salaries", value: -180 },
          { label: "Rent", value: -45 },
          { label: "Tax", value: -60 },
          { label: "December", total: true },
        ]}
        valueFormatter={(value) => (value ? `$${value}k` : "$0")}
        label="Cash flow this quarter. The balance grows from $480k to $505k"
      />
    </ChartCard>
  )
}
