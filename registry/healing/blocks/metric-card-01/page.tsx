import { KpiCards } from "@/registry/healing/blocks/metric-card-01/components/kpi-cards"

// Hàng thẻ số liệu có icon (Figma Metric card, type kpi).
export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <KpiCards />
    </div>
  )
}
