import { MetricsImageLeft } from "@/registry/healing/blocks/metrics-08/components/metrics-image-left"

// Section số liệu (Figma Metrics section type split-image-02); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <MetricsImageLeft />
      <MetricsImageLeft theme="brand" aria-label="Metrics, brand" />
    </div>
  )
}
