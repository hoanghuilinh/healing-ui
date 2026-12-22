import { MetricsSplitImage } from "@/registry/healing/blocks/metrics-07/components/metrics-split-image"

// Section số liệu (Figma Metrics section type split-image-01); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <MetricsSplitImage />
      <MetricsSplitImage theme="brand" aria-label="Metrics, brand" />
    </div>
  )
}
