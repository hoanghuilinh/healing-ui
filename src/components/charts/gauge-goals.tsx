import { ActivityGauge } from "@/registry/healing/ui/activity-gauge"
import { ChartCard } from "@/registry/healing/ui/chart-card"

export function GaugeGoals() {
  return (
    <ChartCard title="Daily goals" description="Updated at 6 PM">
      <ActivityGauge
        size="md"
        showLegendValue
        className="m-auto"
        data={[
          { key: "move", value: 462, max: 600 },
          { key: "exercise", value: 24, max: 30 },
          { key: "stand", value: 9, max: 12 },
        ]}
        config={{
          move: { label: "Move" },
          exercise: { label: "Exercise" },
          stand: { label: "Stand" },
        }}
        valueFormatter={(value, max) => `${value} of ${max}`}
        centerLabel="Average"
        centerValue="77%"
        label="Move 462 of 600 calories, exercise 24 of 30 minutes, stand 9 of 12 hours"
      />
    </ChartCard>
  )
}
