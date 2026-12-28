import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { CardTitle } from "@/registry/healing/ui/card"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

// Một thẻ so vài số liệu cùng loại (Figma Metric card type comparison 19005:3037): tiêu đề, ba Metric sm chia đều, cao 168.
// Khung hẹp hơn 540 thì xếp dọc để "vs last month" không xuống dòng.

const CHANNELS = [
  { label: "Online store", value: "$17,610", change: "16%" },
  { label: "Retail", value: "$20,310", change: "9%" },
  { label: "Wholesale", value: "$10,290", change: "12%" },
] as const

export function ComparisonCard({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container max-w-150 print:break-inside-avoid">
      <MetricCard name="Sales this month" loading={loading} skeleton="h-9">
        <CardTitle level={2} className="pe-3xl">
          Sales this month
        </CardTitle>
        <ul className="grid gap-3xl @[540px]:grid-cols-3">
          {CHANNELS.map((c) => (
            <li key={c.label} className="min-w-0">
              <Metric
                size="sm"
                label={c.label}
                value={c.value}
                trend={
                  <MetricTrend
                    type="soft"
                    value={c.change}
                    comparison="vs last month"
                  />
                }
              />
            </li>
          ))}
        </ul>
      </MetricCard>
    </div>
  )
}
