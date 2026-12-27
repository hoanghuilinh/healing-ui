"use client"

import * as React from "react"
import {
  Bar,
  CartesianGrid,
  LabelList,
  BarChart as RechartsBarChart,
  ReferenceLine,
  usePlotArea,
  XAxis,
  YAxis,
} from "recharts"

import { useChartText } from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  axisDomain,
  axisValues,
  barShape,
  cartesianLayers,
  labelWidth,
  CartesianFrame,
  DIM,
  GRID,
  HALO,
  MARGIN,
  rowNumber,
  SideTick,
  TICK,
  useSeries,
  type CartesianChartProps,
  type Datum,
  type TickProps,
} from "@/registry/healing/ui/cartesian-frame"
import { ChartTooltip, ChartTooltipContent } from "@/registry/healing/ui/chart"
import { chartColor, niceAxis, rowText } from "@/registry/healing/ui/chart-base"

// Bar chart theo Figma 17050:9018 (docs/mapping/chart.md).

/** Mốc của trục tỉ lệ 0 đến 100%. */
const PERCENT_TICKS = [0, 0.25, 0.5, 0.75, 1]

/** Nhãn số nằm ngang (cột ngang): đầu canh trái, cuối canh phải để không tràn khung. */
function ValueTick({
  x,
  index = 0,
  labels,
}: TickProps & {
  /** Nhãn của mọi mốc, theo thứ tự. */
  labels: readonly string[]
}) {
  const plot = usePlotArea()
  if (!plot) return null
  // Không đủ chỗ thì cách vài nhãn, đường lưới vẫn đủ. Nhãn đầu, cuối canh vào trong nên lấn thêm nửa nhãn.
  const slot = plot.width / Math.max(1, labels.length - 1)
  if (index % Math.ceil((labelWidth(labels) * 1.5 + 8) / slot)) return null
  return (
    <text
      className={TICK}
      x={x}
      y={plot.y + plot.height + 18}
      textAnchor={
        index === 0 ? "start" : index === labels.length - 1 ? "end" : "middle"
      }
    >
      {labels[index]}
    </text>
  )
}

/** Giá trị trên đầu cột: cột cao nhất của nhóm, hoặc tổng khi chồng. */
function barLabel({
  keys,
  key,
  data,
  stacked,
  horizontal,
  labels,
}: {
  keys: readonly string[]
  key: string
  data: readonly Datum[]
  stacked: boolean
  horizontal: boolean
  /** Nhãn của từng danh mục. */
  labels: readonly string[]
}) {
  return function BarValue(props: {
    x?: number | string
    y?: number | string
    width?: number | string
    height?: number | string
    index?: number
  }) {
    const index = props.index ?? 0
    const values = keys.map((k) => rowNumber(data[index] ?? {}, k) ?? 0)
    const top = stacked
      ? values.reduce((found, v, i) => (v ? i : found), -1)
      : values.indexOf(Math.max(...values))
    if (keys.indexOf(key) !== top) return null
    const x = Number(props.x)
    const y = Number(props.y)
    const width = Number(props.width)
    const height = Number(props.height)
    // Ô danh mục (cột chiếm 80%) hẹp hơn nhãn: cách vài nhãn để không đè nhau (Figma mobile).
    const slot = (stacked ? width : width * keys.length) * 1.25
    const step = Math.ceil((labelWidth(labels) + 4) / slot)
    if (!horizontal && index % step) return null
    return (
      <text
        x={horizontal ? x + width + 6 : x + width / 2}
        y={horizontal ? y + height / 2 : y - 6}
        dy={horizontal ? "0.355em" : undefined}
        textAnchor={horizontal ? "start" : "middle"}
        className={cn(
          HALO,
          "fill-(--color-text-secondary) text-xs font-medium"
        )}
      >
        {labels[index]}
      </text>
    )
  }
}

function Stripes({ id }: { id: string }) {
  return (
    <pattern
      id={id}
      width="5"
      height="5"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(45)"
    >
      <line
        x1="0"
        y1="0"
        x2="0"
        y2="5"
        stroke="var(--color-bg-primary)"
        strokeOpacity="0.6"
        strokeWidth="3"
      />
    </pattern>
  )
}

type BarChartProps = CartesianChartProps & {
  /** default (mặc định): cạnh nhau · stacked: chồng, hở 1 · percent: tỉ lệ 100%. */
  type?: "default" | "stacked" | "percent"
  /** Hướng của cột: vertical (mặc định) · horizontal, khi nhãn dài hoặc nhiều danh mục. */
  layout?: "vertical" | "horizontal"
  /** Sọc chéo trên chuỗi thứ hai, tư... cho người mù màu và in đen trắng (Figma showPattern). */
  pattern?: boolean
}

/** Biểu đồ cột: so độ lớn. Trục giá trị luôn bắt đầu từ 0. */
function BarChart(props: BarChartProps) {
  const {
    type = "default",
    layout = "vertical",
    pattern = false,
    ...chart
  } = props
  const text = useChartText(chart)
  const {
    data,
    index,
    config,
    highlight,
    showDataLabels,
    animate = false,
    label,
    valueFormatter = text.number,
    showXAxis = true,
    showYAxis = true,
    showGridLines = true,
    showTooltip = true,
    yAxisWidth = 88,
    referenceLine,
  } = chart
  const id = React.useId().replace(/:/g, "")
  const series = useSeries(config)
  const horizontal = layout === "horizontal"
  const stacked = type !== "default"
  const percent = type === "percent"
  const swatch = () => "square" as const
  const ticks = percent
    ? PERCENT_TICKS
    : niceAxis([
        ...axisValues(data, series.visible, stacked),
        referenceLine?.value ?? 0,
      ])
  const layers = cartesianLayers({
    chart,
    text,
    ticks,
    swatch,
    bars: true,
    percent,
  })
  // Nhãn trên cột theo valueFormatter; không có thì viết gọn 1.2K.
  const labels = data.map((row) => {
    const values = series.visible.map((key) => rowNumber(row, key) ?? 0)
    const value = stacked
      ? values.reduce((sum, v) => sum + v, 0)
      : Math.max(...values)
    return (chart.valueFormatter ?? text.compact)(value)
  })
  const bars = series.visible.map((key) => (
    <Bar
      key={key}
      dataKey={key}
      stackId={stacked ? "stack" : undefined}
      fill={chartColor(config, key)}
      opacity={highlight && highlight !== key ? DIM : 1}
      shape={barShape({
        keys: series.visible,
        key,
        data,
        stacked,
        horizontal,
        stripes:
          pattern && series.keys.indexOf(key) % 2 === 1
            ? `${id}-stripes`
            : undefined,
      })}
      isAnimationActive={animate ? "auto" : false}
    >
      {showDataLabels && !percent && (
        <LabelList
          content={barLabel({
            keys: series.visible,
            key,
            data,
            stacked,
            horizontal,
            labels,
          })}
        />
      )}
    </Bar>
  ))
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      slot="bar-chart"
    >
      <RechartsBarChart
        data={data}
        // Figma "horizontal" là cột nằm ngang; Recharts gọi là layout="vertical".
        layout={horizontal ? "vertical" : "horizontal"}
        margin={
          horizontal
            ? {
                ...MARGIN,
                top: 0,
                right: showDataLabels
                  ? Math.max(40, labelWidth(labels) + 8)
                  : 1,
              }
            : { ...MARGIN, top: showDataLabels ? 20 : 8 }
        }
        barCategoryGap="10%"
        barGap={2}
        stackOffset={percent ? "expand" : undefined}
        accessibilityLayer
        aria-label={label}
      >
        {pattern && (
          <defs>
            <Stripes id={`${id}-stripes`} />
          </defs>
        )}
        {horizontal
          ? [
              showGridLines && (
                <CartesianGrid key="grid" horizontal={false} stroke={GRID} />
              ),
              <YAxis
                key="y"
                type="category"
                dataKey={index}
                width={showYAxis ? yAxisWidth : 0}
                axisLine={false}
                tickLine={false}
                interval={0}
                tick={
                  showYAxis ? (
                    <SideTick
                      format={rowText}
                      wrap={{ width: yAxisWidth - 8, count: data.length }}
                    />
                  ) : (
                    false
                  )
                }
              />,
              <XAxis
                key="x"
                type="number"
                height={showXAxis ? 22 : 0}
                axisLine={false}
                tickLine={false}
                interval={0}
                ticks={ticks}
                domain={axisDomain(ticks)}
                tick={
                  showXAxis ? (
                    <ValueTick
                      labels={ticks.map((tick) =>
                        percent ? text.percent(tick) : valueFormatter(tick)
                      )}
                    />
                  ) : (
                    false
                  )
                }
              />,
              showTooltip && (
                <ChartTooltip
                  key="tooltip"
                  isAnimationActive={false}
                  offset={16}
                  itemSorter={(item) =>
                    series.keys.indexOf(String(item.dataKey))
                  }
                  cursor={{ fill: "var(--color-bg-tertiary)", stroke: "none" }}
                  content={
                    <ChartTooltipContent
                      indicator="square"
                      valueFormatter={(v) => valueFormatter(v)}
                    />
                  }
                />
              ),
            ]
          : layers.back}
        {bars}
        {horizontal
          ? referenceLine && (
              <ReferenceLine
                x={referenceLine.value}
                stroke="var(--color-fg-quaternary)"
                strokeDasharray="4 4"
                ifOverflow="visible"
              />
            )
          : layers.front}
      </RechartsBarChart>
    </CartesianFrame>
  )
}

export { BarChart }
export type { BarChartProps }
