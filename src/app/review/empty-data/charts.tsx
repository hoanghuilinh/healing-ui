import * as React from "react"

import { ActivityGauge } from "@/registry/healing/ui/activity-gauge"
import { AreaChart } from "@/registry/healing/ui/area-chart"
import { AudioPlayer } from "@/registry/healing/ui/audio-player"
import { BarChart } from "@/registry/healing/ui/bar-chart"
import { BarList } from "@/registry/healing/ui/bar-list"
import { BoxPlot } from "@/registry/healing/ui/box-plot"
import { BulletChart } from "@/registry/healing/ui/bullet-chart"
import { CandlestickChart } from "@/registry/healing/ui/candlestick-chart"
import { CategoryBar } from "@/registry/healing/ui/category-bar"
import { ComboChart } from "@/registry/healing/ui/combo-chart"
import { DeltaBar } from "@/registry/healing/ui/delta-bar"
import { DonutChart } from "@/registry/healing/ui/donut-chart"
import { FunnelChart } from "@/registry/healing/ui/funnel-chart"
import { CalendarHeatmap, Heatmap } from "@/registry/healing/ui/heatmap"
import { Histogram } from "@/registry/healing/ui/histogram"
import { LineChart } from "@/registry/healing/ui/line-chart"
import { Meter } from "@/registry/healing/ui/meter"
import { RadarChart } from "@/registry/healing/ui/radar-chart"
import { SankeyChart } from "@/registry/healing/ui/sankey-chart"
import { ScatterChart } from "@/registry/healing/ui/scatter-chart"
import { SparkChart } from "@/registry/healing/ui/spark-chart"
import { Tracker } from "@/registry/healing/ui/tracker"
import { Treemap } from "@/registry/healing/ui/treemap"
import { VietnamMapChart } from "@/registry/healing/ui/vietnam-map-chart"
import { VietnamProvinceMapChart } from "@/registry/healing/ui/vietnam-province-map-chart"
import { WaterfallChart } from "@/registry/healing/ui/waterfall-chart"
import { WorldMapChart } from "@/registry/healing/ui/world-map-chart"

import type { Cases } from "./cases"

const SERIES = { a: { label: "Alpha" }, b: { label: "Beta" } }
const PARTS = {
  a: { label: "Alpha" },
  b: { label: "Beta" },
  c: { label: "Gamma" },
}

type Row = { m: string; a?: number | null; b?: number | null }

/** Bảng số chung của các biểu đồ có trục. */
const ROWS: Record<string, Row[]> = {
  none: [],
  one: [{ m: "Jan", a: 12, b: 7 }],
  zero: [
    { m: "Jan", a: 0, b: 0 },
    { m: "Feb", a: 0, b: 0 },
  ],
  blank: [
    { m: "Jan", a: null, b: null },
    { m: "Feb", a: null, b: null },
  ],
  gaps: [{ m: "Jan", a: 4 }, { m: "Feb" }, { m: "Mar", b: 9 }],
  // Alpha: Jan nối Feb, còn Apr và Jun đứng một mình. Beta liền từ đầu tới May.
  lone: [
    { m: "Jan", a: 4, b: 6 },
    { m: "Feb", a: 6, b: 7 },
    { m: "Mar", a: null, b: 5 },
    { m: "Apr", a: 5, b: 4 },
    { m: "May", b: 3 },
    { m: "Jun", a: 7 },
  ],
}

const PIECES: Record<string, { key: string; value: number }[]> = {
  none: [],
  one: [{ key: "a", value: 12 }],
  zero: [
    { key: "a", value: 0 },
    { key: "b", value: 0 },
  ],
  rest: [
    { key: "a", value: 0 },
    { key: "b", value: 12 },
    { key: "c", value: 0 },
  ],
}

const NAMED: Record<string, { name: string; value: number }[]> = {
  none: [],
  one: [{ name: "Alpha", value: 12 }],
  zero: [
    { name: "Alpha", value: 0 },
    { name: "Beta", value: 0 },
  ],
}

const NUMBERS: Record<string, number[]> = {
  none: [],
  one: [12],
  zero: [0, 0, 0],
  flat: [5, 5, 5],
}

const each = <T,>(all: Record<string, T>, draw: (data: T) => React.ReactNode) =>
  Object.fromEntries(
    Object.entries(all).map(([name, data]) => [name, draw(data)])
  )

export const CHARTS: Cases = {
  "area-chart": each(ROWS, (data) => (
    <AreaChart label="Area" index="m" data={data} config={SERIES} />
  )),
  "area-chart stacked": each(ROWS, (data) => (
    <AreaChart
      label="Area"
      index="m"
      data={data}
      config={SERIES}
      type="percent"
    />
  )),
  "line-chart": each(ROWS, (data) => (
    <LineChart label="Line" index="m" data={data} config={SERIES} />
  )),
  // Kỳ so sánh là chuỗi thiếu số.
  "area-chart comparison": {
    lone: (
      <AreaChart
        label="Area"
        index="m"
        data={ROWS.lone!}
        config={{ b: SERIES.b }}
        comparison={{ key: "a" }}
      />
    ),
  },
  "line-chart comparison": {
    lone: (
      <LineChart
        label="Line"
        index="m"
        data={ROWS.lone!}
        config={{ b: SERIES.b }}
        comparison={{ key: "a" }}
      />
    ),
  },
  "bar-chart": each(ROWS, (data) => (
    <BarChart label="Bar" index="m" data={data} config={SERIES} />
  )),
  "bar-chart horizontal": each(ROWS, (data) => (
    <BarChart
      label="Bar"
      index="m"
      data={data}
      config={SERIES}
      layout="horizontal"
      type="percent"
    />
  )),
  "combo-chart": each(ROWS, (data) => (
    <ComboChart
      label="Combo"
      index="m"
      data={data}
      config={SERIES}
      lines={["b"]}
    />
  )),
  "radar-chart": each(ROWS, (data) => (
    <RadarChart label="Radar" index="m" data={data} config={SERIES} />
  )),
  "scatter-chart": each(
    {
      none: [],
      one: [{ x: 4, y: 9 }],
      zero: [{ x: 0, y: 0 }],
      blank: [{ x: null, y: null }],
    },
    (data) => (
      <ScatterChart
        label="Scatter"
        data={data}
        x="x"
        y="y"
        xAxisLabel="Price"
        yAxisLabel="Sold"
      />
    )
  ),
  "box-plot": each<{ m: string; a: number[] | null }[]>(
    {
      none: [],
      one: [{ m: "Jan", a: [3] }],
      zero: [{ m: "Jan", a: [0, 0, 0] }],
      blank: [
        { m: "Jan", a: [] },
        { m: "Feb", a: null },
      ],
    },
    (data) => (
      <BoxPlot
        label="Box"
        index="m"
        data={data}
        config={{ a: { label: "Alpha" } }}
      />
    )
  ),
  histogram: each(NUMBERS, (data) => <Histogram label="Bins" data={data} />),
  "candlestick-chart": each(
    {
      none: [],
      one: [{ date: "Nov 2", open: 5, high: 8, low: 4, close: 6 }],
      flat: [{ date: "Nov 2", open: 5, high: 5, low: 5, close: 5 }],
      zero: [{ date: "Nov 2", open: 0, high: 0, low: 0, close: 0 }],
    },
    (data) => <CandlestickChart label="Price" data={data} showVolume />
  ),
  "waterfall-chart": each(
    {
      none: [],
      one: [{ label: "Start", value: 12, total: true }],
      zero: [
        { label: "Start", value: 0, total: true },
        { label: "End", total: true },
      ],
      total: [{ label: "End", total: true }],
    },
    (data) => <WaterfallChart label="Cash" data={data} />
  ),
  "funnel-chart": each(
    {
      none: [],
      one: [{ label: "Visited", value: 12 }],
      zero: [
        { label: "Visited", value: 0 },
        { label: "Paid", value: 0 },
      ],
      stop: [
        { label: "Visited", value: 12 },
        { label: "Signed up", value: 0 },
        { label: "Paid", value: 0 },
      ],
    },
    (data) => <FunnelChart label="Funnel" data={data} />
  ),
  "funnel-chart vertical": each(
    {
      none: [],
      one: [{ label: "Visited", value: 12 }],
      zero: [
        { label: "Visited", value: 0 },
        { label: "Paid", value: 0 },
      ],
    },
    (data) => <FunnelChart label="Funnel" data={data} layout="vertical" />
  ),
  treemap: each(NAMED, (data) => <Treemap label="Budget" data={data} />),
  "sankey-chart": each(
    {
      none: { nodes: [], links: [] },
      nodes: {
        nodes: [
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
        ],
        links: [],
      },
      one: {
        nodes: [
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
        ],
        links: [{ source: "a", target: "b", value: 12 }],
      },
      zero: {
        nodes: [
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
        ],
        links: [{ source: "a", target: "b", value: 0 }],
      },
      stray: {
        nodes: [{ id: "a", label: "Alpha" }],
        links: [{ source: "a", target: "b", value: 12 }],
      },
    },
    ({ nodes, links }) => (
      <SankeyChart label="Flow" nodes={nodes} links={links} />
    )
  ),
  heatmap: each<{
    rows: string[]
    columns: string[]
    data: (number | null)[][]
  }>(
    {
      none: { rows: [], columns: [], data: [] },
      rows: { rows: ["Mon", "Tue"], columns: ["08", "09"], data: [] },
      one: { rows: ["Mon"], columns: ["08"], data: [[4]] },
      zero: { rows: ["Mon"], columns: ["08", "09"], data: [[0, 0]] },
      blank: { rows: ["Mon"], columns: ["08", "09"], data: [[null, null]] },
    },
    (all) => <Heatmap label="Visits" valueLabel="Visits" {...all} />
  ),
  "calendar-heatmap": each(
    {
      none: [],
      one: [{ date: "2026-01-05", value: 8 }],
      zero: [{ date: "2026-01-05", value: 0 }],
    },
    (data) => (
      <CalendarHeatmap label="Commits" valueLabel="Commits" data={data} />
    )
  ),
  "calendar-heatmap range": each(
    { none: [], one: [{ date: "2026-01-05", value: 8 }] },
    (data) => (
      <CalendarHeatmap
        label="Commits"
        valueLabel="Commits"
        data={data}
        from="2026-01-01"
        to="2026-02-01"
      />
    )
  ),
  "donut-chart": each(PIECES, (data) => (
    <DonutChart
      label="Sessions"
      data={data}
      config={PARTS}
      centerLabel="Total"
      centerValue="0"
      showLegendValue
      showDataLabels
    />
  )),
  "donut-chart pie": each(PIECES, (data) => (
    <DonutChart label="Sessions" data={data} config={PARTS} variant="pie" />
  )),
  "activity-gauge": each(PIECES, (data) => (
    <ActivityGauge label="Goals" data={data} config={PARTS} showLegendValue />
  )),
  "activity-gauge max": each(
    { zero: [{ key: "a", value: 0, max: 0 }] },
    (data) => (
      <ActivityGauge label="Goals" data={data} config={PARTS} showLegendValue />
    )
  ),
  "bar-list": each(NAMED, (data) => (
    <BarList label="Sources" header={["Source", "Visits"]} data={data} />
  )),
  "category-bar": each(PIECES, (data) => (
    <CategoryBar
      label="Score"
      data={data}
      config={PARTS}
      marker={{ value: 0, label: "You" }}
    />
  )),
  tracker: each(
    { none: [], one: [{ label: "Aug 20", status: "success" as const }] },
    (data) => <Tracker label="Uptime" data={data} />
  ),
  "spark-chart": each(NUMBERS, (data) => <SparkChart data={data} />),
  "spark-chart bar": each(NUMBERS, (data) => (
    <SparkChart data={data} type="bar" />
  )),
  "bullet-chart": {
    none: <BulletChart label="Revenue" value={0} target={0} />,
    ranges: <BulletChart label="Revenue" value={0} target={0} ranges={[]} />,
    plain: <BulletChart label="Revenue" value={4} target={8} ranges={[]} />,
    zero: <BulletChart label="Revenue" value={0} target={0} ranges={[0]} />,
    one: <BulletChart label="Revenue" value={4} target={8} ranges={[10]} />,
  },
  "delta-bar": {
    zero: <DeltaBar label="Change" value={0} />,
    max: <DeltaBar label="Change" value={0} max={0} />,
  },
  meter: {
    none: <Meter label="Health" value={0} zones={[]} />,
    zero: <Meter label="Health" value={0} max={0} />,
    one: (
      <Meter
        label="Health"
        value={40}
        zones={[{ to: 100, tone: "success", label: "Good" }]}
      />
    ),
    ten: <Meter label="Health" value={7} max={10} />,
    part: (
      <Meter
        label="Health"
        value={2}
        max={10}
        zones={[{ to: 5, tone: "error", label: "Poor" }]}
      />
    ),
    bar: <Meter label="Storage" shape="bar" value={0} max={0} />,
  },
  "world-map": each(
    {
      none: [],
      one: [{ code: "VN", value: 12 }],
      zero: [
        { code: "VN", value: 0 },
        { code: "JP", value: 0 },
      ],
    },
    (data) => <WorldMapChart label="Visits" valueLabel="Visits" data={data} />
  ),
  "province-map": each(
    {
      none: [],
      one: [{ code: "79", value: 12 }],
      zero: [
        { code: "79", value: 0 },
        { code: "01", value: 0 },
      ],
    },
    (data) => (
      <VietnamProvinceMapChart label="Orders" valueLabel="Orders" data={data} />
    )
  ),
  "vietnam-map": each(
    {
      none: [],
      one: [{ name: "Hà Nội", lng: 105.85, lat: 21.03, value: 12 }],
      zero: [{ name: "Hà Nội", lng: 105.85, lat: 21.03, value: 0 }],
    },
    (data) => <VietnamMapChart label="Orders" valueLabel="Orders" data={data} />
  ),
  "audio-player": {
    none: <AudioPlayer label="Weekly update" src="/none.mp3" peaks={[]} />,
    one: <AudioPlayer label="Weekly update" src="/none.mp3" peaks={[1]} />,
    zero: (
      <AudioPlayer
        label="Weekly update"
        src="/none.mp3"
        peaks={[0, 0]}
        duration={0}
      />
    ),
  },
}
