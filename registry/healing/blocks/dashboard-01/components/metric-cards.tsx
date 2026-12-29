import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

// Hàng thẻ số liệu (Figma Metric card type kpi). Số cột theo bề rộng vùng nội dung, thanh bên mở hay thu gọn đều đúng: từ 896 bốn
// cột, hẹp hơn hai cột. Dưới 448 (điện thoại) thành ô 2 × 2 của type tile: đệm 12, số cỡ sm, câu so sánh chỉ còn cho trình đọc màn hình.

export type DashboardMetric = {
  label: string
  value: string
  /** Để trống khi không có kỳ trước để so. */
  change?: string
  /** negative: tệ hơn kỳ trước. */
  trend?: "positive" | "negative"
  /** Mặc định theo trend; đặt "down" khi giảm là tốt (tỉ lệ thoát). */
  direction?: "up" | "down"
}

type MetricCardsProps = {
  metrics: readonly DashboardMetric[]
  comparison?: string
}

export function MetricCards({
  metrics,
  comparison = "vs last month",
}: MetricCardsProps) {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics"
        className="grid grid-cols-2 gap-lg @md:gap-3xl @4xl:grid-cols-4"
      >
        {metrics.map((m) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard
              name={m.label}
              className="@max-md:rounded-lg @max-md:[--card-pad:12px]"
            >
              <Metric
                size="lg"
                label={m.label}
                value={m.value}
                trend={
                  m.change ? (
                    <MetricTrend
                      type="soft"
                      value={m.change}
                      trend={m.trend}
                      direction={m.direction}
                      comparison={
                        <span className="@max-md:sr-only">{comparison}</span>
                      }
                    />
                  ) : (
                    <span className="text-sm leading-6 text-tertiary">
                      No data
                    </span>
                  )
                }
                className="@max-md:[&_[data-slot=metric-label]]:text-sm @max-md:[&_[data-slot=metric-value]]:text-xl"
              />
            </MetricCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
