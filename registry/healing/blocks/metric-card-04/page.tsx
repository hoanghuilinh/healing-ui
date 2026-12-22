import { GoalCards } from "@/registry/healing/blocks/metric-card-04/components/goal-cards"

// Hàng thẻ số liệu so với mục tiêu tháng (Figma Metric card, type goal).
export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <GoalCards />
    </div>
  )
}
