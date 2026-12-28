import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { Button } from "@/registry/healing/ui/button"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { SparkChart } from "@/registry/healing/ui/spark-chart"

// Số liệu chính của màn hình (Figma Metric card type hero 19005:3260): Card tinted, Metric xl, vùng xu hướng, nút sang báo cáo; cao 288.
// Mỗi màn hình một thẻ hero, các số còn lại là thẻ kpi không icon xếp cạnh.

const OTHERS = [
  { label: "Orders", value: "1,284", change: "8%", trend: "positive" },
  { label: "Customers", value: "3,902", change: "4%", trend: "positive" },
  { label: "Conversion", value: "3.2%", change: "0.4%", trend: "negative" },
  {
    label: "Average order",
    value: "$37.55",
    change: "3.7%",
    trend: "positive",
  },
] as const

export function HeroMetrics({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics"
        className="grid gap-3xl @2xl:grid-cols-2 @4xl:grid-cols-3"
      >
        <li className="@2xl:col-span-2 @4xl:col-span-1 @4xl:row-span-2 print:break-inside-avoid">
          <MetricCard
            variant="tinted"
            name="Revenue"
            loading={loading}
            skeleton="h-39.5"
          >
            <Metric
              size="xl"
              label="Revenue"
              value="$48,210"
              trend={
                <MetricTrend
                  type="soft"
                  value="12%"
                  comparison="vs last month"
                />
              }
            />
            <SparkChart
              data={[36480, 38920, 37610, 40150, 39240, 41870, 43045, 48210]}
              label="Revenue over 8 months, from $36,480 to $48,210"
              className="h-16 w-full grow"
            />
            <Button size="sm" hierarchy="secondary" className="self-start">
              View report
            </Button>
          </MetricCard>
        </li>
        {OTHERS.map((m) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard name={m.label} loading={loading} skeleton="h-2">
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
            </MetricCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
