"use client"

import * as React from "react"
import {
  Area,
  Bar,
  AreaChart as RechartsAreaChart,
  BarChart as RechartsBarChart,
  ComposedChart,
  CartesianGrid,
  LabelList,
  Line,
  Rectangle,
  ReferenceArea,
  ReferenceLine,
  useActiveTooltipLabel,
  useChartWidth,
  useIsTooltipActive,
  usePlotArea,
  useXAxisScale,
  XAxis,
  YAxis,
} from "recharts"

import { cn } from "@/registry/healing/lib/utils"
import {
  ChartContainer,
  ChartDataTable,
  ChartLegendList,
  ChartTooltip,
  ChartTooltipContent,
  chartColor,
  type ChartConfig,
  type ChartSwatch,
} from "@/registry/healing/ui/chart"

// Area, Line, Bar, Combo chart dựng sẵn theo Figma 17050:7392, 17050:7631, 17050:9018, 17050:9987
// (docs/mapping/chart.md, Claude tự duyệt theo A13 ngày 22/12/2026). Tên prop theo Tremor và Figma (bỏ tiền tố show khi có giá trị).
// Số đo Figma: vùng vẽ 240, lưới lùi 8 trên và dưới, trục X 22, trục Y 48 + 8; hẹp hơn 480 thì cao 200, trục X chỉ đầu và cuối.

type Datum = Record<string, unknown>
type Curve = "linear" | "smooth" | "step"
const CURVE = { linear: "linear", smooth: "monotone", step: "step" } as const

/** Dưới bề rộng này trục X chỉ hiện nhãn đầu và cuối (Figma breakpoint mobile). */
const COMPACT = 480

type CartesianChartProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** Tên biểu đồ, đọc bởi trình đọc màn hình và làm chú thích bảng dữ liệu. Nên tóm tắt xu hướng. */
  label: string
  data: readonly Datum[]
  /** Khoá của trục danh mục (tháng, ngày, nhóm). */
  index: string
  /** Chuỗi dữ liệu: nhãn và màu. Thứ tự là thứ tự vẽ và màu. */
  config: ChartConfig
  /** Đổi số thành chữ ở trục, tooltip và bảng. */
  valueFormatter?: (value: number) => string
  /** Mặc định hiện khi có từ hai chuỗi. */
  showLegend?: boolean
  /** Mục chú thích là nút bật, tắt chuỗi. */
  interactiveLegend?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showGridLines?: boolean
  showTooltip?: boolean
  /** Tên trục (Figma showAxisLabels). */
  xAxisLabel?: string
  yAxisLabel?: string
  /** Bề rộng cột nhãn trục Y; tăng khi số hoặc nhãn dài. */
  yAxisWidth?: number
  /** Đường mục tiêu nét đứt (Figma showReferenceLine). */
  referenceLine?: { value: number; label?: string }
  /** Mốc sự kiện: vạch dọc và nhãn (Figma showAnnotation). */
  annotation?: { at: string | number; label: string }
  /** Khoá chuỗi làm nổi, chuỗi khác mờ 30% (Figma highlightSeries). */
  highlight?: string
  /** Nhãn trực tiếp: giá trị lớn nhất mỗi nhóm cột, hoặc tên chuỗi ở điểm cuối của đường. */
  showDataLabels?: boolean
  /** Chuyển động lúc vẽ. Mặc định tắt; Recharts tự tắt khi người dùng giảm chuyển động. */
  animate?: boolean
  /** Lớp của khung vẽ, thường để đổi chiều cao. */
  chartClassName?: string
}

const TICK = "fill-(--color-text-quaternary) text-xs"
/** Nhãn trên vùng vẽ có quầng nền để đọc được khi đè lên đường. */
const HALO = "stroke-(--color-bg-primary) stroke-[3px] [paint-order:stroke]"

const text = (value: unknown) => (value == null ? "" : String(value))
const numeric = (row: Datum, key: string) => {
  const value = row[key]
  return typeof value === "number" ? value : null
}
const defaultFormat = (value: number) => value.toLocaleString("en-US")
const compactFormat = (value: number) =>
  value.toLocaleString("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  })

type TickProps = {
  x?: number | string
  y?: number | string
  index?: number
  payload?: { value?: unknown }
}

/** Nhãn trục danh mục nằm ngang; khung hẹp chỉ hiện đầu và cuối. Nhường chỗ cho nhãn đang trỏ. */
function CategoryTick({
  x,
  index = 0,
  payload,
  visibleTicksCount = 0,
}: TickProps & { visibleTicksCount?: number }) {
  const plot = usePlotArea()
  const compact = (useChartWidth() ?? 0) < COMPACT
  const active = useActiveLabelX()
  if (!plot) return null
  const first = index === 0
  const last = index === visibleTicksCount - 1
  if (compact && !first && !last) return null
  const edge = compact ? (first ? plot.x : plot.x + plot.width) : Number(x)
  if (active && Math.abs(active.x - edge) < (compact ? 48 : 24)) return null
  return (
    <text
      className={TICK}
      x={edge}
      y={plot.y + plot.height + 26}
      textAnchor={compact ? (first ? "start" : "end") : "middle"}
    >
      {text(payload?.value)}
    </text>
  )
}

/** Vị trí nhãn của điểm đang trỏ trên trục danh mục. */
function useActiveLabelX() {
  const label = useActiveTooltipLabel()
  const shown = useIsTooltipActive()
  const scale = useXAxisScale()
  if (!shown || label == null) return null
  const x = scale?.(label, { position: "middle" })
  return x == null ? null : { x, label: text(label) }
}

/** Nhãn trục X của điểm đang trỏ, dạng viên thuốc (Figma X label trong Tooltip). */
function ActiveCategoryLabel() {
  const plot = usePlotArea()
  const active = useActiveLabelX()
  if (!plot || !active) return null
  return (
    <foreignObject
      x={active.x - 60}
      y={plot.y + plot.height + 12}
      width={120}
      height={20}
      className="pointer-events-none overflow-visible"
    >
      <div className="flex justify-center">
        <span className="rounded-full bg-quaternary px-sm py-xxs text-xs whitespace-nowrap text-primary">
          {active.label}
        </span>
      </div>
    </foreignObject>
  )
}

const STEPS = [1, 2, 2.5, 5, 10]
const ALIGNED_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10]

/**
 * Mốc trục là số tròn, luôn có 0, tối đa 5 khoảng. intervals: bắt đúng số khoảng này để hai trục trùng đường lưới.
 */
function niceAxis(values: readonly number[], intervals?: number) {
  const low = Math.min(0, ...values)
  const high = Math.max(0, ...values)
  const range = high - low || 1
  const rough = range / (intervals ?? 5)
  const power = 10 ** Math.floor(Math.log10(rough))
  for (const scale of [power, power * 10]) {
    for (const base of intervals ? ALIGNED_STEPS : STEPS) {
      const step = base * scale
      const from = Math.floor(low / step + 1e-9)
      const count = intervals ?? Math.ceil(high / step - 1e-9) - from
      if (step * (from + count) < high - 1e-9 * range || count > 5) continue
      return Array.from({ length: Math.max(count, 1) + 1 }, (_, i) =>
        Number(((from + i) * step).toPrecision(12))
      )
    }
  }
  return [low, high]
}

/** Mọi số cần nằm trong trục; chồng nhau thì tính tổng riêng phần dương và phần âm. */
function axisValues(
  data: readonly Datum[],
  keys: readonly string[],
  stacked: boolean
) {
  return data.flatMap((row) => {
    const values = keys.map((key) => numeric(row, key) ?? 0)
    return stacked
      ? [
          values.reduce((sum, v) => sum + Math.max(v, 0), 0),
          values.reduce((sum, v) => sum + Math.min(v, 0), 0),
        ]
      : values
  })
}

const span = (ticks: readonly number[]): [number, number] => [
  ticks[0] ?? 0,
  ticks[ticks.length - 1] ?? 1,
]
const PERCENT_TICKS = [0, 0.25, 0.5, 0.75, 1]

/** Nhãn số nằm ngang (cột ngang): đầu canh trái, cuối canh phải để không tràn khung. */
function ValueTick({
  x,
  index = 0,
  payload,
  visibleTicksCount = 0,
  format,
}: TickProps & {
  visibleTicksCount?: number
  format: (value: number) => string
}) {
  const plot = usePlotArea()
  const compact = (useChartWidth() ?? 0) < COMPACT
  if (!plot) return null
  // Khung hẹp nhiều mốc: cách một nhãn, đường lưới vẫn đủ.
  if (compact && visibleTicksCount > 5 && index % 2) return null
  return (
    <text
      className={TICK}
      x={x}
      y={plot.y + plot.height + 18}
      textAnchor={
        index === 0
          ? "start"
          : index === visibleTicksCount - 1
            ? "end"
            : "middle"
      }
    >
      {format(Number(payload?.value))}
    </text>
  )
}

/** Nhãn trục dọc, cách vùng vẽ 8. */
function SideTick({
  y,
  payload,
  side = "left",
  format,
}: TickProps & {
  side?: "left" | "right"
  format: (value: unknown) => string
}) {
  const plot = usePlotArea()
  if (!plot) return null
  return (
    <text
      className={TICK}
      x={side === "left" ? plot.x - 8 : plot.x + plot.width + 8}
      y={y}
      dy="0.355em"
      textAnchor={side === "left" ? "end" : "start"}
    >
      {format(payload?.value)}
    </text>
  )
}

/** Nhãn mốc sự kiện: chip nền bg-primary, viền border-secondary. */
function AnnotationChip({
  viewBox,
  label,
}: {
  viewBox?: { x?: number; y?: number }
  label: string
}) {
  return (
    <foreignObject
      x={(viewBox?.x ?? 0) + 4}
      y={(viewBox?.y ?? 0) - 8}
      width={160}
      height={24}
    >
      <span className="inline-block rounded-xs border border-secondary bg-primary px-[5px] py-px text-xs font-medium whitespace-nowrap text-secondary">
        {label}
      </span>
    </foreignObject>
  )
}

type ShapeProps = {
  x?: number
  y?: number
  width?: number
  height?: number
  fill?: string
  index?: number
}

/** Cột bo 2 ở đầu dữ liệu, chồng nhau hở 1; pattern phủ sọc chéo cho chuỗi thứ hai, tư... */
function BarShape({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  fill,
  horizontal,
  gap,
  rounded,
  stripes,
}: ShapeProps & {
  horizontal: boolean
  gap: boolean
  rounded: boolean
  stripes?: string
}) {
  if (!width || !height) return null
  const box = {
    x: horizontal && gap && width > 1 ? x + 1 : x,
    y,
    width: horizontal && gap && width > 1 ? width - 1 : width,
    height: !horizontal && gap && height > 1 ? height - 1 : height,
  }
  const radius: [number, number, number, number] = !rounded
    ? [0, 0, 0, 0]
    : horizontal
      ? [0, 2, 2, 0]
      : [2, 2, 0, 0]
  return (
    <>
      <Rectangle {...box} radius={radius} fill={fill} />
      {stripes && (
        <Rectangle {...box} radius={radius} fill={`url(#${stripes})`} />
      )}
    </>
  )
}

/** Trạng thái chung: chuỗi đang ẩn, định dạng, khung chữ quanh biểu đồ. */
function useSeries(config: ChartConfig) {
  const [hidden, setHidden] = React.useState<readonly string[]>([])
  const keys = Object.keys(config)
  const visible = keys.filter((key) => !hidden.includes(key))
  const toggle = (key: string) =>
    setHidden((prev) => {
      if (prev.includes(key)) return prev.filter((k) => k !== key)
      // Luôn giữ lại ít nhất một chuỗi.
      return keys.length - prev.length > 1 ? [...prev, key] : prev
    })
  return { keys, visible, hidden, toggle }
}

type FrameProps = {
  chart: CartesianChartProps
  series: ReturnType<typeof useSeries>
  swatch: (key: string) => ChartSwatch
  /** Mục thêm ở cuối chú thích và bảng, ví dụ kỳ trước. */
  extra?: { key: string; label: string; color: string }
  rightLabel?: string
  formatFor?: (key: string) => (value: number) => string
  slot: string
  children: React.ComponentProps<typeof ChartContainer>["children"]
}

function Frame({
  chart,
  series,
  swatch,
  extra,
  rightLabel,
  formatFor,
  slot,
  children,
}: FrameProps) {
  const {
    label,
    data,
    index,
    config,
    valueFormatter = defaultFormat,
    showLegend,
    interactiveLegend = false,
    xAxisLabel,
    yAxisLabel,
    chartClassName,
    className,
  } = chart
  const figureProps = domProps(chart)
  const columns = [...series.keys, ...(extra ? [extra.key] : [])]
  const legend = showLegend ?? columns.length > 1
  const axisLabel = "text-sm font-medium text-secondary"
  return (
    <figure
      data-slot={slot}
      aria-label={label}
      className={cn("flex w-full min-w-0 flex-col gap-md", className)}
      {...figureProps}
    >
      {legend && (
        <ChartLegendList
          className="justify-end"
          hidden={series.hidden}
          onToggle={interactiveLegend ? series.toggle : undefined}
          items={[
            ...series.keys.map((key) => ({
              key,
              label: config[key]?.label ?? key,
              color: chartColor(config, key),
              swatch: swatch(key),
            })),
            ...(extra
              ? [{ ...extra, swatch: "dashed" as const, fixed: true }]
              : []),
          ]}
        />
      )}
      <div className="flex min-w-0">
        {yAxisLabel && (
          <span
            className={cn(
              axisLabel,
              "flex w-5 shrink-0 rotate-180 items-center justify-center [writing-mode:vertical-rl]"
            )}
          >
            {yAxisLabel}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <ChartContainer config={config} className={chartClassName}>
            {children}
          </ChartContainer>
          {xAxisLabel && (
            <span className={cn(axisLabel, "block text-center")}>
              {xAxisLabel}
            </span>
          )}
        </div>
        {rightLabel && (
          <span
            className={cn(
              axisLabel,
              "flex w-5 shrink-0 items-center justify-center [writing-mode:vertical-rl]"
            )}
          >
            {rightLabel}
          </span>
        )}
      </div>
      <ChartDataTable
        caption={label}
        columns={[
          xAxisLabel ?? "Category",
          ...columns.map((key) =>
            key === extra?.key ? extra.label : (config[key]?.label ?? key)
          ),
        ]}
        rows={data.map((row) => [
          text(row[index]),
          ...columns.map((key) => {
            const value = numeric(row, key)
            return value == null
              ? "No data"
              : (formatFor?.(key) ?? valueFormatter)(value)
          }),
        ])}
      />
    </figure>
  )
}

/** Thuộc tính HTML còn lại của <figure> sau khi bỏ prop của biểu đồ. */
const OWN = new Set([
  "label",
  "data",
  "index",
  "config",
  "valueFormatter",
  "showLegend",
  "interactiveLegend",
  "showXAxis",
  "showYAxis",
  "showGridLines",
  "showTooltip",
  "xAxisLabel",
  "yAxisLabel",
  "yAxisWidth",
  "referenceLine",
  "annotation",
  "highlight",
  "showDataLabels",
  "animate",
  "chartClassName",
  "className",
  "type",
  "fill",
  "curve",
  "comparison",
  "forecast",
  "layout",
  "pattern",
  "lines",
  "axis",
  "barType",
  "lineValueFormatter",
  "rightAxisLabel",
])
function domProps(props: object): React.ComponentProps<"figure"> {
  return Object.fromEntries(
    Object.entries(props).filter(([key]) => !OWN.has(key))
  )
}

const DIM = 0.3
const GRID = "var(--color-border-secondary)"

/** Các lớp dùng chung của biểu đồ dọc: lưới, hai trục, tooltip, đường mục tiêu, mốc sự kiện. */
function commonLayers({
  chart,
  swatch,
  bars,
  ticks,
  percent = false,
  extra,
  formatFor,
}: {
  chart: CartesianChartProps
  swatch: (key: string) => ChartSwatch
  bars: boolean
  ticks: number[]
  percent?: boolean
  extra?: { key: string; label: string; color: string }
  formatFor?: (key: string) => (value: number) => string
}) {
  const {
    index,
    config,
    valueFormatter = defaultFormat,
    showXAxis = true,
    showYAxis = true,
    showGridLines = true,
    showTooltip = true,
    yAxisWidth = 56,
    referenceLine,
    annotation,
  } = chart
  const axisFormat = percent
    ? (value: unknown) => `${Math.round(Number(value) * 100)}%`
    : (value: unknown) => valueFormatter(Number(value))
  // Tooltip xếp theo thứ tự config, kỳ so sánh ở cuối.
  const order = [...Object.keys(config), ...(extra ? [extra.key] : [])]
  return {
    back: [
      showGridLines && (
        <CartesianGrid key="grid" vertical={false} stroke={GRID} />
      ),
      <XAxis
        key="x"
        dataKey={index}
        scale="band"
        height={showXAxis ? 30 : 8}
        axisLine={false}
        tickLine={false}
        interval="preserveStartEnd"
        tick={showXAxis ? <CategoryTick /> : false}
      />,
      <YAxis
        key="y"
        width={showYAxis ? yAxisWidth : 0}
        axisLine={false}
        tickLine={false}
        interval={0}
        ticks={ticks}
        domain={span(ticks)}
        tick={showYAxis ? <SideTick format={axisFormat} /> : false}
      />,
      showTooltip && (
        <ChartTooltip
          key="tooltip"
          isAnimationActive={false}
          offset={16}
          itemSorter={(item) => order.indexOf(String(item.dataKey))}
          cursor={
            bars
              ? { fill: "var(--color-bg-tertiary)", stroke: "none" }
              : { stroke: "var(--color-border-primary)" }
          }
          content={
            <ChartTooltipContent
              indicator={(key) => (key === extra?.key ? "dashed" : swatch(key))}
              valueFormatter={(value, key) =>
                (formatFor?.(key) ?? valueFormatter)(value)
              }
            />
          }
        />
      ),
    ],
    front: [
      showXAxis && <ActiveCategoryLabel key="active-label" />,
      referenceLine && (
        <ReferenceLine
          key="reference"
          y={referenceLine.value}
          stroke="var(--color-fg-quaternary)"
          strokeDasharray="4 4"
          ifOverflow="visible"
          label={{
            value: referenceLine.label ?? "Target",
            position: "insideBottomRight",
            offset: 2,
            className: cn(
              HALO,
              "fill-(--color-text-tertiary) text-xs font-medium"
            ),
          }}
        />
      ),
      annotation && (
        <ReferenceLine
          key="annotation"
          x={annotation.at}
          stroke="var(--color-fg-tertiary)"
          label={<AnnotationChip label={annotation.label} />}
        />
      ),
    ],
    config,
  }
}

const MARGIN = { top: 8, right: 0, bottom: 0, left: 0 }

/** Tên chuỗi ở điểm cuối của đường. */
function endLabel(count: number, name: React.ReactNode) {
  return function EndLabel(props: {
    x?: number | string
    y?: number | string
    index?: number
  }) {
    if (props.index !== count - 1) return null
    return (
      <text
        x={Number(props.x) - 4}
        y={Number(props.y) - 8}
        textAnchor="end"
        className={cn(
          HALO,
          "fill-(--color-text-secondary) text-xs font-medium"
        )}
      >
        {name}
      </text>
    )
  }
}

const activeDot = (color: string) => ({
  r: 4,
  fill: color,
  stroke: "var(--color-bg-primary)",
  strokeWidth: 2,
})

type Comparison = {
  /** Khoá trong dữ liệu của kỳ trước. */
  key: string
  /** Mặc định "Previous period". */
  label?: string
}
const comparisonOf = (comparison?: Comparison) =>
  comparison && {
    key: comparison.key,
    label: comparison.label ?? "Previous period",
    color: "var(--color-chart-neutral)",
  }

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
    data,
    config,
    type = "default",
    fill = "gradient",
    curve = "linear",
    comparison,
    referenceLine,
    highlight,
    showDataLabels,
    animate = false,
    label,
  } = props
  const id = React.useId().replace(/:/g, "")
  const series = useSeries(config)
  const extra = type === "default" ? comparisonOf(comparison) : undefined
  const swatch = () => "line" as const
  const ticks =
    type === "percent"
      ? PERCENT_TICKS
      : niceAxis([
          ...axisValues(data, series.visible, type === "stacked"),
          ...axisValues(data, extra ? [extra.key] : [], false),
          referenceLine?.value ?? 0,
        ])
  const layers = commonLayers({
    chart: props,
    ticks,
    swatch,
    bars: false,
    percent: type === "percent",
    extra,
  })
  // Nhiều vùng đè nhau (type default) nhạt hơn để không đục: 12%, còn lại 30% (Figma).
  const strength = type === "default" && series.keys.length > 1 ? 0.12 : 0.3
  return (
    <Frame
      chart={props}
      series={series}
      swatch={swatch}
      extra={extra}
      slot="area-chart"
    >
      <RechartsAreaChart
        data={data as Datum[]}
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
            activeDot={activeDot(extra.color)}
            isAnimationActive={animate ? "auto" : false}
          />
        )}
        {layers.front}
      </RechartsAreaChart>
    </Frame>
  )
}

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
  const {
    data,
    index,
    config,
    curve = "linear",
    comparison,
    forecast,
    referenceLine,
    highlight,
    showDataLabels,
    animate = false,
    label,
  } = props
  const series = useSeries(config)
  const extra = comparisonOf(comparison)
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
  const layers = commonLayers({
    chart: props,
    ticks,
    swatch,
    bars: false,
    extra,
  })
  const last = data[data.length - 1]
  const first = series.keys[0]
  return (
    <Frame
      chart={props}
      series={series}
      swatch={swatch}
      extra={extra}
      slot="line-chart"
    >
      <ComposedChart
        data={data as Datum[]}
        margin={MARGIN}
        accessibilityLayer
        aria-label={label}
      >
        {forecast && last && (
          <ReferenceArea
            x1={forecast.from}
            x2={text(last[index])}
            fill="var(--color-bg-secondary)"
            fillOpacity={1}
            label={{
              value: forecast.label ?? "Forecast",
              position: "insideTopLeft",
              offset: 6,
              className: "fill-(--color-text-tertiary) text-xs font-medium",
            }}
          />
        )}
        {layers.back}
        {band && (
          <Area
            dataKey={(row: Datum) => {
              const low = numeric(row, band[0])
              const high = numeric(row, band[1])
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
            dot={false}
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
              dot={false}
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
    </Frame>
  )
}

/** Hình cột của một chuỗi: chuỗi trên cùng (có giá trị) mới bo góc, chuỗi chồng lên chuỗi khác hở 1. */
function barShape({
  keys,
  key,
  data,
  stacked,
  horizontal,
  stripes,
}: {
  keys: readonly string[]
  key: string
  data: readonly Datum[]
  stacked: boolean
  horizontal: boolean
  stripes?: string
}) {
  return function Shape(props: ShapeProps) {
    const row = data[props.index ?? 0] ?? {}
    const filled = keys.filter((k) => numeric(row, k))
    return (
      <BarShape
        x={props.x}
        y={props.y}
        width={props.width}
        height={props.height}
        fill={props.fill}
        horizontal={horizontal}
        gap={stacked && filled[0] !== key}
        rounded={!stacked || filled[filled.length - 1] === key}
        stripes={stripes}
      />
    )
  }
}

/** Giá trị trên đầu cột: cột cao nhất của nhóm, hoặc tổng khi chồng. */
function barLabel({
  keys,
  key,
  data,
  stacked,
  horizontal,
}: {
  keys: readonly string[]
  key: string
  data: readonly Datum[]
  stacked: boolean
  horizontal: boolean
}) {
  return function BarValue(props: {
    x?: number | string
    y?: number | string
    width?: number | string
    height?: number | string
    index?: number
  }) {
    const row = data[props.index ?? 0] ?? {}
    const values = keys.map((k) => numeric(row, k) ?? 0)
    const at = keys.indexOf(key)
    const top = stacked
      ? values.reduce((found, v, i) => (v ? i : found), -1)
      : values.indexOf(Math.max(...values))
    if (at !== top) return null
    const value = stacked ? values.reduce((a, b) => a + b, 0) : values[at]
    const x = Number(props.x)
    const y = Number(props.y)
    const width = Number(props.width)
    const height = Number(props.height)
    // Cột hẹp: cách một nhãn để không đè nhau (Figma mobile).
    const group = stacked ? width : width * keys.length
    if (!horizontal && group < 32 && (props.index ?? 0) % 2) return null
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
        {compactFormat(value)}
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
    data,
    index,
    config,
    type = "default",
    layout = "vertical",
    pattern = false,
    highlight,
    showDataLabels,
    animate = false,
    label,
    valueFormatter = defaultFormat,
    showXAxis = true,
    showYAxis = true,
    showGridLines = true,
    showTooltip = true,
    yAxisWidth = 88,
    referenceLine,
  } = props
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
  const layers = commonLayers({
    chart: props,
    ticks,
    swatch,
    bars: true,
    percent,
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
          })}
        />
      )}
    </Bar>
  ))
  return (
    <Frame chart={props} series={series} swatch={swatch} slot="bar-chart">
      <RechartsBarChart
        data={data as Datum[]}
        // Figma "horizontal" là cột nằm ngang; Recharts gọi là layout="vertical".
        layout={horizontal ? "vertical" : "horizontal"}
        margin={
          horizontal
            ? { ...MARGIN, top: 0, right: showDataLabels ? 40 : 1 }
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
                tick={showYAxis ? <SideTick format={text} /> : false}
              />,
              <XAxis
                key="x"
                type="number"
                height={showXAxis ? 22 : 0}
                axisLine={false}
                tickLine={false}
                interval={0}
                ticks={ticks}
                domain={span(ticks)}
                tick={
                  showXAxis ? (
                    <ValueTick
                      format={
                        percent
                          ? (v) => `${Math.round(v * 100)}%`
                          : valueFormatter
                      }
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
    </Frame>
  )
}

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
    data,
    config,
    lines,
    barType = "default",
    axis = "single",
    rightAxisLabel,
    lineValueFormatter,
    valueFormatter = defaultFormat,
    referenceLine,
    highlight,
    animate = false,
    label,
    showYAxis = true,
    yAxisWidth = 56,
  } = props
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
  const rightTicks = niceAxis(
    axisValues(data, lineKeys, false),
    ticks.length - 1
  )
  const layers = commonLayers({
    chart: props,
    ticks,
    swatch,
    bars: true,
    formatFor,
  })
  return (
    <Frame
      chart={props}
      series={series}
      swatch={swatch}
      rightLabel={rightAxisLabel}
      formatFor={formatFor}
      slot="combo-chart"
    >
      <RechartsBarChart
        data={data as Datum[]}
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
            domain={span(rightTicks)}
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
              dot={false}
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
              dot={false}
              activeDot={activeDot(color)}
              isAnimationActive={animate ? "auto" : false}
            />,
          ]
        })}
        {layers.front}
      </RechartsBarChart>
    </Frame>
  )
}

export { AreaChart, BarChart, ComboChart, LineChart }
export type {
  AreaChartProps,
  BarChartProps,
  CartesianChartProps,
  ComboChartProps,
  LineChartProps,
}
