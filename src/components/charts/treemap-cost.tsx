import { ChartCard } from "@/registry/healing/ui/chart-card"
import { Treemap } from "@/registry/healing/ui/treemap"

export function TreemapCost() {
  return (
    <ChartCard title="Cost by service" description="$110k in November">
      <Treemap
        className="h-74"
        data={[
          { name: "Compute", value: 42 },
          { name: "Storage", value: 26 },
          { name: "Network", value: 14 },
          { name: "Database", value: 11 },
          { name: "Support", value: 9 },
          { name: "Logging", value: 5 },
          { name: "Backups", value: 3 },
        ]}
        valueFormatter={(value) => `$${value}k`}
        label="Cost by service. Compute and storage take 62% of $110k"
      />
    </ChartCard>
  )
}
