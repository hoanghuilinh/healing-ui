"use client"

import * as React from "react"

import { CardMenu } from "@/registry/healing/blocks/metric-card-01/components/card-menu"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"

// Thẻ biểu đồ chọn được kỳ (Figma Chart card có Segmented control): đổi kỳ thì mô tả, tổng, mức đổi và biểu đồ đổi theo. Tổng cộng
// từ chính các dòng đang vẽ nên không bao giờ lệch với biểu đồ.

export type PeriodRow = { date: string } & { [series: string]: string | number }

export type Period = {
  /** Chữ trên Segmented control. */
  label: string
  description: string
  rows: readonly PeriodRow[]
  /** Tổng của kỳ liền trước, để tính mức đổi. */
  previous: number
}

type PeriodChartCardProps = {
  title: string
  /** Ít nhất một kỳ; thẻ mở ở kỳ đầu. */
  periods: readonly Period[]
  format: (value: number) => string
  /** Lọc không còn dữ liệu: thẻ báo không có kết quả, kèm nút bỏ lọc. */
  onClearFilters?: () => void
  children: (period: Period) => React.ReactNode
}

/** Cộng mọi chuỗi của mọi dòng. */
export function total(rows: readonly PeriodRow[]) {
  return rows.reduce(
    (sum, row) =>
      Object.values(row).reduce<number>(
        (s, value) => (typeof value === "number" ? s + value : s),
        sum
      ),
    0
  )
}

export function PeriodChartCard({
  title,
  periods,
  format,
  onClearFilters,
  children,
}: PeriodChartCardProps) {
  const find = (name?: string) =>
    periods.find((p) => p.label === name) ?? periods[0]!
  const [label, setLabel] = React.useState(() => find().label)
  /** Câu đọc sau khi đổi kỳ. Đổi bộ lọc thì thanh lọc đã đọc kết quả, thẻ không đọc thêm. */
  const [spoken, setSpoken] = React.useState("")
  const period = find(label)
  const now = total(period.rows)
  const change = period.previous > 0 ? now / period.previous - 1 : 0

  function pick(next: string) {
    const chosen = find(next)
    setLabel(chosen.label)
    setSpoken(`${title}, ${chosen.label}: ${format(total(chosen.rows))}`)
  }

  return (
    <ChartCard
      level={2}
      title={title}
      description={period.description}
      period={
        <SegmentedControl
          size="sm"
          aria-label={`${title} period`}
          value={label}
          onValueChange={(value) => pick(value as string)}
        >
          {periods.map((p) => (
            <SegmentedControlItem key={p.label} value={p.label}>
              {p.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      }
      action={<CardMenu name={`${title} chart`} size="xs" />}
      value={
        <>
          {format(now)}
          <span role="status" className="sr-only">
            {spoken}
          </span>
        </>
      }
      delta={
        now > 0
          ? {
              value: `${change < 0 ? "−" : "+"}${Math.abs(change * 100).toFixed(1)}%`,
              direction: change < 0 ? "down" : "up",
            }
          : undefined
      }
      note={now > 0 ? "vs last period" : undefined}
      state={now > 0 ? "default" : "no-results"}
      onClearFilters={onClearFilters}
    >
      {children(period)}
    </ChartCard>
  )
}
