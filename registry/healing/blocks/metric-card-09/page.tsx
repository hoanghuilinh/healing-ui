import { KpiCards } from "@/registry/healing/blocks/metric-card-01/components/kpi-cards"
import { SparklineCards } from "@/registry/healing/blocks/metric-card-02/components/sparkline-cards"
import { SparkBarCards } from "@/registry/healing/blocks/metric-card-03/components/spark-bar-cards"
import { GoalCards } from "@/registry/healing/blocks/metric-card-04/components/goal-cards"
import { ComparisonCard } from "@/registry/healing/blocks/metric-card-05/components/comparison-card"
import { CategoryCards } from "@/registry/healing/blocks/metric-card-06/components/category-cards"
import { HeroMetrics } from "@/registry/healing/blocks/metric-card-07/components/hero-metrics"
import { MetricTiles } from "@/registry/healing/blocks/metric-card-08/components/metric-tiles"

// Mọi kiểu thẻ số liệu lúc đang tải (Figma Metric card, state loading): khung xương cao đúng bằng thẻ có số liệu.
export default function Page() {
  return (
    <div className="flex flex-col gap-4xl bg-primary px-2xl py-5xl tablet:px-3xl">
      <KpiCards loading />
      <SparklineCards loading />
      <SparkBarCards loading />
      <GoalCards loading />
      <ComparisonCard loading />
      <CategoryCards loading />
      <HeroMetrics loading />
      <MetricTiles loading />
    </div>
  )
}
