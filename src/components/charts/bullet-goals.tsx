import { BulletChart } from "@/registry/healing/ui/bullet-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const GOALS = [
  { label: "On-time delivery", value: 92, target: 90 },
  { label: "First reply within an hour", value: 68, target: 85 },
  { label: "Repeat orders", value: 44, target: 60 },
  { label: "Satisfied customers", value: 88, target: 85 },
  { label: "Returns handled in 3 days", value: 71, target: 75 },
]

export function BulletGoals() {
  return (
    <ChartCard
      title="Goals this quarter"
      description="The line marks the target"
    >
      <div className="flex flex-1 flex-col justify-between gap-2xl">
        {GOALS.map((goal) => (
          <BulletChart
            key={goal.label}
            {...goal}
            ranges={[50, 75, 100]}
            valueFormatter={(value) => `${value}%`}
            valueText={`${goal.value}%, target ${goal.target}%`}
          />
        ))}
      </div>
    </ChartCard>
  )
}
