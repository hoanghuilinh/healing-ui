import {
  ActivityGauge,
  type ActivityGaugeProps,
} from "@/registry/healing/ui/activity-gauge"
import type { ChartConfig } from "@/registry/healing/ui/chart"
import { CHART_LABELS_VI } from "@/registry/healing/ui/chart-labels"
import {
  FunnelChart,
  type FunnelChartProps,
} from "@/registry/healing/ui/funnel-chart"
import {
  CalendarHeatmap,
  Heatmap,
  type CalendarHeatmapProps,
} from "@/registry/healing/ui/heatmap"
import {
  RadarChart,
  type RadarChartProps,
} from "@/registry/healing/ui/radar-chart"
import {
  SankeyChart,
  type SankeyChartProps,
} from "@/registry/healing/ui/sankey-chart"
import {
  ScatterChart,
  type ScatterChartProps,
} from "@/registry/healing/ui/scatter-chart"
import { Treemap } from "@/registry/healing/ui/treemap"

// Demo Scatter, Radar, Activity gauge, Heatmap, Treemap, Funnel, Sankey. Chạy ở Server Component như trong app.

const PLANS = {
  basic: { label: "Basic" },
  plus: { label: "Plus" },
  pro: { label: "Pro" },
} satisfies ChartConfig

const PRODUCTS = Array.from({ length: 45 }, (_, i) => {
  const tier = i % 3
  const price = 8 + ((i * 37) % 88)
  return {
    name: `Product ${i + 1}`,
    plan: ["basic", "plus", "pro"][tier],
    price,
    sales: Math.round(300 + price * (16 + tier * 9) + ((i * 53) % 400)),
    stock: 4 + ((i * 29) % 90),
  }
})

export function ScatterChartDemo(
  props: Pick<ScatterChartProps, "size" | "sizeLabel" | "highlight">
) {
  return (
    <ScatterChart
      data={PRODUCTS}
      x="price"
      y="sales"
      name="name"
      category="plan"
      config={PLANS}
      xAxisLabel="Price"
      yAxisLabel="Units sold"
      valueFormatter={{ x: (value) => `$${value}` }}
      label="Price and units sold of 45 products. Dearer products sell more, most of all in Pro"
      {...props}
    />
  )
}

const REVIEW = [
  { criteria: "Quality", ours: 88, rival: 72 },
  { criteria: "Speed", ours: 74, rival: 86 },
  { criteria: "Support", ours: 92, rival: 64 },
  { criteria: "Price", ours: 61, rival: 80 },
  { criteria: "Security", ours: 85, rival: 78 },
  { criteria: "Ease of use", ours: 79, rival: 70 },
]

export function RadarChartDemo(
  props: Pick<RadarChartProps, "legendPosition" | "showTickLabels">
) {
  return (
    <RadarChart
      data={REVIEW}
      index="criteria"
      config={{
        ours: { label: "Our app" },
        rival: { label: "Market average" },
      }}
      max={100}
      label="Review score by criteria. We lead on support and trail on price"
      {...props}
    />
  )
}

export function RadarChartSingleDemo() {
  return (
    <RadarChart
      data={REVIEW}
      index="criteria"
      config={{ ours: { label: "Our app" } }}
      max={100}
      label="Our review score by criteria. Support is highest with 92"
    />
  )
}

export function ActivityGaugeDemo(
  props: Pick<ActivityGaugeProps, "size" | "legendPosition" | "showLegendValue">
) {
  return (
    <ActivityGauge
      data={[
        { key: "move", value: 420, max: 500 },
        { key: "exercise", value: 21, max: 30 },
        { key: "stand", value: 7, max: 12 },
      ]}
      config={{
        move: { label: "Move" },
        exercise: { label: "Exercise" },
        stand: { label: "Stand" },
      }}
      centerLabel="Today"
      centerValue="71%"
      label="Daily goals: move 84%, exercise 70%, stand 58%"
      {...props}
    />
  )
}

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"))
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const VISITS = WEEK.map((_, d) =>
  HOURS.map((_, h) => {
    if (d === 6 && h === 3) return null
    const work = h >= 9 && h <= 18
    return work
      ? (d > 4 ? 30 : 60) + ((d * 7 + h * 11) % 40)
      : 8 + ((d * 5 + h * 3) % 12)
  })
)

export function HeatmapDemo() {
  return (
    <Heatmap
      rows={WEEK}
      columns={HOURS}
      data={VISITS}
      valueLabel="Visits"
      label="Visits by weekday and hour. Weekdays from 9 to 18 are busiest"
    />
  )
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const CHANGE = [
  [12, 8, 4, -3, -6, 5],
  [-4, -9, -14, -8, 2, 6],
  [3, 6, 11, 15, 18, 20],
  [-12, -16, -20, -11, -7, -2],
]

export function HeatmapDivergingDemo() {
  return (
    <Heatmap
      rows={["North", "Central", "South", "Islands"]}
      columns={MONTHS}
      data={CHANGE}
      scale="diverging"
      valueLabel="Change"
      valueFormatter={(value) =>
        `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value)}%`
      }
      labels={{ less: "Down", more: "Up" }}
      label="Change in orders on last year. South grows every month, Islands fall"
    />
  )
}

// 26 tuần, ngày cuối tuần ít việc hơn.
const COMMITS = Array.from({ length: 182 }, (_, i) => {
  const day = new Date(Date.UTC(2026, 0, 1 + i))
  const weekend = day.getUTCDay() % 6 === 0
  return {
    date: day.toISOString().slice(0, 10),
    value: weekend ? (i * 5) % 4 : 3 + ((i * 37) % 18),
  }
}).filter((day) => day.value > 0)

export function CalendarHeatmapDemo(
  props: Pick<CalendarHeatmapProps, "weekStartsOn" | "locale">
) {
  const vietnamese = props.locale === "vi-VN"
  return (
    <CalendarHeatmap
      data={COMMITS}
      from="2026-01-01"
      to="2026-07-01"
      valueLabel={vietnamese ? "Thay đổi" : "Commits"}
      labels={vietnamese ? CHART_LABELS_VI : undefined}
      label={
        vietnamese
          ? "Số thay đổi mỗi ngày, nửa đầu 2026. Cuối tuần gần như không có"
          : "Commits per day in the first half of 2026. Weekends are quiet"
      }
      {...props}
    />
  )
}

const BUDGET = [
  { name: "Engineering", value: 32 },
  { name: "Marketing", value: 21 },
  { name: "Sales", value: 15 },
  { name: "Operations", value: 11 },
  { name: "Support", value: 8 },
  { name: "Design", value: 6 },
  { name: "Legal", value: 4 },
  { name: "Other", value: 3, color: "var(--color-chart-neutral)" },
]

export function TreemapDemo() {
  return (
    <Treemap
      data={BUDGET}
      valueFormatter={(value) => `${value}%`}
      label="Budget by team. Engineering and marketing take more than half"
    />
  )
}

const FOLDERS = [
  { name: "Photos", value: 128 },
  { name: "Videos", value: 96 },
  { name: "Projects", value: 54 },
  { name: "Backups", value: 41 },
  { name: "Music", value: 22 },
  { name: "Documents", value: 12 },
  { name: "Mail", value: 6 },
]

export function TreemapSequentialDemo() {
  return (
    <Treemap
      data={FOLDERS}
      colorScale="sequential"
      valueFormatter={(value) => `${value} GB`}
      label="Storage by folder. Photos and videos take 62% of 359 GB"
    />
  )
}

const SIGNUP = [
  { label: "Visited", value: 12840 },
  { label: "Signed up", value: 5010 },
  { label: "Activated", value: 2310 },
  { label: "Paid", value: 968 },
  { label: "Retained", value: 630 },
]

export function FunnelChartDemo(
  props: Pick<FunnelChartProps, "layout" | "showConversion" | "className">
) {
  return (
    <FunnelChart
      data={SIGNUP}
      label="From visit to paid plan. The largest drop is between visit and sign up"
      {...props}
    />
  )
}

export function FunnelChartProblemDemo() {
  return (
    <FunnelChart
      layout="horizontal"
      data={SIGNUP.map((step) =>
        step.label === "Paid"
          ? { ...step, color: "var(--color-chart-negative)" }
          : step
      )}
      label="From visit to paid plan. Only 42% of active users pay"
      className="max-w-150"
    />
  )
}

const NODES = [
  { id: "organic", label: "Organic search" },
  { id: "ads", label: "Paid ads" },
  { id: "social", label: "Social" },
  { id: "email", label: "Email" },
  { id: "home", label: "Home" },
  { id: "product", label: "Product" },
  { id: "blog", label: "Blog" },
  { id: "signup", label: "Signed up", color: "var(--color-chart-positive)" },
  { id: "left", label: "Left", color: "var(--color-chart-neutral)" },
]
const LINKS = (
  [
    ["organic", "home", 180],
    ["organic", "blog", 220],
    ["organic", "product", 80],
    ["ads", "product", 210],
    ["ads", "home", 60],
    ["social", "blog", 90],
    ["social", "home", 70],
    ["email", "product", 90],
    ["home", "signup", 120],
    ["home", "left", 190],
    ["product", "signup", 230],
    ["product", "left", 150],
    ["blog", "signup", 60],
    ["blog", "left", 250],
  ] as const
).map(([source, target, value]) => ({ source, target, value }))

export function SankeyChartDemo(
  props: Pick<SankeyChartProps, "sortOrder" | "showValues">
) {
  return (
    <SankeyChart
      nodes={NODES}
      links={LINKS}
      label="From source to sign up. Product pages bring in most of the sign ups"
      {...props}
    />
  )
}
