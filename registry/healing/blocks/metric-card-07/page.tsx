import { HeroMetrics } from "@/registry/healing/blocks/metric-card-07/components/hero-metrics"

// Một số liệu chính và bốn số liệu phụ (Figma Metric card, type hero).
export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <HeroMetrics />
    </div>
  )
}
