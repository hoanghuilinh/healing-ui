import { SparkBarCards } from "@/registry/healing/blocks/metric-card-03/components/spark-bar-cards"

// Hàng thẻ số liệu có cột theo tháng (Figma Metric card, type spark-bars).
export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <SparkBarCards />
    </div>
  )
}
