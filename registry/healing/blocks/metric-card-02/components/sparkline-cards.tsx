import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { SparkChart } from "@/registry/healing/ui/spark-chart"

// Thẻ số liệu có đường xu hướng (Figma Metric card type sparkline 19005:2849): Metric lg, vùng cao 64 trải hết bề ngang, cao 224.
// Hình là tám tháng gần nhất, điểm cuối là số đang hiện; label đọc ý chính thay cho hình.

const METRICS = [
  {
    label: "Revenue",
    value: "$48,210",
    change: "12%",
    trend: "positive",
    data: [36480, 38920, 37610, 40150, 39240, 41870, 43045, 48210],
    summary: "Revenue over 8 months, from $36,480 to $48,210",
  },
  {
    label: "Orders",
    value: "1,284",
    change: "8%",
    trend: "positive",
    data: [1012, 1068, 1041, 1120, 1096, 1146, 1189, 1284],
    summary: "Orders over 8 months, from 1,012 to 1,284",
  },
  {
    label: "Customers",
    value: "3,902",
    change: "4%",
    trend: "positive",
    data: [3104, 3190, 3286, 3371, 3468, 3602, 3752, 3902],
    summary: "Customers over 8 months, from 3,104 to 3,902",
  },
  {
    label: "Conversion",
    value: "3.2%",
    change: "0.4%",
    trend: "negative",
    data: [3.24, 3.28, 3.25, 3.3, 3.26, 3.23, 3.213, 3.2],
    summary: "Conversion over 8 months, from 3.24% to 3.2%, peak 3.3%",
  },
] as const

export function SparklineCards({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics with trend"
        className="grid gap-3xl @md:grid-cols-2 @4xl:grid-cols-4"
      >
        {METRICS.map((m) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard name={m.label} loading={loading} skeleton="h-23">
              <Metric
                size="lg"
                label={m.label}
                value={m.value}
                trend={
                  <MetricTrend
                    type="soft"
                    trend={m.trend}
                    value={m.change}
                    comparison="vs last month"
                  />
                }
              />
              <SparkChart
                data={m.data}
                label={m.summary}
                className="h-16 w-full"
              />
            </MetricCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
