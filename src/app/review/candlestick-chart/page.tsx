"use client"

import * as React from "react"

import { LabelsProvider } from "@/registry/healing/lib/labels"
import { LABELS_VI } from "@/registry/healing/lib/labels-vi"
import {
  CandlestickChart,
  type Candle,
  type CandlestickChartProps,
} from "@/registry/healing/ui/candlestick-chart"
import { ScatterChart } from "@/registry/healing/ui/scatter-chart"

// Trang chỉ dùng cho tests/chart.spec.ts: biểu đồ nến với số liệu thiếu, trống, chữ tiếng Việt; chiều cao tự đặt.

const DATA: readonly Candle[] = [
  { date: "Mon", open: 20, high: 24, low: 19, close: 23, volume: 1_200_000 },
  { date: "Tue", open: 23, high: 25, low: 21, close: 22, volume: 0 },
  { date: "Wed", open: 22, high: 26, low: 22, close: 25 },
  { date: "Thu", open: 25, high: 27, low: 23, close: 24, volume: 2_900_000 },
]
const PRICES = DATA.map(({ date, open, high, low, close }) => ({
  date,
  open,
  high,
  low,
  close,
}))

function Case({
  name,
  ...props
}: { name: string } & Omit<CandlestickChartProps, "label" | "name">) {
  return (
    <section aria-label={name} className="flex max-w-144 flex-col gap-md">
      <h2 className="text-sm font-semibold text-primary">{name}</h2>
      <CandlestickChart label={name} {...props} />
    </section>
  )
}

export default function Page() {
  return (
    <main className="flex flex-col gap-4xl p-4xl">
      <Case name="thiếu một phiên" data={DATA} showVolume />
      <Case name="không có số liệu" data={PRICES} showVolume />
      <Case name="không bật" data={DATA} />
      <Case
        name="bỏ trục và lưới"
        data={DATA}
        showVolume
        showYAxis={false}
        showGridLines={false}
      />
      <Case
        name="cách viết riêng"
        data={DATA}
        showVolume
        volumeFormatter={(value) => `${value / 1000}k lots`}
        yAxisWidth={80}
        chartClassName="h-80"
      />
      <section aria-label="điểm rời" className="flex max-w-144 flex-col">
        <ScatterChart
          label="điểm rời"
          data={[
            { x: 1, y: 2 },
            { x: 3, y: 4 },
          ]}
          x="x"
          y="y"
          xAxisLabel="x"
          yAxisLabel="y"
          chartClassName="h-80"
        />
      </section>
      <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
        <Case name="tiếng Việt" data={DATA} showVolume />
      </LabelsProvider>
    </main>
  )
}
