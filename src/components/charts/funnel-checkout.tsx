import { ChartCard } from "@/registry/healing/ui/chart-card"
import { FunnelChart } from "@/registry/healing/ui/funnel-chart"

export function FunnelCheckout() {
  return (
    <ChartCard title="Checkout" description="From product page to order">
      <FunnelChart
        data={[
          { label: "Viewed product", value: 8200 },
          { label: "Added to cart", value: 2460 },
          { label: "Checkout", value: 1310 },
          { label: "Paid", value: 920 },
        ]}
        label="Checkout. 11% of product views end in an order"
      />
    </ChartCard>
  )
}
