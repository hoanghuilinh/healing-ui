import { MetricCard } from "@/registry/healing/blocks/metric-card-01/components/metric-card"
import { OneLine } from "@/registry/healing/lib/one-line"
import { CategoryBar } from "@/registry/healing/ui/category-bar"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"

// Thẻ số liệu chia theo nhóm (Figma Metric card type category 19005:3148): Metric lg, Category bar cao 8, mỗi nhóm một dòng cao 24
// gồm chấm màu, tên, giá trị, phần trăm; cao 308. Các nhóm cộng lại đúng bằng số ở trên.

const METRICS = [
  {
    label: "Visitors",
    value: "24,830",
    change: "9%",
    split: "Visitors by channel",
    parts: [
      { name: "Direct", value: 14401, share: "58%" },
      { name: "Organic search", value: 5959, share: "24%" },
      { name: "Paid ads", value: 2980, share: "12%" },
      { name: "Referral", value: 1490, share: "6%" },
    ],
  },
  {
    label: "Revenue",
    value: "$48,210",
    change: "12%",
    split: "Revenue by region",
    currency: true,
    parts: [
      { name: "North America", value: 21695, share: "45%" },
      { name: "Europe", value: 14463, share: "30%" },
      { name: "Asia Pacific", value: 8678, share: "18%" },
      { name: "Other regions", value: 3374, share: "7%" },
    ],
  },
  {
    label: "Orders",
    value: "1,284",
    change: "8%",
    split: "Orders by status",
    parts: [
      { name: "Delivered", value: 1027, share: "80%" },
      { name: "In transit", value: 154, share: "12%" },
      { name: "Processing", value: 64, share: "5%" },
      { name: "Returned", value: 39, share: "3%" },
    ],
  },
] as const

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
] as const

export function CategoryCards({ loading = false }: { loading?: boolean }) {
  return (
    <div className="@container">
      <ul
        aria-label="Metrics by category"
        className="grid gap-3xl @2xl:grid-cols-2 @4xl:grid-cols-3"
      >
        {METRICS.map((m) => {
          const format = (value: number) =>
            `${"currency" in m ? "$" : ""}${value.toLocaleString("en-US")}`
          return (
            <li key={m.label} className="print:break-inside-avoid">
              <MetricCard name={m.label} loading={loading} skeleton="h-44">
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
                <CategoryBar
                  label={`${m.split}: ${m.parts.map((p) => `${p.name} ${p.share}`).join(", ")}`}
                  data={m.parts.map((p) => ({ key: p.name, value: p.value }))}
                  config={Object.fromEntries(
                    m.parts.map((p, i) => [
                      p.name,
                      { label: p.name, color: COLORS[i] },
                    ])
                  )}
                  showLabels={false}
                  valueFormatter={(value) => format(value)}
                />
                <ul className="flex flex-col gap-md">
                  {m.parts.map((p, i) => (
                    <li
                      key={p.name}
                      className="flex h-6 items-center gap-md text-sm"
                    >
                      <span
                        aria-hidden
                        className="ms-md size-2 shrink-0 rounded-full forced-color-adjust-none"
                        style={{ background: COLORS[i] }}
                      />
                      <OneLine className="min-w-0 flex-1 truncate text-xs text-tertiary">
                        {p.name}
                      </OneLine>
                      <span className="font-medium text-primary tabular-nums">
                        {format(p.value)}
                      </span>
                      <span className="w-10 text-end text-tertiary tabular-nums">
                        {p.share}
                      </span>
                    </li>
                  ))}
                </ul>
              </MetricCard>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
