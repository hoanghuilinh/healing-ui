import CartShoppingIcon from "@healing-icons/react/outline/cart-shopping"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import PercentageIcon from "@healing-icons/react/outline/percentage"
import UsersIcon from "@healing-icons/react/outline/users"

import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

// Thẻ số liệu cơ bản (Figma Metric card type kpi 19005:2788): Metric lg có Featured icon lg ở trên, xu hướng soft, cao 200.

const METRICS = [
  {
    label: "Revenue",
    value: "$48,210",
    change: "12%",
    trend: "positive",
    icon: CircleDollarIcon,
  },
  {
    label: "Orders",
    value: "1,284",
    change: "8%",
    trend: "positive",
    icon: CartShoppingIcon,
  },
  {
    label: "Customers",
    value: "3,902",
    change: "4%",
    trend: "positive",
    icon: UsersIcon,
  },
  {
    label: "Conversion",
    value: "3.2%",
    change: "0.4%",
    trend: "negative",
    icon: PercentageIcon,
  },
] as const

export function KpiCards({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics"
        className="grid gap-3xl @md:grid-cols-2 @4xl:grid-cols-4"
      >
        {METRICS.map(({ icon: Icon, ...m }) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard name={m.label} loading={loading} skeleton="h-17">
              <Metric
                size="lg"
                icon={
                  <FeaturedIcon size="lg" color="gray" type="modern">
                    <Icon />
                  </FeaturedIcon>
                }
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
