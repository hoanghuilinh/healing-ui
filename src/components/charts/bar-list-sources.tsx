import { BarList } from "@/registry/healing/ui/bar-list"
import { ChartCard } from "@/registry/healing/ui/chart-card"

export function BarListSources() {
  return (
    <ChartCard title="Top sources" description="Visits in the last 30 days">
      <BarList
        label="Visits by source"
        header={["Source", "Visits"]}
        data={[
          { name: "Search", value: 8420 },
          { name: "Direct", value: 5160 },
          { name: "Newsletter", value: 3290 },
          { name: "Social", value: 2480 },
          { name: "Partners", value: 1360 },
          { name: "Documentation", value: 940 },
          { name: "Events", value: 310 },
        ]}
      />
    </ChartCard>
  )
}
