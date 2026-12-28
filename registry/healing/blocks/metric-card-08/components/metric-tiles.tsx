import CartShoppingIcon from "@healing-icons/react/outline/cart-shopping"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import PercentageIcon from "@healing-icons/react/outline/percentage"
import UsersIcon from "@healing-icons/react/outline/users"

import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

// Ô số liệu gọn cho điện thoại, thanh bên hẹp (Figma Metric card type tile 19005:3348): Card xs, Metric sm, icon ở dưới, không menu,
// cao 158. Cả ô là một liên kết: tên đọc gồm nhãn, giá trị, xu hướng.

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

export function MetricTiles({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Key metrics"
        className="grid grid-cols-2 gap-lg @2xl:grid-cols-4"
      >
        {METRICS.map(({ icon: Icon, ...m }) => (
          <li key={m.label} className="print:break-inside-avoid">
            <MetricCard
              size="xs"
              menu={false}
              interactive={!loading}
              name={m.label}
              loading={loading}
              skeleton="h-14.5"
            >
              <Metric
                size="sm"
                iconPlacement="bottom"
                icon={
                  <FeaturedIcon size="md" color="gray" type="modern">
                    <Icon />
                  </FeaturedIcon>
                }
                label={
                  <a
                    href={`#${m.label.toLowerCase()}`}
                    aria-label={`${m.label}, ${m.value}, ${m.trend === "positive" ? "up" : "down"} ${m.change} vs last month`}
                    className="outline-none after:absolute after:inset-0 after:z-1"
                  >
                    {m.label}
                  </a>
                }
                value={m.value}
                trend={
                  <MetricTrend type="soft" trend={m.trend} value={m.change} />
                }
              />
            </MetricCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
