import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { Progress } from "@/registry/healing/ui/progress"

// Thẻ số liệu so với mục tiêu (Figma Metric card type goal 19005:2975): Metric lg, Progress sm có nhãn trên, cao 188.

const METRICS = [
  {
    label: "Revenue",
    value: "$48,210",
    change: "12%",
    goal: "Goal $60,000",
    progress: 80,
  },
  {
    label: "Orders",
    value: "1,284",
    change: "8%",
    goal: "Goal 1,500",
    progress: 86,
  },
  {
    label: "New customers",
    value: "150",
    change: "8%",
    goal: "Goal 200",
    progress: 75,
  },
] as const

export function GoalCards({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Progress to monthly goals"
        className="grid gap-3xl @md:grid-cols-2 @3xl:grid-cols-3"
      >
        {METRICS.map((m) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard name={m.label} loading={loading} skeleton="h-14">
              <Metric
                size="lg"
                label={m.label}
                value={m.value}
                trend={
                  <MetricTrend
                    type="soft"
                    value={m.change}
                    comparison="vs last month"
                  />
                }
              />
              <Progress
                size="sm"
                labelPosition="top"
                label={m.goal}
                value={m.progress}
              />
            </MetricCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
