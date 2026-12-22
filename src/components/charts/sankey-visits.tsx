import { ChartCard } from "@/registry/healing/ui/chart-card"
import { SankeyChart } from "@/registry/healing/ui/sankey-chart"

export function SankeyVisits() {
  return (
    <ChartCard title="Paths to sign-up" description="Sessions this week">
      <SankeyChart
        showValues
        className="h-74"
        nodes={[
          { id: "search", label: "Search" },
          { id: "ads", label: "Ads" },
          { id: "email", label: "Email" },
          { id: "product", label: "Product page" },
          { id: "blog", label: "Blog" },
          {
            id: "signedUp",
            label: "Signed up",
            color: "var(--color-chart-positive)",
          },
          { id: "left", label: "Left", color: "var(--color-chart-neutral)" },
        ]}
        links={[
          { source: "search", target: "product", value: 320 },
          { source: "search", target: "blog", value: 260 },
          { source: "ads", target: "product", value: 210 },
          { source: "email", target: "product", value: 70 },
          { source: "email", target: "blog", value: 40 },
          { source: "product", target: "signedUp", value: 240 },
          { source: "product", target: "left", value: 360 },
          { source: "blog", target: "signedUp", value: 60 },
          { source: "blog", target: "left", value: 240 },
        ]}
        label="Paths to sign-up. The product page brings in 240 of 300 sign-ups"
      />
    </ChartCard>
  )
}
