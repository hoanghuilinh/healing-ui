"use client"

import * as React from "react"
import { Bar, BarChart as RechartsBarChart } from "recharts"

import { cn } from "@/registry/healing/lib/utils"
import {
  cartesianLayers,
  labelWidth,
  CartesianFrame,
  DatumTooltip,
  HALO,
  MARGIN,
  noShape,
  PlotLayer,
  usePlotScale,
  useSeries,
  type CartesianChartProps,
} from "@/registry/healing/ui/cartesian-frame"
import {
  chartSigned,
  useChartText,
  niceAxis,
  type ChartConfig,
  type ChartTooltipRow,
} from "@/registry/healing/ui/chart-base"

// Waterfall chart theo Figma 17070:3062 (docs/mapping/chart.md, Claude tự duyệt theo A13 ngày 23/12/2026).

type WaterfallDatum = {
  label: string
  /** Khoản tăng (dương) hoặc giảm (âm). Với total: số tổng, bỏ trống thì tự cộng từ đầu. */
  value?: number
  /** Cột tổng, vẽ từ 0: số đầu kỳ, tổng giữa chừng, số cuối kỳ. */
  total?: boolean
}

type Kind = "increase" | "decrease" | "total"
type Step = {
  label: string
  kind: Kind
  /** Khoản thay đổi; cột tổng là chính số tổng. */
  value: number
  /** Số dư trước và sau khoản này. Cột tổng đi từ 0. */
  from: number
  to: number
}

/** Cộng dồn từng khoản. Cột tổng có value thì số dư tính lại từ value đó. */
function stepsOf(data: readonly WaterfallDatum[]) {
  const steps: Step[] = []
  let balance = 0
  for (const { label, value, total } of data) {
    if (total) {
      balance = value ?? balance
      steps.push({ label, kind: "total", value: balance, from: 0, to: balance })
    } else {
      const change = value ?? 0
      const from = balance
      balance += change
      steps.push({
        label,
        kind: change < 0 ? "decrease" : "increase",
        value: change,
        from,
        to: balance,
      })
    }
  }
  return steps
}

/** Cột rộng 60% ô, bo 2; nét nối 1 px đứt 3/3 từ số dư của cột này sang cột sau; nhãn có dấu ở trên cột. */
function WaterfallBars({
  steps,
  colors,
  showConnectors,
  dataLabel,
}: {
  steps: readonly Step[]
  colors: Record<Kind, string>
  showConnectors: boolean
  /** Số trên cột; bỏ trống thì không có nhãn. */
  dataLabel?: (value: number) => string
}) {
  const scale = usePlotScale(steps.length)
  if (!scale) return null
  const width = scale.slot * 0.6
  const labels = dataLabel
    ? steps.map((step) =>
        step.kind === "total"
          ? dataLabel(step.value)
          : chartSigned(step.value, dataLabel)
      )
    : []
  // Ô hẹp hơn nhãn thì bỏ nhãn: số vẫn có ở tooltip và bảng.
  const fits = dataLabel && scale.slot >= labelWidth(labels) + 4
  return steps.map((step, index) => {
    const x = scale.x(index) - width / 2
    const top = scale.y(Math.max(step.from, step.to))
    const bottom = scale.y(Math.min(step.from, step.to))
    const level = scale.y(step.to)
    return (
      <g key={index}>
        <rect
          x={x}
          y={top}
          width={width}
          // Khoản bằng 0 vẫn thấy một vạch.
          height={Math.max(bottom - top, 1)}
          rx={2}
          fill={colors[step.kind]}
        />
        {showConnectors && index < steps.length - 1 && (
          <line
            x1={x + width}
            x2={x + scale.slot}
            y1={level}
            y2={level}
            stroke="var(--color-border-primary)"
            strokeDasharray="3 3"
          />
        )}
        {fits && (
          <text
            x={x + width / 2}
            y={top - 6}
            textAnchor="middle"
            className={cn(
              HALO,
              "fill-(--color-text-secondary) text-xs font-medium"
            )}
          >
            {labels[index]}
          </text>
        )}
      </g>
    )
  })
}

type WaterfallChartProps = Omit<
  CartesianChartProps,
  | "data"
  | "index"
  | "config"
  | "interactiveLegend"
  | "annotation"
  | "highlight"
  | "animate"
> & {
  /** Các khoản theo thứ tự cộng dồn. Tối đa 12; khoản nhỏ gộp vào Other. */
  data: readonly WaterfallDatum[]
  /** Nét đứt nối số dư của cột này sang cột sau. Mặc định bật. */
  showConnectors?: boolean
  /** Tắt khi khoản tăng là xấu (chi phí): tăng màu đỏ, giảm màu xanh. */
  isIncreasePositive?: boolean
}

/** Biểu đồ thác nước: từ số đầu kỳ, cộng trừ từng khoản, tới số cuối kỳ. */
function WaterfallChart(props: WaterfallChartProps) {
  const {
    data,
    showConnectors = true,
    isIncreasePositive = true,
    showDataLabels = false,
    showLegend = true,
    ...rest
  } = props
  const text = useChartText(rest)
  const { label, valueFormatter = text.number, xAxisLabel } = rest
  const names = text.labels
  const [good, bad] = [
    "var(--color-chart-positive)",
    "var(--color-chart-negative)",
  ]
  const colors: Record<Kind, string> = {
    increase: isIncreasePositive ? good : bad,
    decrease: isIncreasePositive ? bad : good,
    total: "var(--color-chart-1)",
  }
  const steps = stepsOf(data)
  const rows = steps.map((step, at) => ({
    at,
    label: step.label,
    range: [Math.min(step.from, step.to), Math.max(step.from, step.to)],
  }))
  const kinds = (["increase", "decrease", "total"] as const).filter((kind) =>
    steps.some((step) => step.kind === kind)
  )
  const config: ChartConfig = Object.fromEntries(
    kinds.map((kind) => [kind, { label: names[kind], color: colors[kind] }])
  )
  const series = useSeries(config)
  const swatch = () => "square" as const
  const chart: CartesianChartProps = {
    ...rest,
    showLegend,
    data: rows,
    index: "label",
    config,
  }
  const ticks = niceAxis([
    ...rows.flatMap((row) => row.range),
    rest.referenceLine?.value ?? 0,
  ])
  const describe = (step: Step | undefined): ChartTooltipRow[] =>
    step
      ? [
          {
            label: names[step.kind],
            value:
              step.kind === "total"
                ? valueFormatter(step.value)
                : chartSigned(step.value, valueFormatter),
            color: colors[step.kind],
          },
          ...(step.kind === "total"
            ? []
            : [{ label: names.balance, value: valueFormatter(step.to) }]),
        ]
      : []
  const layers = cartesianLayers({
    chart,
    text,
    ticks,
    swatch,
    bars: true,
    tooltip: (
      <DatumTooltip rows={(datum) => describe(steps[Number(datum.at)])} />
    ),
  })
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      slot="waterfall-chart"
      table={{
        columns: [xAxisLabel ?? names.item, names.change, names.balance],
        rows: steps.map((step) => [
          step.label,
          step.kind === "total"
            ? names.total
            : chartSigned(step.value, valueFormatter),
          valueFormatter(step.to),
        ]),
      }}
    >
      <RechartsBarChart
        data={rows}
        margin={{ ...MARGIN, top: showDataLabels ? 20 : 8 }}
        accessibilityLayer
        aria-label={label}
      >
        {layers.back}
        <Bar dataKey="range" shape={noShape} isAnimationActive={false} />
        <PlotLayer>
          <WaterfallBars
            steps={steps}
            colors={colors}
            showConnectors={showConnectors}
            dataLabel={
              showDataLabels ? (rest.valueFormatter ?? text.compact) : undefined
            }
          />
        </PlotLayer>
        {layers.front}
      </RechartsBarChart>
    </CartesianFrame>
  )
}

export { WaterfallChart }
export type { WaterfallChartProps, WaterfallDatum }
