import { MetricsCentered } from "@/registry/healing/blocks/metrics-02/components/metrics-centered"

// Section số liệu (Figma Metrics section type simple-centered-text); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <MetricsCentered />
      <MetricsCentered theme="brand" aria-label="Metrics, brand" />
    </div>
  )
}
