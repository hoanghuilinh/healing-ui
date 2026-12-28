import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { SparkChart } from "@/registry/healing/ui/spark-chart"

// Thẻ số liệu có cột theo kỳ (Figma Metric card type spark-bars 19005:2910): bảy tháng, cột cuối là tháng này tô đậm, cao 208.
// Refunds giảm là tốt, Support tickets tăng là xấu: màu theo trend, mũi tên theo direction.

const METRICS = [
  {
    label: "Orders",
    value: "1,284",
    change: "8%",
    trend: "positive",
    direction: "up",
    data: [1068, 1041, 1120, 1096, 1146, 1189, 1284],
    summary: "Orders by month: 1,284 this month, 1,189 last month",
  },
  {
    label: "New customers",
    value: "150",
    change: "8%",
    trend: "positive",
    direction: "up",
    data: [98, 104, 117, 109, 126, 139, 150],
    summary: "New customers by month: 150 this month, 139 last month",
  },
  {
    label: "Refunds",
    value: "38",
    change: "14%",
    trend: "positive",
    direction: "down",
    data: [52, 48, 51, 47, 45, 44, 38],
    summary: "Refunds by month: 38 this month, 44 last month",
  },
  {
    label: "Support tickets",
    value: "391",
    change: "8%",
    trend: "negative",
    direction: "up",
    data: [318, 342, 331, 356, 349, 362, 391],
    summary: "Support tickets by month: 391 this month, 362 last month",
  },
] as const

export function SparkBarCards({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics by month"
        className="grid gap-3xl @md:grid-cols-2 @4xl:grid-cols-4"
      >
        {METRICS.map((m) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard name={m.label} loading={loading} skeleton="h-19">
              <Metric
                size="lg"
                label={m.label}
                value={m.value}
                trend={
                  <MetricTrend
                    type="soft"
                    trend={m.trend}
                    direction={m.direction}
                    value={m.change}
                    comparison="vs last month"
                  />
                }
              />
              <SparkChart
                type="bar"
                showCurrent
                data={m.data}
                label={m.summary}
                className="h-12 w-full"
              />
            </MetricCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
