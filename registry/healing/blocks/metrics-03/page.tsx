import { MetricsMinimal } from "@/registry/healing/blocks/metrics-03/components/metrics-minimal"

// Section số liệu (Figma Metrics section type minimal-centered-text); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <MetricsMinimal />
      <MetricsMinimal theme="brand" aria-label="Metrics, brand" />
    </div>
  )
}
