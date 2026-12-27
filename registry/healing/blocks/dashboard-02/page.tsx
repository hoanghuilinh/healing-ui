"use client"

import * as React from "react"
import ExportIcon from "@healing-icons/react/outline/export"
import PlusIcon from "@healing-icons/react/outline/plus"

import { AppShell } from "@/registry/healing/blocks/app-shell-01/components/app-shell"
import { ChartRow } from "@/registry/healing/blocks/dashboard-01/components/chart-row"
import { MetricCards } from "@/registry/healing/blocks/dashboard-01/components/metric-cards"
import { PeriodChartCard } from "@/registry/healing/blocks/dashboard-01/components/period-chart-card"
import {
  AnalyticsToolbar,
  rangeName,
} from "@/registry/healing/blocks/dashboard-02/components/analytics-toolbar"
import {
  findTraffic,
  NO_FILTERS,
} from "@/registry/healing/blocks/dashboard-02/components/traffic"
import { sameRange } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { CardMenu } from "@/registry/healing/blocks/metric-card-01/components/card-menu"
import { BarChart } from "@/registry/healing/ui/bar-chart"
import { BarList } from "@/registry/healing/ui/bar-list"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import { FunnelChart } from "@/registry/healing/ui/funnel-chart"

// Trang phân tích (Figma Dashboard page 17152:5002, type analytics): thanh lọc điều khiển mọi số và biểu đồ. Thẻ số liệu, phễu, Top pages
// theo khoảng ngày của thanh lọc; biểu đồ theo kênh có kỳ riêng.
const ACTIONS = [
  { label: "Export", icon: <ExportIcon aria-hidden /> },
  { label: "Create report", icon: <PlusIcon aria-hidden />, primary: true },
]

const number = new Intl.NumberFormat("en-US")

export default function Page() {
  const [filters, setFilters] = React.useState(NO_FILTERS)
  const traffic = findTraffic(filters)
  const period = rangeName(filters.dates)
  const clear = () => setFilters(NO_FILTERS)
  const state = traffic.visitors > 0 ? "default" : "no-results"

  return (
    <AppShell
      current="#/dashboard/analytics"
      tab="Dashboard"
      page="Analytics"
      description={`Traffic and conversion for ${period.replace("Last", "the last")}.`}
      subtitle={period}
      actions={ACTIONS}
      toolbar={
        <AnalyticsToolbar
          filters={filters}
          onFiltersChange={setFilters}
          visitors={traffic.visitors}
        />
      }
    >
      <MetricCards
        metrics={traffic.metrics}
        comparison={
          sameRange(filters.dates, NO_FILTERS.dates)
            ? "vs last month"
            : "vs last period"
        }
      />
      <PeriodChartCard
        title="Traffic by channel"
        periods={traffic.periods}
        format={(value) => number.format(value)}
        onClearFilters={clear}
      >
        {({ label, rows }) => (
          <BarChart
            type="stacked"
            label={`Visitors by channel, last ${label}`}
            data={rows}
            index="date"
            config={traffic.channels}
            showLegend
          />
        )}
      </PeriodChartCard>
      <ChartRow>
        <ChartCard
          level={2}
          title="Conversion funnel"
          description="Visitors to paid customers"
          action={<CardMenu name="Conversion funnel" size="xs" />}
          contentMinHeight={204}
          state={state}
          onClearFilters={clear}
        >
          <FunnelChart
            layout="horizontal"
            label={`Conversion funnel, ${period}`}
            data={traffic.funnel}
          />
        </ChartCard>
        <ChartCard
          level={2}
          title="Top pages"
          description="By unique visitors"
          action={<CardMenu name="Top pages" size="xs" />}
          contentMinHeight={184}
          state={state}
          onClearFilters={clear}
        >
          {/* Bấm một trang để lọc cả bảng số liệu theo trang đó. */}
          <BarList
            label={`Top pages, ${period}`}
            data={traffic.pages}
            onValueChange={({ name }) => setFilters({ ...filters, page: name })}
          />
        </ChartCard>
      </ChartRow>
    </AppShell>
  )
}
