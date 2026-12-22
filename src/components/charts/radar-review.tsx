import { ChartCard } from "@/registry/healing/ui/chart-card"
import { RadarChart } from "@/registry/healing/ui/radar-chart"

const DATA = [
  { criteria: "Design", current: 86, previous: 71 },
  { criteria: "Speed", current: 78, previous: 64 },
  { criteria: "Stability", current: 91, previous: 83 },
  { criteria: "Support", current: 82, previous: 80 },
  { criteria: "Docs", current: 69, previous: 58 },
  { criteria: "Price", current: 74, previous: 77 },
]

export function RadarReview() {
  return (
    <ChartCard title="Customer review" description="Score out of 100">
      <RadarChart
        max={100}
        data={DATA}
        index="criteria"
        config={{
          current: { label: "Version 3" },
          previous: { label: "Version 2" },
        }}
        label="Version 3 scores higher than version 2 on everything but price"
      />
    </ChartCard>
  )
}
