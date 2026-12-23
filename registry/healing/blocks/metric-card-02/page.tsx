import { SparklineCards } from "@/registry/healing/blocks/metric-card-02/components/sparkline-cards"

// Hàng thẻ số liệu có đường xu hướng (Figma Metric card, type sparkline).
export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <SparklineCards />
    </div>
  )
}
