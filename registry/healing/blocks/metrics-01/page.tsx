import { MetricsSection } from "@/registry/healing/blocks/metrics-01/components/metrics-section"

// Section số liệu nổi bật (Figma Metrics section type simple-accent-line), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <MetricsSection aria-label="Build something great" />
      <MetricsSection theme="brand" aria-label="Build something great, brand" />
    </div>
  )
}
