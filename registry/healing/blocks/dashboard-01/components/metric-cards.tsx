import { DotsVerticalIcon } from "@healing-icons/react"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { Card, CardContent, CardCornerAction } from "@/registry/healing/ui/card"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

// Hàng thẻ số liệu của block dashboard-01 (Figma Metric card type kpi = Card outline md + Metric lg + MetricTrend soft;
// nút ba chấm ở góc). Bốn thẻ cách 20, số cột theo bề rộng vùng nội dung (thanh bên mở hay thu gọn đều đúng): từ 896 bốn cột,
// từ 448 hai cột, hẹp hơn một cột.

const METRICS = [
  { label: "Revenue", value: "$48,210", change: "12%", trend: "positive" },
  { label: "Orders", value: "1,284", change: "6%", trend: "positive" },
  { label: "Customers", value: "3,902", change: "4%", trend: "positive" },
  { label: "Conversion", value: "3.2%", change: "0.4%", trend: "negative" },
] as const

export function MetricCards() {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics"
        className="grid gap-3xl @md:grid-cols-2 @4xl:grid-cols-4"
      >
        {METRICS.map((m) => (
          <li key={m.label}>
            <Card size="md" className="h-full">
              <CardCornerAction>
                <ButtonUtility
                  size="3xs"
                  hierarchy="tertiary"
                  icon={<DotsVerticalIcon />}
                  accessibleLabel={`${m.label} options`}
                />
              </CardCornerAction>
              <CardContent>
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
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
