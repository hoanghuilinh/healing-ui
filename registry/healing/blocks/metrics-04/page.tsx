import { MetricsCard } from "@/registry/healing/blocks/metrics-04/components/metrics-card"

// Section số liệu (Figma Metrics section type card-gray-light (default), card-brand-dark (brand)); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <MetricsCard />
      <MetricsCard theme="brand" aria-label="Metrics, brand" />
    </div>
  )
}
