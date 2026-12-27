"use client"

import * as React from "react"
import { Bar, BarChart as RechartsBarChart } from "recharts"

import { useChartText } from "@/registry/healing/lib/chart-text"
import {
  cartesianLayers,
  CartesianFrame,
  DatumTooltip,
  DIM,
  MARGIN,
  noShape,
  PlotLayer,
  usePlotScale,
  useSeries,
  type CartesianChartProps,
  type Datum,
} from "@/registry/healing/ui/cartesian-frame"
import {
  chartColor,
  type ChartTooltipRow,
  niceAxis,
  rowText,
} from "@/registry/healing/ui/chart-base"

// Box plot theo Figma 17070:3706 (docs/mapping/chart.md).

/** Năm số thống kê của một nhóm, tính sẵn ở máy chủ khi dữ liệu lớn. */
type BoxSummary = {
  /** Đầu râu dưới: số nhỏ nhất còn trong 1,5 lần khoảng tứ phân vị (IQR). */
  min: number
  q1: number
  median: number
  q3: number
  /** Đầu râu trên: số lớn nhất còn trong 1,5 IQR. */
  max: number
  /** Các số nằm ngoài hai râu. */
  outliers?: readonly number[]
  /** Số mẫu. */
  count?: number
}

type Box = BoxSummary & {
  outliers: readonly number[]
  /** Dưới 5 mẫu thì không vẽ hộp: hiện từng điểm thật. */
  points?: readonly number[]
}

/** Tứ phân vị nội suy tuyến tính, cùng cách tính với QUARTILE.INC của Excel, Google Sheets. */
function quantile(sorted: readonly number[], p: number) {
  const at = (sorted.length - 1) * p
  const low = sorted[Math.floor(at)] ?? 0
  const high = sorted[Math.ceil(at)] ?? low
  return low + (high - low) * (at - Math.floor(at))
}

function boxOf(value: unknown): Box | null {
  if (!value) return null
  if (!Array.isArray(value)) {
    const summary = value as BoxSummary
    return { ...summary, outliers: summary.outliers ?? [] }
  }
  const sorted = value
    .filter((item): item is number => typeof item === "number")
    .sort((a, b) => a - b)
  if (!sorted.length) return null
  const q1 = quantile(sorted, 0.25)
  const q3 = quantile(sorted, 0.75)
  const reach = 1.5 * (q3 - q1)
  const inside = sorted.filter((v) => v >= q1 - reach && v <= q3 + reach)
  const few = sorted.length < 5
  return {
    min: (few ? sorted[0] : inside[0]) ?? q1,
    q1,
    median: quantile(sorted, 0.5),
    q3,
    max: (few ? sorted : inside).at(-1) ?? q3,
    outliers: few ? [] : sorted.filter((v) => !inside.includes(v)),
    count: sorted.length,
    points: few ? sorted : undefined,
  }
}

/** Hộp rộng tối đa 64, viền 1,5; trung vị 3; râu 1,5, mũ bằng nửa hộp; điểm ngoại lai rỗng 6. */
function Boxes({
  rows,
  keys,
  color,
  highlight,
}: {
  rows: readonly Record<string, Box | null>[]
  keys: readonly string[]
  color: (key: string) => string
  highlight?: string
}) {
  const scale = usePlotScale(rows.length)
  if (!scale) return null
  const { slot, x, y } = scale
  const many = keys.length
  const width = Math.min(
    64,
    many > 1 ? (slot * 0.72 - 4 * (many - 1)) / many : slot * 0.44
  )
  const dot = (value: number, center: number, key: number) => (
    <circle
      key={key}
      cx={center}
      cy={y(value)}
      r={2.25}
      fill="var(--color-bg-primary)"
    />
  )
  return rows.map((row, index) =>
    keys.map((key, order) => {
      const box = row[key]
      if (!box) return null
      const center =
        x(index) + (order - (many - 1) / 2) * (width + (many > 1 ? 4 : 0))
      const left = center - width / 2
      const [top, bottom] = [y(box.q3), y(box.q1)]
      return (
        <g
          key={`${index}-${key}`}
          stroke={color(key)}
          strokeWidth={1.5}
          opacity={highlight && highlight !== key ? DIM : 1}
        >
          {box.points ? (
            box.points.map((value, i) => dot(value, center, i))
          ) : (
            <>
              <path
                fill="none"
                d={`M${center} ${y(box.max)}V${top}M${center} ${bottom}V${y(box.min)}M${center - width / 4} ${y(box.max)}h${width / 2}M${center - width / 4} ${y(box.min)}h${width / 2}`}
              />
              <rect
                x={left + 0.75}
                y={top + 0.75}
                width={Math.max(width - 1.5, 0)}
                height={Math.max(bottom - top - 1.5, 0)}
                rx={1.25}
                fill={`color-mix(in srgb, ${color(key)} 15%, var(--color-bg-primary))`}
              />
              <line
                x1={left}
                x2={left + width}
                y1={y(box.median)}
                y2={y(box.median)}
                strokeWidth={3}
              />
              {box.outliers.map((value, i) => dot(value, center, i))}
            </>
          )}
        </g>
      )
    })
  )
}

type BoxPlotProps = Omit<
  CartesianChartProps,
  "annotation" | "showDataLabels" | "animate" | "referenceLine"
> & {
  /** Mỗi dòng một nhóm. Giá trị của chuỗi là mảng số thô (tự tính năm số thống kê), hoặc BoxSummary tính sẵn. */
  data: readonly Datum[]
}

/** Biểu đồ hộp: so phân phối giữa các nhóm bằng trung vị, tứ phân vị, râu và điểm ngoại lai. */
function BoxPlot(props: BoxPlotProps) {
  const { data, index, config, label, xAxisLabel, highlight } = props
  const text = useChartText(props)
  const { valueFormatter = text.number } = props
  const names = text.labels
  const series = useSeries(config)
  const rows = React.useMemo(
    () =>
      data.map((row) =>
        Object.fromEntries(
          Object.keys(config).map((key) => [key, boxOf(row[key])])
        )
      ),
    [data, config]
  )
  const color = (key: string) => chartColor(config, key)
  const nameOf = (key: string) => config[key]?.label ?? key
  const single = series.keys.length === 1
  const counted = rows.some((row) =>
    series.keys.some((key) => row[key]?.count != null)
  )

  const plotted = rows.map((row, at) => {
    const values = series.visible.flatMap((key) => {
      const box = row[key]
      return box ? [box.min, box.max, ...box.outliers] : []
    })
    return {
      at,
      name: rowText(data[at]?.[index]),
      range: values.length ? [Math.min(...values), Math.max(...values)] : null,
    }
  })
  const describe = (at: number): ChartTooltipRow[] => {
    const row = rows[at] ?? {}
    if (!single)
      // Nhiều chuỗi: mỗi chuỗi một dòng, trung vị rồi khoảng giữa Q1 và Q3.
      return series.visible.map((key) => {
        const box = row[key]
        return {
          label: nameOf(key),
          color: color(key),
          value: box
            ? `${valueFormatter(box.median)} (${valueFormatter(box.q1)} – ${valueFormatter(box.q3)})`
            : names.noData,
        }
      })
    const box = row[series.keys[0] ?? ""]
    if (!box) return []
    return [
      ...(["max", "q3", "median", "q1", "min"] as const).map((stat) => ({
        label: names[stat],
        value: valueFormatter(box[stat]),
      })),
      ...(box.outliers.length
        ? [
            {
              label: names.outliers,
              value: box.outliers.map(valueFormatter).join(", "),
            },
          ]
        : []),
      ...(box.count == null
        ? []
        : [{ label: names.samples, value: text.number(box.count) }]),
    ]
  }
  const swatch = () => "square" as const
  const chart: CartesianChartProps = { ...props, data: plotted, index: "name" }
  const layers = cartesianLayers({
    chart,
    text,
    ticks: niceAxis(
      plotted.flatMap((row) => row.range ?? []),
      { zero: false }
    ),
    swatch,
    bars: true,
    tooltip: (
      <DatumTooltip
        rows={(datum) => describe(Number(datum.at))}
        heading={
          single
            ? undefined
            : (datum) =>
                `${rowText(datum.name)} · ${names.median} (${names.q1} – ${names.q3})`
        }
      />
    ),
  })
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      slot="box-plot"
      table={{
        columns: [
          xAxisLabel ?? names.group,
          ...(single ? [] : [names.category]),
          names.min,
          names.q1,
          names.median,
          names.q3,
          names.max,
          names.outliers,
          ...(counted ? [names.samples] : []),
        ],
        rows: rows.flatMap((row, at) =>
          series.keys.map((key) => {
            const box = row[key]
            return [
              plotted[at]?.name,
              ...(single ? [] : [nameOf(key)]),
              ...(["min", "q1", "median", "q3", "max"] as const).map((stat) =>
                box ? valueFormatter(box[stat]) : names.noData
              ),
              box
                ? box.outliers.map(valueFormatter).join(", ") || names.none
                : names.noData,
              ...(counted
                ? [box?.count == null ? names.noData : text.number(box.count)]
                : []),
            ]
          })
        ),
      }}
    >
      <RechartsBarChart
        data={plotted}
        margin={MARGIN}
        accessibilityLayer
        aria-label={label}
      >
        {layers.back}
        <Bar dataKey="range" shape={noShape} isAnimationActive={false} />
        <PlotLayer>
          <Boxes
            rows={rows}
            keys={series.visible}
            color={color}
            highlight={highlight}
          />
        </PlotLayer>
        {layers.front}
      </RechartsBarChart>
    </CartesianFrame>
  )
}

export { BoxPlot }
export type { BoxPlotProps, BoxSummary }
