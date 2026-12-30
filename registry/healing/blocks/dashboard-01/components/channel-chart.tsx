import { CardMenu } from "@/registry/healing/blocks/metric-card-01/components/card-menu"
import type { ChartConfig } from "@/registry/healing/ui/chart-base"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import { DonutChart } from "@/registry/healing/ui/donut-chart"

const CHANNELS = {
  direct: { label: "Direct" },
  organic: { label: "Organic search" },
  paid: { label: "Paid ads" },
  social: { label: "Social" },
  email: { label: "Email" },
  referral: { label: "Referral", color: "var(--color-chart-neutral)" },
} satisfies ChartConfig

const ORDERS = [
  { key: "direct", value: 257 },
  { key: "organic", value: 443 },
  { key: "paid", value: 129 },
  { key: "social", value: 154 },
  { key: "email", value: 231 },
  { key: "referral", value: 70 },
]

/**
 * Đơn hàng theo kênh (Figma Chart card, Donut chart md). Chú thích đặt dưới vòng: thẻ rộng 400 trừ vòng 240 chỉ còn 96 cho chú thích
 * bên phải, "Organic search" bị cắt.
 */
export function ChannelChart() {
  return (
    <ChartCard
      level={2}
      title="Sales by channel"
      description="Orders in the last 30 days"
      action={<CardMenu name="Sales by channel" size="xs" />}
    >
      <DonutChart
        size="md"
        label="Orders by channel, last 30 days"
        data={ORDERS}
        config={CHANNELS}
        centerLabel="Total"
        centerValue="1,284"
        legendPosition="bottom"
        className="mx-auto"
      />
    </ChartCard>
  )
}
