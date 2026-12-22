import { ChartCard } from "@/registry/healing/ui/chart-card"
import { Heatmap } from "@/registry/healing/ui/heatmap"

const HOURS = Array.from({ length: 12 }, (_, i) =>
  String(i * 2).padStart(2, "0")
)
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const ORDERS = [
  [4, 2, 1, 6, 18, 34, 41, 36, 32, 44, 52, 21],
  [3, 1, 2, 7, 21, 36, 44, 38, 35, 47, 55, 24],
  [4, 2, 1, 8, 20, 35, 42, 39, 33, 45, 58, 22],
  [5, 2, 2, 7, 22, 38, 46, 41, 36, 51, 61, 27],
  [6, 3, 2, 9, 24, 42, 51, 47, 45, 62, 78, 39],
  [14, 6, 3, 8, 26, 49, 63, 66, 71, 82, 96, 58],
  [18, 8, 4, 7, 23, 46, 58, 61, 64, 70, 73, 33],
]

export function HeatmapHours() {
  return (
    <ChartCard title="Orders by hour" description="Average of the last 8 weeks">
      <Heatmap
        rows={DAYS}
        columns={HOURS}
        columnLabelStep={1}
        data={ORDERS}
        valueLabel="Orders"
        label="Orders by day and hour. Saturday from 20 to 22 is busiest with 96"
      />
    </ChartCard>
  )
}
