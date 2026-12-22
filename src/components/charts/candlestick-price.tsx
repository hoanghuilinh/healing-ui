"use client"

import { CandlestickChart } from "@/registry/healing/ui/candlestick-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"

const PRICES = [
  [142.1, 144, 141.2, 143.6],
  [143.6, 145.2, 142.8, 144.9],
  [144.9, 145.6, 142.1, 142.7],
  [142.7, 143.9, 141.5, 143.2],
  [143.2, 146.8, 143, 146.3],
  [146.3, 148.1, 145.7, 147.5],
  [147.5, 148.4, 144.9, 145.4],
  [145.4, 146.2, 143.6, 144.1],
  [144.1, 147.3, 143.8, 146.9],
  [146.9, 150.2, 146.5, 149.8],
  [149.8, 151.4, 148.9, 150.7],
  [150.7, 151, 147.8, 148.3],
  [148.3, 149.9, 147.2, 149.5],
  [149.5, 153.1, 149.1, 152.6],
  [152.6, 154, 151.3, 153.2],
] as const
// Mỗi tuần năm phiên, bắt đầu từ thứ Hai 1/12.
const DATA = PRICES.map(([open, high, low, close], i) => ({
  date: `Dec ${1 + Math.floor(i / 5) * 7 + (i % 5)}`,
  open,
  high,
  low,
  close,
}))

export function CandlestickPrice() {
  return (
    <ChartCard
      title="Share price"
      description="Daily, December 1 to 19"
      value="$153.20"
      delta={{ value: "+6.7%", direction: "up" }}
      note="since December 1"
    >
      <CandlestickChart
        data={DATA}
        valueFormatter={(value) => `$${value}`}
        label="Share price. It closes at $153.2, up from $143.6 on December 1"
      />
    </ChartCard>
  )
}
