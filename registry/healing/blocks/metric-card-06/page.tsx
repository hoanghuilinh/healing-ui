import { CategoryCards } from "@/registry/healing/blocks/metric-card-06/components/category-cards"

// Hàng thẻ số liệu chia theo nhóm (Figma Metric card, type category).
export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <CategoryCards />
    </div>
  )
}
