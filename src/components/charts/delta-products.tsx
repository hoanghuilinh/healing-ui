import { ChartCard } from "@/registry/healing/ui/chart-card"
import { DeltaBar } from "@/registry/healing/ui/delta-bar"

const CHANGE = [
  { name: "Shoes", value: 24 },
  { name: "Shirts", value: 18 },
  { name: "Jackets", value: 9 },
  { name: "Hats", value: 3 },
  { name: "Socks", value: -2 },
  { name: "Bags", value: -6 },
  { name: "Watches", value: -12 },
]

export function DeltaProducts() {
  return (
    <ChartCard title="Sales by product" description="Change from last month">
      <ul className="flex flex-1 flex-col justify-between gap-md text-sm">
        {CHANGE.map(({ name, value }) => (
          <li key={name} className="flex items-center gap-xl">
            <span className="w-20 shrink-0 text-secondary">{name}</span>
            {/* Cùng một max ở mọi hàng thì mới so được độ dài. */}
            <DeltaBar value={value} max={25} />
            <span className="w-12 shrink-0 text-end font-medium text-primary tabular-nums">
              {value > 0 ? "+" : "−"}
              {Math.abs(value)}%
            </span>
          </li>
        ))}
      </ul>
    </ChartCard>
  )
}
