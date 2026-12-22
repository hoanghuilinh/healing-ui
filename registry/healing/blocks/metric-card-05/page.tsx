import { ComparisonCard } from "@/registry/healing/blocks/metric-card-05/components/comparison-card"

// Thẻ so doanh số ba kênh (Figma Metric card, type comparison).
export default function Page() {
  return (
    <div className="flex flex-col items-center bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="w-full max-w-150">
        <ComparisonCard />
      </div>
    </div>
  )
}
