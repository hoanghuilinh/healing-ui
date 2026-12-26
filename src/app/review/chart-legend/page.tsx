"use client"

import * as React from "react"
import { Line, LineChart } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/registry/healing/ui/chart"
import {
  ChartLegendList,
  type ChartLegendItem,
} from "@/registry/healing/ui/chart-base"
import { ScatterChart } from "@/registry/healing/ui/scatter-chart"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"

/**
 * Hàng dài hơn khung có hai nút tới lui: chú thích biểu đồ (scrollButtons) và Tabs, viết từ trái sang phải và từ phải sang trái.
 * Dùng cho tests/chart-legend.spec.ts.
 */
const NAMES = [
  "North America",
  "Latin America",
  "Western Europe",
  "Eastern Europe",
  "Middle East",
  "South Asia",
  "East Asia",
  "Oceania",
]
const ITEMS: ChartLegendItem[] = NAMES.map((label, i) => ({
  key: label,
  label,
  color: `var(--color-chart-${i + 1})`,
}))

/** Mục đầu dài hơn cả khung. */
const LONG: ChartLegendItem[] = [
  {
    key: "long",
    label:
      "Western Europe, including the United Kingdom, Ireland and the Nordic countries",
    color: "var(--color-chart-1)",
  },
  ...ITEMS.slice(0, 2),
]

function Legend({
  items = ITEMS,
  ...props
}: Partial<React.ComponentProps<typeof ChartLegendList>>) {
  const [hidden, setHidden] = React.useState<string[]>([])
  return (
    <ChartLegendList
      scrollButtons
      items={items}
      hidden={hidden}
      onToggle={(key) =>
        setHidden((now) =>
          now.includes(key) ? now.filter((k) => k !== key) : [...now, key]
        )
      }
      {...props}
    />
  )
}

function Months({ open = 1 }: { open?: number }) {
  return (
    <Tabs defaultValue={`m${open}`}>
      <TabsList aria-label="Months" type="line" scrollButtons>
        {Array.from({ length: 12 }, (_, i) => (
          <TabsTrigger key={i} value={`m${i + 1}`}>
            Month {i + 1}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={`m${open}`}>Details</TabsContent>
    </Tabs>
  )
}

const KEYS = NAMES.map((_, i) => `s${i + 1}`)
const CONFIG = Object.fromEntries(
  KEYS.map((key, i) => [key, { label: NAMES[i] }])
)
const LINES = [0, 1, 2].map((x) =>
  Object.fromEntries(KEYS.map((key, i) => [key, 4 * i + x]))
)
const POINTS = KEYS.map((key, i) => ({ group: key, x: i, y: 4 * i }))

/** Tự ghép với Recharts: chú thích lấy từ payload của Recharts. */
function Custom(props: React.ComponentProps<typeof ChartLegendContent>) {
  return (
    <ChartContainer config={CONFIG}>
      <LineChart data={LINES}>
        <ChartLegend content={<ChartLegendContent {...props} />} />
        {KEYS.map((key) => (
          <Line
            key={key}
            dataKey={key}
            stroke={`var(--color-${key})`}
            isAnimationActive={false}
          />
        ))}
      </LineChart>
    </ChartContainer>
  )
}

/** Chuỗi thêm dần trong lúc dùng: hàng đang vừa khung thì thành dài hơn khung. */
function Growing() {
  const [count, setCount] = React.useState(2)
  return (
    <div className="flex flex-col items-start gap-md">
      <button type="button" onClick={() => setCount((n) => n + 1)}>
        Add a series
      </button>
      <Legend items={ITEMS.slice(0, count)} />
    </div>
  )
}

const CASES: Record<string, React.ReactNode> = {
  buttons: <Legend />,
  text: <Legend onToggle={undefined} />,
  end: <Legend className="justify-end" />,
  fits: <Legend className="justify-end" items={ITEMS.slice(0, 2)} />,
  growing: <Growing />,
  vertical: <Legend orientation="vertical" />,
  wraps: <Legend scrollButtons={false} />,
  "long name": <Legend items={LONG} />,
  "wraps long name": <Legend scrollButtons={false} items={LONG} />,
  values: (
    <Legend
      onToggle={undefined}
      items={ITEMS.map((item, i) => ({ ...item, value: `${(i + 1) * 3}%` }))}
    />
  ),
  tabs: <Months />,
  "tabs last": <Months open={12} />,
  custom: <Custom />,
  "custom row": <Custom scrollButtons />,
  scatter: (
    <ScatterChart
      label="Points by region"
      data={POINTS}
      config={CONFIG}
      x="x"
      y="y"
      category="group"
      xAxisLabel="Rank"
      yAxisLabel="Points"
      scrollLegend
    />
  ),
}

export default function ChartLegendReview() {
  return (
    <div className="flex flex-col gap-5xl p-3xl">
      {(["ltr", "rtl"] as const).map((dir) => (
        <div key={dir} dir={dir} className="flex flex-wrap gap-5xl">
          {Object.entries(CASES).map(([name, view]) => (
            <div
              key={name}
              data-case={`${name} ${dir}`}
              className="flex w-80 max-w-full flex-col gap-md"
            >
              <p className="text-xs text-tertiary">{`${name}, ${dir}`}</p>
              {view}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
