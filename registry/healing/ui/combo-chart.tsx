"use client"

import { Bar, Line, BarChart as RechartsBarChart, YAxis } from "recharts"

import { useChartText } from "@/registry/healing/lib/chart-text"
import {
  activeDot,
  axisDomain,
  axisValues,
  barShape,
  cartesianLayers,
  CartesianFrame,
  DIM,
  loneDot,
  MARGIN,
  SideTick,
  useSeries,
  type CartesianChartProps,
} from "@/registry/healing/ui/cartesian-frame"
import {
  chartColor,
  type ChartSwatch,
  niceAxis,
} from "@/registry/healing/ui/chart-base"

// Combo chart theo Figma 17050:9987 (docs/mapping/chart.md).

type ComboChartProps = Omit<CartesianChartProps, "yAxisLabel"> & {
  /** Khoá các chuỗi vẽ bằng đường; còn lại là cột. */
  lines: readonly string[]
  /** default (mặc định) · stacked. */
  barType?: "default" | "stacked"
} & (
    | {
        axis?: "single"
        yAxisLabel?: string
        rightAxisLabel?: never
        lineValueFormatter?: never
      }
    | {
        /** Trục phải riêng cho đường. Chỉ khi hai đại lượng khác đơn vị; bắt buộc ghi tên cả hai trục. */
        axis: "dual"
        yAxisLabel: string
        rightAxisLabel: string
        /** Đổi số của đường thành chữ, ví dụ thêm %. */
        lineValueFormatter?: (value: number) => string
      }
  )

/** Biểu đồ kết hợp cột và đường trên cùng trục danh mục. */
function ComboChart(props: ComboChartProps) {
  const {
    lines,
    barType = "default",
    axis = "single",
    rightAxisLabel,
    lineValueFormatter,
    ...chart
  } = props
  const text = useChartText(chart)
  const {
    data,
    config,
    valueFormatter = text.number,
    referenceLine,
    highlight,
    animate = false,
    label,
    showYAxis = true,
    yAxisWidth = 56,
  } = chart
  const series = useSeries(config)
  const dual = axis === "dual"
  const swatch = (key: string): ChartSwatch =>
    lines.includes(key) ? "line" : "square"
  const lineFormat = lineValueFormatter ?? valueFormatter
  const formatFor = (key: string) =>
    lines.includes(key) ? lineFormat : valueFormatter
  const barKeys = series.visible.filter((key) => !lines.includes(key))
  const lineKeys = series.visible.filter((key) => lines.includes(key))
  const ticks = niceAxis([
    ...axisValues(data, barKeys, barType === "stacked"),
    ...axisValues(data, dual ? [] : lineKeys, false),
    referenceLine?.value ?? 0,
  ])
  // Trục phải cùng số khoảng với trục trái để trùng đường lưới.
  const rightTicks = niceAxis(axisValues(data, lineKeys, false), {
    intervals: ticks.length - 1,
  })
  const layers = cartesianLayers({
    chart,
    text,
    ticks,
    swatch,
    bars: true,
    formatFor,
  })
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      rightLabel={rightAxisLabel}
      formatFor={formatFor}
      slot="combo-chart"
    >
      <RechartsBarChart
        data={data}
        margin={MARGIN}
        barCategoryGap="10%"
        barGap={2}
        accessibilityLayer
        aria-label={label}
      >
        {layers.back}
        {dual && (
          <YAxis
            yAxisId="right"
            orientation="right"
            ticks={rightTicks}
            domain={axisDomain(rightTicks)}
            width={showYAxis ? yAxisWidth : 0}
            axisLine={false}
            tickLine={false}
            interval={0}
            tick={
              showYAxis ? (
                <SideTick side="right" format={(v) => lineFormat(Number(v))} />
              ) : (
                false
              )
            }
          />
        )}
        {barKeys.map((key) => (
          <Bar
            key={key}
            dataKey={key}
            stackId={barType === "stacked" ? "stack" : undefined}
            fill={chartColor(config, key)}
            opacity={highlight && highlight !== key ? DIM : 1}
            shape={barShape({
              keys: barKeys,
              key,
              data,
              stacked: barType === "stacked",
              horizontal: false,
            })}
            isAnimationActive={animate ? "auto" : false}
          />
        ))}
        {lineKeys.map((key) => {
          const color = chartColor(config, key)
          return [
            // Viền nền 2 mỗi bên để đường tách khỏi cột phía sau.
            <Line
              key={`${key}-ring`}
              yAxisId={dual ? "right" : 0}
              dataKey={key}
              type="linear"
              stroke="var(--color-bg-primary)"
              strokeWidth={6}
              dot={loneDot(data, key, "var(--color-bg-primary)", 5)}
              activeDot={false}
              tooltipType="none"
              legendType="none"
              isAnimationActive={false}
            />,
            <Line
              key={key}
              yAxisId={dual ? "right" : 0}
              dataKey={key}
              type="linear"
              stroke={color}
              strokeWidth={2}
              opacity={highlight && highlight !== key ? DIM : 1}
              dot={loneDot(data, key, color)}
              activeDot={activeDot(color)}
              isAnimationActive={animate ? "auto" : false}
            />,
          ]
        })}
        {layers.front}
      </RechartsBarChart>
    </CartesianFrame>
  )
}

export { ComboChart }
export type { ComboChartProps }
