import { ChartCard } from "@/registry/healing/ui/chart-card"
import { CalendarHeatmap } from "@/registry/healing/ui/heatmap"

// Số liệu mẫu: cuối tuần ít việc, nhiều nhất vào mùa xuân và mùa thu.
const DAYS = Array.from({ length: 365 }, (_, i) => {
  const day = new Date(Date.UTC(2025, 0, 1 + i))
  const season = 6 + Math.round(4 * Math.sin((i / 365) * 4 * Math.PI))
  const weekend = day.getUTCDay() % 6 === 0
  return {
    date: day.toISOString().slice(0, 10),
    value: weekend ? i % 3 : season + ((i * 7) % 5),
  }
})

export function HeatmapYear() {
  return (
    // Màn hình hẹp chỉ vẽ các tuần mới nhất, nên thẻ không ghi khoảng ngày.
    <ChartCard title="Tasks done" description="Weekends are quiet">
      <CalendarHeatmap
        className="m-auto"
        data={DAYS}
        valueLabel="Tasks"
        label="Tasks done on each day of 2025. Weekends are quiet"
      />
    </ChartCard>
  )
}
