import { ChartCard } from "@/registry/healing/ui/chart-card"
import { WorldMapChart } from "@/registry/healing/ui/world-map-chart"

export function MapWorld() {
  return (
    <ChartCard title="Customers by country" description="18 countries">
      <WorldMapChart
        className="my-auto"
        data={[
          { code: "US", value: 5200 },
          { code: "VN", value: 4800 },
          { code: "JP", value: 3100 },
          { code: "DE", value: 2400 },
          { code: "GB", value: 2100 },
          { code: "FR", value: 1900 },
          { code: "AU", value: 1500 },
          { code: "CA", value: 1400 },
          { code: "SG", value: 1300 },
          { code: "KR", value: 1200 },
          { code: "BR", value: 1100 },
          { code: "IN", value: 900 },
          { code: "TH", value: 700 },
          { code: "ID", value: 600 },
          { code: "ES", value: 500 },
          { code: "PL", value: 400 },
          { code: "MX", value: 300 },
          { code: "ZA", value: 200 },
        ]}
        valueLabel="Customers"
        label="Customers by country. The United States leads with 5,200, then Vietnam with 4,800"
      />
    </ChartCard>
  )
}
