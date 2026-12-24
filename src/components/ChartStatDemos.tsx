"use client"

import { BoxPlot, type BoxPlotProps } from "@/registry/healing/ui/box-plot"
import {
  CandlestickChart,
  type CandlestickChartProps,
} from "@/registry/healing/ui/candlestick-chart"
import { Histogram, type HistogramProps } from "@/registry/healing/ui/histogram"
import { WaterfallChart } from "@/registry/healing/ui/waterfall-chart"

// Demo Waterfall, Histogram, Box plot, Candlestick. Số liệu cố định để ảnh so không đổi.

const CASH = [
  { label: "Start", value: 4200, total: true },
  { label: "Sales", value: 1800 },
  { label: "Services", value: 900 },
  { label: "Refunds", value: -400 },
  { label: "COGS", value: -1500 },
  { label: "Opex", value: -1100 },
  { label: "Tax", value: -500 },
  { label: "End", total: true },
]

export function WaterfallChartDemo() {
  return (
    <WaterfallChart
      data={CASH}
      label="Cash flow this quarter. The balance falls from 4,200 to 3,400"
    />
  )
}

export function WaterfallChartSubtotalDemo() {
  return (
    <WaterfallChart
      showDataLabels
      data={[
        { label: "Revenue", value: 1200, total: true },
        { label: "COGS", value: -480 },
        { label: "Gross profit", total: true },
        { label: "Salaries", value: -310 },
        { label: "Marketing", value: -120 },
        { label: "Other", value: -45 },
        { label: "Net profit", total: true },
      ]}
      label="Profit this year. 245 of 1,200 in revenue is left as net profit"
    />
  )
}

export function WaterfallChartCostDemo() {
  return (
    <WaterfallChart
      isIncreasePositive={false}
      showConnectors={false}
      showDataLabels
      valueFormatter={(value) => (value ? `$${value}k` : "$0")}
      data={[
        { label: "Last year", value: 82, total: true },
        { label: "Hiring", value: 18 },
        { label: "Tools", value: 6 },
        { label: "Automation", value: -21 },
        { label: "Vendors", value: -9 },
        { label: "This year", total: true },
      ]}
      label="Support cost. Automation brings it down from $82k to $76k"
    />
  )
}

// 240 số đo lệch phải: đa số nhanh, vài lượt rất chậm.
const RESPONSE = Array.from({ length: 240 }, (_, i) =>
  Math.round(110 + 95 * (-Math.log(1 - (i + 0.5) / 240)) ** 0.75)
)

export function HistogramDemo(
  props: Pick<HistogramProps, "bins" | "showMean" | "chartClassName">
) {
  return (
    <Histogram
      data={RESPONSE}
      valueFormatter={(value) => `${value} ms`}
      countLabel="Requests"
      xAxisLabel="Response time"
      yAxisLabel="Requests"
      label="Response time of 240 requests. Most take 120 to 220 ms"
      {...props}
    />
  )
}

const ORDERS = [2, 4, 9, 17, 28, 41, 55, 62, 58, 46, 33, 21, 12, 6, 3].map(
  (count, i) => ({ from: 100 + i * 20, to: 120 + i * 20, count })
)

export function HistogramBinsDemo() {
  return (
    <Histogram
      data={ORDERS}
      mean={253.9}
      valueFormatter={(value) => `$${value}`}
      countLabel="Orders"
      label="Order value. Most orders are between $200 and $300"
    />
  )
}

const DELIVERY = [
  {
    region: "North",
    days: { min: 1.5, q1: 2.4, median: 3.1, q3: 4, max: 5.8, count: 480 },
  },
  {
    region: "Central",
    days: {
      min: 1.8,
      q1: 3,
      median: 3.8,
      q3: 4.7,
      max: 6.2,
      outliers: [7.4],
      count: 312,
    },
  },
  {
    region: "South",
    days: {
      min: 0.8,
      q1: 1.5,
      median: 2.2,
      q3: 3,
      max: 4.4,
      outliers: [5.6, 6.1],
      count: 640,
    },
  },
  {
    region: "Islands",
    days: {
      min: 3.2,
      q1: 4.5,
      median: 5.4,
      q3: 6.2,
      max: 7.8,
      outliers: [2.1],
      count: 58,
    },
  },
]

export function BoxPlotDemo() {
  return (
    <BoxPlot
      data={DELIVERY}
      index="region"
      config={{ days: { label: "Delivery time" } }}
      yAxisLabel="Days"
      label="Delivery time by region. South is fastest with a median of 2.2 days"
    />
  )
}

// Số thô: component tự tính tứ phân vị. Nhóm Pilot chỉ có 4 mẫu ở App nên hiện từng điểm.
const SCORES = ["Sales", "Support", "Pilot"].map((team, t) => ({
  team,
  web: Array.from(
    { length: 40 },
    (_, i) => 40 + t * 6 + ((i * 17) % 31) + (i === 7 ? 28 : 0)
  ),
  app: Array.from(
    { length: t === 2 ? 4 : 40 },
    (_, i) => 52 + t * 4 + ((i * 13) % 27)
  ),
}))

export function BoxPlotRawDemo(props: Pick<BoxPlotProps, "highlight">) {
  return (
    <BoxPlot
      data={SCORES}
      index="team"
      config={{ web: { label: "Web" }, app: { label: "App" } }}
      label="Satisfaction score by team and device. App scores higher in every team"
      {...props}
    />
  )
}

const PRICES = (
  [
    [172, 172.8, 168, 168.8, 38.4],
    [168.8, 171, 166, 167.3, 41.2],
    [167.3, 170.4, 164.8, 167.6, 43.8],
    [167.5, 169, 162.2, 165.2, 52.1],
    [165.2, 169, 164.4, 167.1, 36.7],
    [167.1, 170.2, 166.7, 167.5, 31.5],
    [167.5, 173.8, 164.6, 171.9, 68.3],
    [171.9, 174, 171.4, 173.1, 29.4],
    [173.1, 176.4, 172.6, 175.4, 33.9],
    [175.4, 178.5, 174.3, 178.4, 37.2],
    [178.4, 181.2, 176, 176.8, 44.6],
    [176.8, 178.2, 176.2, 177, 24.8],
    [177, 183, 175.1, 180.2, 61.7],
    [180.2, 186.1, 177.6, 183.6, 72.4],
    [183.6, 189, 182.3, 187.3, 58.9],
    [187.3, 188.9, 184.6, 186.9, 40.3],
    [186.9, 189.6, 186.3, 189.1, 34.1],
    [189.1, 191.8, 187.7, 188.3, 36.5],
    [188.3, 190.2, 187.9, 189.8, 26.2],
    [189.8, 190.6, 185.3, 186.7, 49.8],
  ] as const
).map(([open, high, low, close, millions], i) => ({
  // Ngày giao dịch, bỏ thứ Bảy, Chủ nhật.
  date: `Nov ${2 + Math.floor(i / 5) * 7 + (i % 5)}`,
  open,
  high,
  low,
  close,
  volume: millions * 1_000_000,
}))

export function CandlestickChartDemo(
  props: Pick<
    CandlestickChartProps,
    "upColor" | "downColor" | "referenceLine" | "annotation" | "showVolume"
  >
) {
  return (
    <CandlestickChart
      data={PRICES}
      label="Share price in November. It closes at 186.7, up from 168.8 on the first day"
      {...props}
    />
  )
}
