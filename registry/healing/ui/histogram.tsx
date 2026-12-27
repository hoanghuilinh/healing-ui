"use client"

import * as React from "react"
import {
  Bar,
  BarChart as RechartsBarChart,
  Rectangle,
  useChartWidth,
} from "recharts"

import { useChartText } from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  cartesianLayers,
  labelWidth,
  CartesianFrame,
  COMPACT,
  DatumTooltip,
  HALO,
  MARGIN,
  noShape,
  PlotLayer,
  TICK,
  useActiveLabel,
  usePlotScale,
  useSeries,
  type CartesianChartProps,
} from "@/registry/healing/ui/cartesian-frame"
import {
  type ChartConfig,
  chartTextWidth,
  niceAxis,
} from "@/registry/healing/ui/chart-base"

// Histogram theo Figma 17070:3379 (docs/mapping/chart.md).

type HistogramBin = {
  /** Cận dưới, tính cả số này. */
  from: number
  /** Cận trên, không tính (trừ khoảng cuối). */
  to: number
  count: number
}

const STEPS = [1, 2, 2.5, 5, 10]
const round = (value: number) => Number(value.toPrecision(12))

/** Chia số thô thành các khoảng đều nhau, mép là số tròn. Số khoảng mặc định theo quy tắc Rice (2 × căn bậc ba số mẫu). */
function toBins(values: readonly number[], wanted?: number): HistogramBin[] {
  if (!values.length) return []
  // Không dùng Math.min(...values): vài trăm nghìn mẫu sẽ tràn ngăn xếp.
  const low = values.reduce((a, b) => Math.min(a, b), Infinity)
  const high = values.reduce((a, b) => Math.max(a, b), -Infinity)
  const target =
    wanted ?? Math.min(30, Math.max(5, Math.ceil(2 * Math.cbrt(values.length))))
  const range = high - low || 1
  const power = 10 ** Math.floor(Math.log10(range / target))
  const whole = values.every(Number.isInteger)
  const steps = [power, power * 10]
    .flatMap((scale) => STEPS.map((step) => step * scale))
    .filter((step) => !whole || (step >= 1 && Number.isInteger(round(step))))
  const miss = (step: number) => Math.abs(range / step - target)
  const step = steps.reduce(
    (best, item) => (miss(item) < miss(best) ? item : best),
    steps[0] ?? 1
  )
  const first = Math.floor(round(low / step))
  const count = Math.max(1, Math.ceil(round(high / step)) - first)
  const counts = Array.from({ length: count }, () => 0)
  for (const value of values) {
    const at = Math.min(count - 1, Math.floor(round(value / step)) - first)
    counts[at] = (counts[at] ?? 0) + 1
  }
  return counts.map((total, i) => ({
    from: round((first + i) * step),
    to: round((first + i + 1) * step),
    count: total,
  }))
}

/** Vị trí của mẫu thứ p (0 đến 1) khi chỉ biết số đếm từng khoảng: nội suy đều trong khoảng. */
function binQuantile(bins: readonly HistogramBin[], p: number) {
  const total = bins.reduce((sum, bin) => sum + bin.count, 0)
  let passed = 0
  for (const bin of bins) {
    if (bin.count && passed + bin.count >= total * p) {
      const part = (total * p - passed) / bin.count
      return bin.from + part * (bin.to - bin.from)
    }
    passed += bin.count
  }
  return bins[bins.length - 1]?.to ?? 0
}

function statsOf(data: HistogramProps["data"], bins: readonly HistogramBin[]) {
  const total = bins.reduce((sum, bin) => sum + bin.count, 0)
  const raw = data.filter((item) => typeof item === "number")
  if (raw.length) {
    const sorted = [...raw].sort((a, b) => a - b)
    const middle = (sorted.length - 1) / 2
    const lower = sorted[Math.floor(middle)] ?? 0
    const upper = sorted[Math.ceil(middle)] ?? 0
    return {
      total,
      exact: true,
      mean: raw.reduce((sum, value) => sum + value, 0) / raw.length,
      median: (lower + upper) / 2,
    }
  }
  return {
    total,
    exact: false,
    mean: total
      ? bins.reduce((sum, b) => sum + (b.count * (b.from + b.to)) / 2, 0) /
        total
      : 0,
    median: binQuantile(bins, 0.5),
  }
}

/** Nhãn ở mép khoảng: đúng vị trí của cận dưới trên trục số. Khung hẹp chỉ hiện hai đầu. */
function EdgeTick({
  index = 0,
  edges,
}: {
  index?: number
  edges: readonly string[]
}) {
  const count = edges.length - 1
  const scale = usePlotScale(count)
  const compact = (useChartWidth() ?? 0) < COMPACT
  const active = useActiveLabel()
  if (!scale) return null
  // Nhãn đầu, cuối canh vào trong khung nên lấn thêm nửa nhãn về phía nhãn kế bên.
  const space = labelWidth(edges) * 1.5 + 8
  const step = compact ? count : Math.ceil(space / scale.slot)
  const last = index === count - 1 && count % step === 0 ? [count] : []
  return [index, ...last].map((edge) => {
    if (edge % step) return null
    const x = scale.plot.x + edge * scale.slot
    const text = edges[edge] ?? ""
    const anchor = edge === 0 ? "start" : edge === count ? "end" : "middle"
    if (active?.covers(x, chartTextWidth(text), anchor)) return null
    return (
      <text
        key={edge}
        className={TICK}
        x={x}
        y={scale.plot.y + scale.plot.height + 26}
        textAnchor={anchor}
      >
        {text}
      </text>
    )
  })
}

/** Cột sát nhau, khe 1 px, bo 2 trên; vạch trung bình nét đứt và nhãn của nó. */
function HistogramBars({
  bins,
  color,
  mean,
  meanLabel,
}: {
  bins: readonly HistogramBin[]
  color: string
  mean?: number
  meanLabel?: string
}) {
  const scale = usePlotScale(bins.length)
  const low = bins[0]?.from ?? 0
  const high = bins[bins.length - 1]?.to ?? 1
  if (!scale) return null
  const { plot, slot } = scale
  const at = mean == null ? null : (mean - low) / (high - low)
  return (
    <>
      {bins.map((bin, index) => (
        <Rectangle
          key={index}
          x={plot.x + index * slot + 0.5}
          y={scale.y(bin.count)}
          width={Math.max(slot - 1, 0.5)}
          height={scale.y(0) - scale.y(bin.count)}
          radius={[2, 2, 0, 0]}
          fill={color}
        />
      ))}
      {at != null && (
        <>
          <line
            x1={plot.x + at * plot.width}
            x2={plot.x + at * plot.width}
            y1={plot.y}
            y2={plot.y + plot.height}
            stroke="var(--color-fg-primary)"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
          <text
            x={plot.x + at * plot.width}
            y={plot.y - 6}
            textAnchor={at < 0.1 ? "start" : at > 0.9 ? "end" : "middle"}
            className={cn(
              HALO,
              "fill-(--color-text-secondary) text-xs font-medium"
            )}
          >
            {meanLabel}
          </text>
        </>
      )}
    </>
  )
}

type HistogramProps = Omit<
  CartesianChartProps,
  | "data"
  | "index"
  | "config"
  | "showLegend"
  | "interactiveLegend"
  | "annotation"
  | "referenceLine"
  | "highlight"
  | "showDataLabels"
  | "animate"
> & {
  /** Số đo thô (tự chia khoảng), hoặc các khoảng đã đếm sẵn khi dữ liệu lớn và đếm ở máy chủ. */
  data: readonly number[] | readonly HistogramBin[]
  /** Số khoảng mong muốn khi truyền số thô, nên 5 đến 30. Mặc định theo số mẫu; mép luôn làm tròn. */
  bins?: number
  /** Vạch trung bình nét đứt. Mặc định bật. */
  showMean?: boolean
  /** Trung bình đúng khi truyền khoảng đã đếm sẵn; bỏ trống thì ước lượng từ các khoảng. */
  mean?: number
  /** Tên số đếm trong tooltip và bảng, ví dụ "Orders". Mặc định "Count". */
  countLabel?: string
  /** Đổi số đo thành chữ ở trục X, tooltip, bảng, ví dụ "240 ms". */
  valueFormatter?: (value: number) => string
  /** Màu cột. Mặc định chart-1. */
  color?: string
}

/** Biểu đồ tần suất: một chỉ số phân bố thế nào (thời gian phản hồi, điểm số, giá trị đơn). */
function Histogram(props: HistogramProps) {
  const {
    data,
    bins: wanted,
    showMean = true,
    mean: givenMean,
    countLabel: givenCountLabel,
    valueFormatter: givenFormatter,
    color = "var(--color-chart-1)",
    ...rest
  } = props
  const text = useChartText(rest)
  const names = text.labels
  const countLabel = givenCountLabel ?? names.count
  const valueFormatter = givenFormatter ?? text.number
  const { label, xAxisLabel } = rest
  const bins = React.useMemo(() => {
    const raw = data.filter((item) => typeof item === "number")
    return raw.length ? toBins(raw, wanted) : (data as readonly HistogramBin[])
  }, [data, wanted])
  const stats = React.useMemo(() => statsOf(data, bins), [data, bins])
  const mean = givenMean ?? stats.mean
  // Trung bình lẻ nhiều chữ số: làm tròn theo độ rộng khoảng cho dễ đọc.
  const width = bins[0] ? bins[0].to - bins[0].from : 1
  const digits = Math.max(0, 1 - Math.floor(Math.log10(width)))
  const tidy = (value: number) => valueFormatter(Number(value.toFixed(digits)))
  const range = (bin: HistogramBin) =>
    `${valueFormatter(bin.from)} – ${valueFormatter(bin.to)}`
  const share = (count: number) => text.percent(count / (stats.total || 1), 1)

  const config: ChartConfig = { count: { label: countLabel, color } }
  const series = useSeries(config)
  const rows = bins.map((bin, at) => ({
    at,
    range: range(bin),
    count: bin.count,
  }))
  const chart: CartesianChartProps = {
    ...rest,
    showLegend: false,
    data: rows,
    index: "range",
    config,
  }
  const swatch = () => "square" as const
  const edges = [
    ...bins.map((bin) => bin.from),
    ...bins.slice(-1).map((bin) => bin.to),
  ].map(valueFormatter)
  const layers = cartesianLayers({
    chart,
    text,
    ticks: niceAxis(bins.map((bin) => bin.count)),
    swatch,
    bars: true,
    tick: <EdgeTick edges={edges} />,
    tooltip: (
      <DatumTooltip
        rows={(datum) => {
          const count = bins[Number(datum.at)]?.count ?? 0
          return [
            { label: countLabel, value: text.number(count), color },
            { label: names.share, value: share(count) },
          ]
        }}
      />
    ),
  })
  const peak = bins.reduce<HistogramBin | undefined>(
    (best, bin) => (best && best.count >= bin.count ? best : bin),
    undefined
  )
  const about = stats.exact ? "" : "≈ "
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      slot="histogram"
      table={{
        summary: peak
          ? `${names.mean} ${givenMean == null ? about : ""}${tidy(mean)}, ${names.median} ${about}${tidy(stats.median)}, ${names.mode} ${range(peak)}.`
          : undefined,
        columns: [xAxisLabel ?? names.range, countLabel, names.share],
        rows: bins.map((bin) => [
          range(bin),
          text.number(bin.count),
          share(bin.count),
        ]),
      }}
    >
      <RechartsBarChart
        data={rows}
        margin={{ ...MARGIN, top: showMean ? 20 : 8 }}
        accessibilityLayer
        aria-label={label}
      >
        {layers.back}
        <Bar dataKey="count" shape={noShape} isAnimationActive={false} />
        <PlotLayer>
          <HistogramBars
            bins={bins}
            color={color}
            mean={showMean && bins.length ? mean : undefined}
            meanLabel={`${names.mean} ${tidy(mean)}`}
          />
        </PlotLayer>
        {layers.front}
      </RechartsBarChart>
    </CartesianFrame>
  )
}

export { Histogram }
export type { HistogramBin, HistogramProps }
