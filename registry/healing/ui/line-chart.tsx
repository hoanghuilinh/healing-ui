"use client"

import { Area, ComposedChart, LabelList, Line, ReferenceArea } from "recharts"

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
  rowNumber,
  useSeries,
  type CartesianChartProps,
  type Comparison,
  type Curve,
  type Datum,
} from "@/registry/healing/ui/cartesian-frame"
import { chartColor, niceAxis, rowText } from "@/registry/healing/ui/chart-base"

// Line chart theo Figma 17050:7631 (docs/mapping/chart.md).

type LineChartProps = CartesianChartProps & {
  curve?: Curve
  comparison?: Comparison
  /** Vùng dự báo từ một điểm tới cuối (Figma showForecast). band: khoá của cận dưới và cận trên, tô chart-1 15%. */
  forecast?: {
    from: string | number
    label?: string
    band?: readonly [low: string, high: string]
  }
}

/** Biểu đồ đường: so nhiều chuỗi theo thời gian. Dữ liệu thiếu để trống, không nối. */
function LineChart(props: LineChartProps) {
  const { curve = "linear", comparison, forecast, ...chart } = props
  const {
    data,
    index,
    config,
    referenceLine,
    highlight,
    showDataLabels,
    animate = false,
    label,
  } = chart
  const series = useSeries(config)
  const text = useChartText(chart)
  const extra = comparisonOf(comparison, text)
  const swatch = () => "line" as const
  const band = forecast?.band
  const ticks = niceAxis([
    ...axisValues(
      data,
      [...series.visible, ...(extra ? [extra.key] : []), ...(band ?? [])],
      false
    ),
    referenceLine?.value ?? 0,
  ])
  const layers = cartesianLayers({
    chart,
    text,
    ticks,
    swatch,
    bars: false,
    extra,
  })
  const last = data[data.length - 1]
  const first = series.keys[0]
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      extra={extra}
      slot="line-chart"
    >
      <ComposedChart
        data={data}
        margin={MARGIN}
        accessibilityLayer
        aria-label={label}
      >
        {forecast && last && (
          <ReferenceArea
            x1={forecast.from}
            x2={rowText(last[index])}
            fill="var(--color-bg-secondary)"
            fillOpacity={1}
            label={{
              value: forecast.label ?? text.labels.forecast,
              position: "insideTopLeft",
              offset: 6,
              fill: "var(--color-text-tertiary)",
              className: "text-xs font-medium",
            }}
          />
        )}
        {layers.back}
        {band && (
          <Area
            dataKey={(row: Datum) => {
              const low = rowNumber(row, band[0])
              const high = rowNumber(row, band[1])
              return low == null || high == null ? null : [low, high]
            }}
            type={CURVE[curve]}
            stroke="none"
            fill={first ? chartColor(config, first) : undefined}
            fillOpacity={0.15}
            activeDot={false}
            tooltipType="none"
            isAnimationActive={false}
          />
        )}
        {extra && (
          <Line
            dataKey={extra.key}
            name={extra.label}
            type={CURVE[curve]}
            stroke={extra.color}
            strokeWidth={2}
            strokeDasharray="4 4"
            dot={loneDot(data, extra.key, extra.color)}
            activeDot={activeDot(extra.color)}
            isAnimationActive={animate ? "auto" : false}
          />
        )}
        {series.visible.map((key) => {
          const color = chartColor(config, key)
          return (
            <Line
              key={key}
              dataKey={key}
              type={CURVE[curve]}
              stroke={color}
              strokeWidth={2}
              opacity={highlight && highlight !== key ? DIM : 1}
              dot={loneDot(data, key, color)}
              activeDot={activeDot(color)}
              isAnimationActive={animate ? "auto" : false}
            >
              {showDataLabels && (
                <LabelList
                  content={endLabel(data.length, config[key]?.label ?? key)}
                />
              )}
            </Line>
          )
        })}
        {layers.front}
      </ComposedChart>
    </CartesianFrame>
  )
}

export { LineChart }
export type { LineChartProps }
