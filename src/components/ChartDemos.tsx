"use client"

import * as React from "react"
import { DotsVerticalIcon } from "@healing-icons/react"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  AreaChart,
  type AreaChartProps,
} from "@/registry/healing/ui/area-chart"
import { BarChart, type BarChartProps } from "@/registry/healing/ui/bar-chart"
import { ComboChart } from "@/registry/healing/ui/combo-chart"
import { LineChart } from "@/registry/healing/ui/line-chart"
import type { ChartConfig } from "@/registry/healing/ui/chart"
import {
  ChartCard,
  type ChartCardState,
} from "@/registry/healing/ui/chart-card"
import {
  DonutChart,
  type DonutChartProps,
} from "@/registry/healing/ui/donut-chart"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import { SparkChart } from "@/registry/healing/ui/spark-chart"

// Số liệu cố định, cùng hình dạng với Figma, để ảnh so không đổi.
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]
const ORGANIC = [
  2890, 2756, 3322, 3470, 3475, 3129, 3490, 2903, 2643, 2837, 2954, 3239,
]
const PAID = [
  2338, 2103, 2194, 2108, 1812, 1726, 1982, 2012, 2342, 2473, 3848, 3736,
]
const REFERRAL = [
  1200, 1350, 1280, 1500, 1420, 1610, 1550, 1700, 1660, 1800, 1750, 1900,
]
const RATE = [12, 14, 11, 16, 18, 15, 19, 17, 13, 15, 21, 24]

const DATA = MONTHS.map((month, i) => ({
  month,
  organic: ORGANIC[i],
  paid: PAID[i],
  referral: REFERRAL[i],
  previous: Math.round((ORGANIC[i] ?? 0) * 0.86),
  low: i >= 9 ? (ORGANIC[i] ?? 0) - 120 * (i - 8) : undefined,
  high: i >= 9 ? (ORGANIC[i] ?? 0) + 160 * (i - 8) : undefined,
  rate: RATE[i],
}))

const CONFIG = {
  organic: { label: "Organic" },
  paid: { label: "Paid" },
  referral: { label: "Referral" },
} satisfies ChartConfig

const BASE = { data: DATA, index: "month", config: CONFIG }

export function AreaChartDemo(
  props: Pick<AreaChartProps, "type" | "fill" | "curve">
) {
  return (
    <AreaChart
      {...BASE}
      {...props}
      label="Website visits by channel, January to December"
    />
  )
}

export function LineChartDemo() {
  return (
    <LineChart
      {...BASE}
      interactiveLegend
      label="Website visits by channel, January to December"
    />
  )
}

export function LineChartMarksDemo() {
  return (
    <LineChart
      data={DATA}
      index="month"
      config={{ organic: { label: "Organic" } }}
      label="Organic visits this year and last year, with a forecast from October"
      comparison={{ key: "previous", label: "Last year" }}
      referenceLine={{ value: 3100, label: "Target" }}
      annotation={{ at: "May", label: "New site" }}
      forecast={{ from: "Oct", band: ["low", "high"] }}
      xAxisLabel="Month"
      yAxisLabel="Visits"
    />
  )
}

export function BarChartDemo(
  props: Pick<BarChartProps, "type" | "pattern" | "showDataLabels">
) {
  return (
    <BarChart
      {...BASE}
      {...props}
      label="Website visits by channel, January to December"
    />
  )
}

const COUNTRIES = [
  { country: "Vietnam", desktop: 2480, mobile: 1440 },
  { country: "Japan", desktop: 1980, mobile: 1210 },
  { country: "Germany", desktop: 1520, mobile: 990 },
  { country: "Brazil", desktop: 1240, mobile: 860 },
  { country: "Canada", desktop: 960, mobile: 640 },
  { country: "Kenya", desktop: 620, mobile: 420 },
]

export function BarChartHorizontalDemo() {
  return (
    <BarChart
      data={COUNTRIES}
      index="country"
      config={{ desktop: { label: "Desktop" }, mobile: { label: "Mobile" } }}
      layout="horizontal"
      label="Visits by country and device"
    />
  )
}

export function ComboChartDemo() {
  return (
    <ComboChart
      data={DATA}
      index="month"
      config={{
        organic: { label: "Visits" },
        rate: { label: "Conversion rate" },
      }}
      lines={["rate"]}
      axis="dual"
      yAxisLabel="Visits"
      rightAxisLabel="Conversion rate"
      lineValueFormatter={(value) => `${value}%`}
      label="Visits and conversion rate by month"
    />
  )
}

const BROWSERS = [
  { key: "chrome", value: 420 },
  { key: "safari", value: 310 },
  { key: "firefox", value: 120 },
  { key: "edge", value: 90 },
  { key: "other", value: 60 },
]
const BROWSER_CONFIG = {
  chrome: { label: "Desktop app" },
  safari: { label: "Mobile web" },
  firefox: { label: "Mobile app" },
  edge: { label: "Tablet" },
  other: { label: "Other", color: "var(--color-chart-neutral)" },
} satisfies ChartConfig

export function DonutChartDemo(
  props: Pick<
    DonutChartProps,
    "variant" | "size" | "legendPosition" | "showLegendValue" | "showDataLabels"
  >
) {
  return (
    <DonutChart
      data={BROWSERS}
      config={BROWSER_CONFIG}
      centerLabel="Total"
      centerValue="1,000"
      label="Sessions by platform: Desktop app 42%, Mobile web 31%, Mobile app 12%, Tablet 9%, Other 6%"
      {...props}
    />
  )
}

const UP = [3, 5, 4, 8, 7, 11, 13]
const DOWN = [13, 11, 12, 8, 9, 5, 3]
const FLAT = [6, 8, 6, 7, 6, 8, 7]

export function SparkChartDemo() {
  return (
    <div className="flex flex-wrap gap-3xl">
      {(["area", "line", "bar"] as const).map((type) => (
        <div key={type} className="flex flex-col gap-2xl">
          <SparkChart
            type={type}
            trend="positive"
            data={UP}
            label="Up over 7 days"
          />
          <SparkChart
            type={type}
            trend="negative"
            data={DOWN}
            label="Down over 7 days"
          />
          <SparkChart
            type={type}
            trend="neutral"
            data={FLAT}
            label="Flat over 7 days"
          />
          <SparkChart
            type={type}
            size="md"
            data={UP}
            showCurrent={type === "bar"}
            label="Up over 7 days"
          />
        </div>
      ))}
    </div>
  )
}

export function ChartCardDemo() {
  const [period, setPeriod] = React.useState("12m")
  const months = period === "12m" ? 12 : period === "6m" ? 6 : 3
  const data = DATA.slice(-months)
  const total = data.reduce(
    (sum, row) =>
      sum + (row.organic ?? 0) + (row.paid ?? 0) + (row.referral ?? 0),
    0
  )
  return (
    <ChartCard
      title="Website visits"
      description="All channels"
      value={total.toLocaleString("en-US")}
      delta={{ value: "+12.5%", direction: "up" }}
      note="vs last period"
      footer="Updated 5 minutes ago"
      period={
        <SegmentedControl
          aria-label="Period"
          size="sm"
          value={period}
          onValueChange={(value) => setPeriod(String(value))}
        >
          <SegmentedControlItem value="12m">12 months</SegmentedControlItem>
          <SegmentedControlItem value="6m">6 months</SegmentedControlItem>
          <SegmentedControlItem value="3m">3 months</SegmentedControlItem>
        </SegmentedControl>
      }
      action={
        <ButtonUtility
          accessibleLabel="More options"
          hierarchy="tertiary"
          size="xs"
          icon={<DotsVerticalIcon />}
        />
      }
    >
      <AreaChart
        data={data}
        index="month"
        config={CONFIG}
        label={`Website visits by channel, last ${months} months`}
      />
    </ChartCard>
  )
}

export function ChartCardStateDemo() {
  const [state, setState] = React.useState<ChartCardState>("error")
  const load = () => {
    setState("loading")
    window.setTimeout(() => setState("default"), 1200)
  }
  return (
    <div className="flex flex-col gap-2xl">
      <SegmentedControl
        aria-label="Card state"
        className="max-tablet:w-full max-tablet:*:min-w-0"
        value={state}
        onValueChange={(value) => setState(value as ChartCardState)}
      >
        <SegmentedControlItem value="loading">Loading</SegmentedControlItem>
        <SegmentedControlItem value="empty">Empty</SegmentedControlItem>
        <SegmentedControlItem value="error">Error</SegmentedControlItem>
        <SegmentedControlItem value="no-results">
          No results
        </SegmentedControlItem>
      </SegmentedControl>
      <ChartCard
        title="Orders"
        description="Last 12 months"
        state={state}
        onRetry={load}
        onClearFilters={load}
      >
        <BarChart
          data={DATA}
          index="month"
          config={{ organic: { label: "Orders" } }}
          label="Orders by month"
        />
      </ChartCard>
    </div>
  )
}
