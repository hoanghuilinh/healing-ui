import { CategoryBar } from "@/registry/healing/ui/category-bar"
import type { ChartConfig } from "@/registry/healing/ui/chart-base"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const TOPICS = {
  how: { label: "How-to" },
  bugs: { label: "Bugs" },
  billing: { label: "Billing" },
  other: { label: "Other", color: "var(--color-chart-neutral)" },
} satisfies ChartConfig

const CHANNELS = [
  { name: "Email", how: 38, bugs: 27, billing: 24, other: 11 },
  { name: "Chat", how: 52, bugs: 21, billing: 15, other: 12 },
  { name: "Phone", how: 18, bugs: 24, billing: 47, other: 11 },
]

export function CategoryTopics() {
  return (
    <ChartCard title="Support topics" description="Share of tickets by channel">
      <div className="flex flex-1 flex-col justify-center gap-5xl">
        {CHANNELS.map(({ name, ...topics }) => (
          <div key={name} className="flex flex-col gap-md">
            <p className="text-sm font-medium text-secondary">{name}</p>
            <CategoryBar
              config={TOPICS}
              data={Object.entries(topics).map(([key, value]) => ({
                key,
                value,
              }))}
              valueFormatter={(value) => `${value}%`}
              showLabels={false}
              label={`${name}: how-to ${topics.how}%, bugs ${topics.bugs}%, billing ${topics.billing}%`}
              showLegend
            />
          </div>
        ))}
      </div>
    </ChartCard>
  )
}
