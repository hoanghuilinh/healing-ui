"use client"

import { Bar, BarChart as RechartsBarChart, Rectangle } from "recharts"

import { useChartText } from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  cartesianLayers,
  CartesianFrame,
  CategoryTick,
  DatumTooltip,
  GRID,
  HALO,
  MARGIN,
  noShape,
  PlotLayer,
  TICK,
  usePlotScale,
  useSeries,
  type CartesianChartProps,
} from "@/registry/healing/ui/cartesian-frame"
import {
  type ChartConfig,
  chartSigned,
  type ChartTooltipRow,
  niceAxis,
} from "@/registry/healing/ui/chart-base"

// Candlestick chart theo Figma 17073:3229 (docs/mapping/chart.md).

type Candle = {
  /** Nhãn của phiên trên trục X, ví dụ "Nov 1". */
  date: string
  open: number
  high: number
  low: number
  close: number
  /** Khối lượng giao dịch của phiên, hiện khi có showVolume. */
  volume?: number
}

/** Đóng bằng hoặc cao hơn mở là tăng. */
const isUp = (candle: Candle) => candle.close >= candle.open

/** Bấc 1 px; thân 55% ô, bo 2: tăng rỗng viền 1,5, giảm đặc, để phân biệt không chỉ bằng màu. */
function Candles({
  data,
  up,
  down,
}: {
  data: readonly Candle[]
  up: string
  down: string
}) {
  const scale = usePlotScale(data.length)
  if (!scale) return null
  const { slot, x, y } = scale
  const width = slot * 0.55
  const line = width < 6 ? 1 : 1.5
  return data.map((candle, index) => {
    const rising = isUp(candle)
    const color = rising ? up : down
    const top = y(Math.max(candle.open, candle.close))
    const height = Math.max(y(Math.min(candle.open, candle.close)) - top, 1)
    // Thân thấp hơn hai lần viền thì không còn chỗ rỗng: vẽ một vạch đặc.
    const hollow = rising && height > line * 2
    const inset = hollow ? line / 2 : 0
    return (
      <g key={index} stroke={color}>
        <line
          x1={x(index)}
          x2={x(index)}
          y1={y(candle.high)}
          y2={y(candle.low)}
        />
        <rect
          x={x(index) - width / 2 + inset}
          y={top + inset}
          width={Math.max(width - inset * 2, 1)}
          height={height - inset * 2}
          rx={hollow ? 2 - inset : Math.min(2, height / 2)}
          fill={hollow ? "var(--color-bg-primary)" : color}
          stroke={hollow ? color : "none"}
          strokeWidth={line}
        />
      </g>
    )
  })
}

/** Hàng khối lượng dưới vùng giá: 28 px cho tên, 44 px cho cột. */
const VOLUME_BARS = 44
const VOLUME = 28 + VOLUME_BARS

/**
 * Khối lượng: hàng cột riêng dưới vùng giá, có thang đo riêng nên không đặt chồng lên nến. Màu trung tính vì khối lượng không
 * có chiều; tăng hay giảm đã thấy ở cây nến ngay phía trên.
 */
function Volume({
  data,
  title,
  format,
  showAxis,
  showGrid,
}: {
  data: readonly Candle[]
  title: string
  format: (value: number) => string
  showAxis: boolean
  showGrid: boolean
}) {
  const scale = usePlotScale(data.length)
  if (!scale) return null
  const { plot, slot, x } = scale
  const volumes = data.map((candle) => candle.volume ?? 0)
  const top = niceAxis(volumes, { intervals: 1 })[1] ?? 1
  const base = plot.y + plot.height
  const width = slot * 0.55
  return (
    <>
      <text
        className={cn(HALO, "fill-(--color-text-tertiary) text-xs font-medium")}
        x={plot.x}
        y={base - VOLUME + 18}
      >
        {title}
      </text>
      {showGrid && (
        <line
          x1={plot.x}
          x2={plot.x + plot.width}
          y1={base - VOLUME_BARS}
          y2={base - VOLUME_BARS}
          stroke={GRID}
        />
      )}
      {showAxis &&
        [top, 0].map((value) => (
          <text
            key={value}
            className={TICK}
            x={plot.x - 8}
            y={base - (value / top) * VOLUME_BARS}
            dy="0.355em"
            textAnchor="end"
          >
            {format(value)}
          </text>
        ))}
      {volumes.map((volume, index) => {
        const height = (volume / top) * VOLUME_BARS
        return (
          <Rectangle
            key={index}
            x={x(index) - width / 2}
            y={base - height}
            width={width}
            height={height}
            radius={[2, 2, 0, 0]}
            fill="var(--color-chart-neutral)"
          />
        )
      })}
    </>
  )
}

type CandlestickChartProps = Omit<
  CartesianChartProps,
  | "data"
  | "index"
  | "config"
  | "interactiveLegend"
  | "highlight"
  | "showDataLabels"
  | "animate"
> & {
  /** Mỗi dòng một phiên: giá mở, cao nhất, thấp nhất, đóng. Tối đa 60 phiên; nhiều hơn thì gộp theo tuần. */
  data: readonly Candle[]
  /** Màu nến tăng, giảm. Mặc định xanh, đỏ như Việt Nam, Mỹ; Nhật, Hàn, Trung Quốc quen dùng ngược lại. */
  upColor?: string
  downColor?: string
  /** Thêm hàng cột khối lượng bên dưới, cùng trục X và tooltip. Không phiên nào có volume thì không hiện. */
  showVolume?: boolean
  /** Đổi khối lượng thành chữ. Mặc định viết gọn: 38.2M. */
  volumeFormatter?: (value: number) => string
}

/** Biểu đồ nến: giá mở, cao, thấp, đóng theo phiên. Trục giá không bắt đầu từ 0. */
function CandlestickChart(props: CandlestickChartProps) {
  const {
    data,
    upColor = "var(--color-chart-positive)",
    downColor = "var(--color-chart-negative)",
    showLegend = true,
    showVolume = false,
    volumeFormatter,
    ...rest
  } = props
  const text = useChartText(rest)
  const { label, valueFormatter = text.number, xAxisLabel } = rest
  const names = text.labels
  const volume = showVolume && data.some((candle) => candle.volume != null)
  const formatVolume = volumeFormatter ?? text.compact
  const volumeOf = (candle: Candle) =>
    candle.volume == null ? names.noData : formatVolume(candle.volume)
  const config: ChartConfig = {
    up: { label: names.up, color: upColor },
    down: { label: names.down, color: downColor },
  }
  const series = useSeries(config)
  const rows = data.map((candle, at) => ({
    at,
    date: candle.date,
    range: [candle.low, candle.high],
  }))
  const chart: CartesianChartProps = {
    ...rest,
    chartClassName: cn(
      volume && "[--chart-height:294px] @[480px]:[--chart-height:334px]",
      rest.chartClassName
    ),
    showLegend,
    data: rows,
    index: "date",
    config,
  }
  const swatch = (key: string) => (key === "up" ? "outline" : "square")
  /** Phần trăm đổi trong phiên: đóng so với mở, cùng chiều với màu nến. */
  const change = (candle: Candle) =>
    chartSigned(
      candle.open ? (candle.close - candle.open) / candle.open : 0,
      (value) => text.percent(value, 2)
    )
  const describe = (candle: Candle | undefined): ChartTooltipRow[] =>
    candle
      ? [
          ...(["open", "high", "low", "close"] as const).map((key) => ({
            label: names[key],
            value: valueFormatter(candle[key]),
          })),
          {
            label: isUp(candle) ? names.up : names.down,
            value: change(candle),
            color: isUp(candle) ? upColor : downColor,
            swatch: swatch(isUp(candle) ? "up" : "down"),
          },
          ...(volume ? [{ label: names.volume, value: volumeOf(candle) }] : []),
        ]
      : []
  const layers = cartesianLayers({
    chart,
    text,
    ticks: niceAxis(
      [
        ...data.flatMap((candle) => [candle.low, candle.high]),
        ...(rest.referenceLine ? [rest.referenceLine.value] : []),
      ],
      { zero: false }
    ),
    swatch,
    bars: true,
    below: volume ? VOLUME : 0,
    tick: <CategoryTick even />,
    tooltip: (
      <DatumTooltip rows={(datum) => describe(data[Number(datum.at)])} />
    ),
  })
  return (
    <CartesianFrame
      chart={chart}
      series={series}
      swatch={swatch}
      slot="candlestick-chart"
      initialDimension={volume ? { width: 640, height: 334 } : undefined}
      table={{
        columns: [
          xAxisLabel ?? names.date,
          names.open,
          names.high,
          names.low,
          names.close,
          names.change,
          ...(volume ? [names.volume] : []),
        ],
        rows: data.map((candle) => [
          candle.date,
          valueFormatter(candle.open),
          valueFormatter(candle.high),
          valueFormatter(candle.low),
          valueFormatter(candle.close),
          `${isUp(candle) ? names.up : names.down} ${change(candle)}`,
          ...(volume ? [volumeOf(candle)] : []),
        ]),
      }}
    >
      <RechartsBarChart
        data={rows}
        margin={MARGIN}
        accessibilityLayer
        aria-label={label}
      >
        {layers.back}
        <Bar dataKey="range" shape={noShape} isAnimationActive={false} />
        <PlotLayer>
          <Candles data={data} up={upColor} down={downColor} />
          {volume && (
            <Volume
              data={data}
              title={names.volume}
              format={formatVolume}
              showAxis={rest.showYAxis ?? true}
              showGrid={rest.showGridLines ?? true}
            />
          )}
        </PlotLayer>
        {layers.front}
      </RechartsBarChart>
    </CartesianFrame>
  )
}

export { CandlestickChart }
export type { Candle, CandlestickChartProps }
