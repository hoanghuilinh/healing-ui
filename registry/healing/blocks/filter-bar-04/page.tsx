import type { FilterRule } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { AdvancedFilterBar } from "@/registry/healing/blocks/filter-bar-03/components/advanced-filter-bar"

const RULES: readonly FilterRule[] = [
  { id: 1, field: "total", operator: "at least", values: ["300"] },
  { id: 2, field: "total", operator: "at most", values: ["2000"] },
  {
    id: 3,
    field: "status",
    operator: "is any of",
    values: ["Paid", "Refunded"],
  },
]

export default function Page() {
  return (
    <div className="min-h-[640px] bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="mx-auto max-w-304">
        <AdvancedFilterBar defaultRules={RULES} />
      </div>
    </div>
  )
}
