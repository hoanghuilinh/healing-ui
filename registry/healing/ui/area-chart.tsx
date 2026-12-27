"use client"

import * as React from "react"
import { Area, AreaChart as RechartsAreaChart, LabelList } from "recharts"

import { useChartText } from "@/registry/healing/lib/chart-text"
import {
  activeDot,
  axisValues,
  cartesianLayers,
  CartesianFrame,
  comparisonOf,
  CURVE,
  DIM,
  endLabel,
  loneDot,
  MARGIN,
  useSeries,
  type CartesianChartProps,
  type Comparison,
  type Curve,
} from "@/registry/healing/ui/cartesian-frame"
import { chartColor, niceAxis } from "@/registry/healing/ui/chart-base"

// Area chart theo Figma 17050:7392 (docs/mapping/chart.md).

/** Mốc của trục tỉ lệ 0 đến 100%. */
const PERCENT_TICKS = [0, 0.25, 0.5, 0.75, 1]

type AreaChartProps = CartesianChartProps & {
  /** default (mặc định) · stacked: cộng dồn · percent: tỉ lệ trên tổng 100%. */
  type?: "default" | "stacked" | "percent"
  /** gradient (mặc định) · solid 30% · none: chỉ còn nét. */
  fill?: "gradient" | "solid" | "none"
  /** linear (mặc định) · smooth: không vượt quá điểm dữ liệu · step: số liệu đổi theo bậc. */
  curve?: Curve
  /** Kỳ trước, nét đứt màu trung tính (Figma showComparison). Chỉ dùng với type default. */
  comparison?: Comparison
}

/** Biểu đồ vùng: xu hướng theo thời gian, giá trị cộng dồn. */
function AreaChart(props: AreaChartProps) {
  const {
    type = "default",
    fill = "gradient",
    curve = "linear",
    comparison,
    ...chart
  } = props
  const {
    data,
    config,
    referenceLine,
    highlight,
    showDataLabels,
    animate = false,
    label,
  } = chart
  const id = React.useId().replace(/:/g, "")
  const series = useSeries(config)
  const text = useChartText(chart)
  const extra = type === "default" ? comparisonOf(comparison, text) : undefined
  const swatch = () => "line" as const
  const ticks =
    type === "percent"
      ? PERCENT_TICKS
      : niceAxis([
          ...axisValues(data, series.visible, type === "stacked"),
          ...axisValues(data, extra ? [extra.key] : [], false),
          referenceLine?.value ?? 0,
        ])
  const layers = cartesianLayers({
    chart,
    text,
    ticks,
    swatch,
    bars: false,
    percent: type === "percent",
    extra,
  })
  // Nhiều vùng đè nhau (type default) nhạt hơn để không đục: 12%, còn lại 30% (Figma).
  const strength = type === "default" && series.keys.length > 1 ? 0.12 : 0.3
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      extra={extra}
      slot="area-chart"
    >
      <RechartsAreaChart
        data={data}
        margin={MARGIN}
        stackOffset={type === "percent" ? "expand" : undefined}
        accessibilityLayer
        aria-label={label}
      >
        <defs>
          {series.keys.map((key, i) => (
            <linearGradient
              key={key}
              id={`${id}-${i}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={chartColor(config, key)}
                stopOpacity={strength}
              />
              <stop
                offset="100%"
                stopColor={chartColor(config, key)}
                stopOpacity={0}
              />
            </linearGradient>
          ))}
        </defs>
        {layers.back}
        {series.visible.map((key) => {
          const color = chartColor(config, key)
          const dim = highlight && highlight !== key ? DIM : 1
          return (
            <Area
              key={key}
              dataKey={key}
              type={CURVE[curve]}
              stackId={type === "default" ? undefined : "stack"}
              stroke={color}
              strokeWidth={2}
              fill={
                fill === "gradient"
                  ? `url(#${id}-${series.keys.indexOf(key)})`
                  : color
              }
              fillOpacity={fill === "none" ? 0 : fill === "solid" ? 0.3 : 1}
              opacity={dim}
              dot={loneDot(data, key, color)}
              activeDot={activeDot(color)}
              isAnimationActive={animate ? "auto" : false}
            >
              {showDataLabels && (
                <LabelList
                  content={endLabel(data.length, config[key]?.label ?? key)}
                />
              )}
            </Area>
          )
        })}
        {extra && (
          <Area
            dataKey={extra.key}
            name={extra.label}
            type={CURVE[curve]}
            stroke={extra.color}
            strokeWidth={2}
            strokeDasharray="4 4"
            fill="none"
            dot={loneDot(data, extra.key, extra.color)}
            activeDot={activeDot(extra.color)}
            isAnimationActive={animate ? "auto" : false}
          />
        )}
        {layers.front}
      </RechartsAreaChart>
    </CartesianFrame>
  )
}

export { AreaChart }
export type { AreaChartProps }
