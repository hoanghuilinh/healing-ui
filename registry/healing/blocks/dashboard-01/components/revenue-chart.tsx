"use client"

import {
  PeriodChartCard,
  total,
} from "@/registry/healing/blocks/dashboard-01/components/period-chart-card"
import {
  PREVIOUS_30_DAYS,
  PREVIOUS_YEAR,
  REVENUE_BY_DAY,
  REVENUE_BY_MONTH,
  REVENUE_SERIES,
} from "@/registry/healing/blocks/dashboard-01/components/revenue"
import { AreaChart } from "@/registry/healing/ui/area-chart"

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
const dollars = (value: number) => money.format(value)

const PERIODS = [
  {
    label: "12 months",
    description: "Last 12 months",
    rows: REVENUE_BY_MONTH,
    previous: PREVIOUS_YEAR,
  },
  {
    label: "30 days",
    description: "Last 30 days",
    rows: REVENUE_BY_DAY,
    previous: PREVIOUS_30_DAYS,
  },
  {
    label: "7 days",
    description: "Last 7 days",
    rows: REVENUE_BY_DAY.slice(-7),
    previous: total(REVENUE_BY_DAY.slice(-14, -7)),
  },
]

/** Doanh thu theo kênh bán (Figma Chart card, Area chart default). */
export function RevenueChart() {
  return (
    <PeriodChartCard title="Revenue" periods={PERIODS} format={dollars}>
      {(period) => (
        <AreaChart
          label={`Revenue by sales channel, ${period.description.toLowerCase()}`}
          data={period.rows}
          index="date"
          config={REVENUE_SERIES}
          valueFormatter={dollars}
        />
      )}
    </PeriodChartCard>
  )
}
