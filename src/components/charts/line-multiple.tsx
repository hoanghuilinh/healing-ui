"use client"

import { LineChart } from "@/registry/healing/ui/cartesian-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const WEEKS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"]
const SIGN_UPS = [120, 134, 128, 156, 171, 165, 190, 214]
const TRIALS = [64, 70, 76, 74, 88, 97, 102, 118]
const DATA = WEEKS.map((week, i) => ({
  week,
  signUps: SIGN_UPS[i],
  trials: TRIALS[i],
}))

export function LineMultiple() {
  return (
    <ChartCard
      title="Sign-ups and trials"
      description="Select a name to hide or show its line"
    >
      <LineChart
        interactiveLegend
        curve="smooth"
        data={DATA}
        index="week"
        config={{ signUps: { label: "Sign-ups" }, trials: { label: "Trials" } }}
        label="Sign-ups and trials both grew over eight weeks"
      />
    </ChartCard>
  )
}
