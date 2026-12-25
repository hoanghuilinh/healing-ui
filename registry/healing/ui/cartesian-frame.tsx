"use client"

import * as React from "react"
import {
  CartesianGrid,
  DefaultZIndexes,
  Rectangle,
  ReferenceLine,
  useActiveTooltipLabel,
  useChartWidth,
  useIsTooltipActive,
  usePlotArea,
  useXAxisScale,
  useYAxisScale,
  XAxis,
  YAxis,
  ZIndexLayer,
} from "recharts"

import { cn } from "@/registry/healing/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/registry/healing/ui/chart"
import {
  ChartDataTable,
  ChartLegendList,
  ChartTooltipFrame,
  chartColor,
  useChartText,
  type ChartConfig,
  type ChartLegendItem,
  type ChartSwatch,
  type ChartText,
  type ChartTextProps,
  type ChartTooltipRow,
} from "@/registry/healing/ui/chart-base"

// Khung chung của biểu đồ có trục X danh mục dựng bằng Recharts: area, line, bar, combo, histogram, waterfall, box plot,
// candlestick (docs/mapping/chart.md).
// Số đo Figma: vùng vẽ 240, lưới lùi 8 trên và dưới, trục X 22, trục Y 48 + 8; hẹp hơn 480 thì cao 200, trục X chỉ đầu và cuối.

type Datum = Record<string, unknown>
type Curve = "linear" | "smooth" | "step"
const CURVE = { linear: "linear", smooth: "monotone", step: "step" } as const

/** Dưới bề rộng này trục X chỉ hiện nhãn đầu và cuối (Figma breakpoint mobile). */
const COMPACT = 480
const TICK = "fill-(--color-text-quaternary) text-xs"
/** Nhãn trên vùng vẽ có quầng nền để đọc được khi đè lên đường. */
const HALO = "stroke-(--color-bg-primary) stroke-[3px] [paint-order:stroke]"
const GRID = "var(--color-border-secondary)"
const MARGIN = { top: 8, right: 0, bottom: 0, left: 0 }
/** Chuỗi không được làm nổi (Figma highlightSeries). */
const DIM = 0.3

type CartesianChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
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

/** Khoá của CartesianChartProps: bỏ ra để phần còn lại là thuộc tính HTML của <figure>. */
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
  "locale",
  "labels",
])

const rowText = (value: unknown) => (value == null ? "" : String(value))
const rowNumber = (row: Datum, key: string) => {
  const value = row[key]
  return typeof value === "number" ? value : null
}

/** Mọi số cần nằm trong trục; chồng nhau thì tính tổng riêng phần dương và phần âm. */
function axisValues(
  data: readonly Datum[],
  keys: readonly string[],
  stacked: boolean
) {
  return data.flatMap((row) => {
    const values = keys.map((key) => rowNumber(row, key) ?? 0)
    return stacked
      ? [
          values.reduce((sum, v) => sum + Math.max(v, 0), 0),
          values.reduce((sum, v) => sum + Math.min(v, 0), 0),
        ]
      : values
  })
}

const axisDomain = (ticks: readonly number[]): [number, number] => [
  ticks[0] ?? 0,
  ticks[ticks.length - 1] ?? 1,
]

type TickProps = {
  x?: number | string
  y?: number | string
  index?: number
  payload?: { value?: unknown }
}

/** Vị trí nhãn của điểm đang trỏ trên trục danh mục. */
function useActiveLabelX() {
  const label = useActiveTooltipLabel()
  const shown = useIsTooltipActive()
  const scale = useXAxisScale()
  if (!shown || label == null) return null
  const x = scale?.(label, { position: "middle" })
  return x == null ? null : { x, label: rowText(label) }
}

/** Mỗi nhãn cần ngần này bề rộng khi trục có nhiều mốc (Figma Candlestick: ô 58 thì cách một nhãn). */
const LABEL_SPACE = 72

/** Bề rộng của nhãn 12 px dài nhất, ước theo 7 px mỗi ký tự: đủ để biết nhãn có vừa ô không. */
const labelWidth = (labels: readonly string[]) =>
  Math.max(0, ...labels.map((label) => label.length)) * 7

/** Nhãn trục danh mục nằm ngang; khung hẹp không đủ chỗ thì chỉ hiện đầu và cuối. Nhường chỗ cho nhãn đang trỏ. */
function CategoryTick({
  x,
  index = 0,
  payload,
  visibleTicksCount = 0,
  count = 0,
  even = false,
}: TickProps & {
  /** Recharts tự truyền: số nhãn còn lại sau khi bỏ nhãn đè nhau. */
  visibleTicksCount?: number
  /** Tổng số mốc của trục. */
  count?: number
  /** Trục có quá nhiều mốc: cách đều vài mốc mới hiện một nhãn. */
  even?: boolean
}) {
  const plot = usePlotArea()
  const compact = (useChartWidth() ?? 0) < COMPACT
  const active = useActiveLabelX()
  if (!plot) return null
  const step = even
    ? Math.ceil(LABEL_SPACE / (plot.width / visibleTicksCount))
    : 1
  const ends = compact && (step > 1 || visibleTicksCount < count)
  const first = index === 0
  const last = index === visibleTicksCount - 1
  if (ends ? !first && !last : index % step) return null
  const edge = ends ? (first ? plot.x : plot.x + plot.width) : Number(x)
  if (active && Math.abs(active.x - edge) < (ends ? 48 : 24)) return null
  return (
    <text
      className={TICK}
      x={edge}
      y={plot.y + plot.height + 26}
      textAnchor={ends ? (first ? "start" : "end") : "middle"}
    >
      {rowText(payload?.value)}
    </text>
  )
}

/**
 * Số đo để biểu đồ tự vẽ hình trong vùng vẽ (thác nước, hộp, nến): bề rộng ô danh mục, tâm ô thứ n, giá trị thành toạ độ y.
 * Recharts làm tròn bề rộng cột xuống số nguyên nên hình tự vẽ lấy số đo từ đây.
 */
function usePlotScale(count: number) {
  const plot = usePlotArea()
  const y = useYAxisScale()
  if (!plot || !y || !count) return null
  const slot = plot.width / count
  return {
    plot,
    slot,
    x: (index: number) => plot.x + (index + 0.5) * slot,
    y: (value: number) => y(value) ?? 0,
  }
}

/** Hình của <Bar> chỉ giữ chỗ cho tooltip và phím mũi tên; hình thật do PlotLayer vẽ. */
const noShape = () => null

/** Lớp hình tự vẽ (số đo lấy từ usePlotScale): cùng lớp với cột của Recharts, nằm trên dải nền của tooltip. */
function PlotLayer({ children }: { children: React.ReactNode }) {
  return <ZIndexLayer zIndex={DefaultZIndexes.bar}>{children}</ZIndexLayer>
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
        <span className="rounded-full bg-quaternary px-sm py-xxs text-xs whitespace-nowrap text-primary forced-edge">
          {active.label}
        </span>
      </div>
    </foreignObject>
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
  opacity?: number | string
  index?: number
}

/** Cột bo 2 ở đầu dữ liệu, chồng nhau hở 1; stripes phủ sọc chéo cho chuỗi thứ hai, tư... */
function BarShape({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  fill,
  opacity,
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
    <g opacity={opacity}>
      <Rectangle {...box} radius={radius} fill={fill} />
      {stripes && (
        <Rectangle {...box} radius={radius} fill={`url(#${stripes})`} />
      )}
    </g>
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
    const filled = keys.filter((k) => rowNumber(row, k))
    return (
      <BarShape
        x={props.x}
        y={props.y}
        width={props.width}
        height={props.height}
        fill={props.fill}
        opacity={props.opacity}
        horizontal={horizontal}
        gap={stacked && filled[0] !== key}
        rounded={!stacked || filled[filled.length - 1] === key}
        stripes={stripes}
      />
    )
  }
}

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

/** Kỳ so sánh: chuỗi nét đứt màu trung tính, không nằm trong config. */
type ExtraSeries = { key: string; label: string; color: string }
type Comparison = {
  /** Khoá trong dữ liệu của kỳ trước. */
  key: string
  /** Mặc định labels.previousPeriod ("Previous period"). */
  label?: string
}
const comparisonOf = (
  comparison: Comparison | undefined,
  text: ChartText
): ExtraSeries | undefined =>
  comparison && {
    key: comparison.key,
    label: comparison.label ?? text.labels.previousPeriod,
    color: "var(--color-chart-neutral)",
  }

/** Trạng thái chung: chuỗi đang ẩn, chuỗi còn hiện. */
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

type CartesianFrameProps = {
  chart: CartesianChartProps
  series: ReturnType<typeof useSeries>
  swatch: (key: string) => ChartSwatch
  /** Mục thêm ở cuối chú thích và bảng, ví dụ kỳ trước. */
  extra?: ExtraSeries
  /** Chú thích riêng, thay cho danh sách theo config (cột tăng, giảm, tổng). */
  legend?: readonly ChartLegendItem[]
  /** Bảng số liệu riêng, thay cho mỗi chuỗi một cột. summary: câu tóm tắt đọc trước bảng. */
  table?: {
    summary?: string
    columns: readonly React.ReactNode[]
    rows: readonly (readonly React.ReactNode[])[]
  }
  rightLabel?: string
  formatFor?: (key: string) => (value: number) => string
  slot: string
  /** Cỡ vẽ trước khi đo được khung, khi khung cao khác mặc định. */
  initialDimension?: React.ComponentProps<
    typeof ChartContainer
  >["initialDimension"]
  children: React.ComponentProps<typeof ChartContainer>["children"]
}

/** Khung chữ quanh biểu đồ: chú thích, tên hai trục, vùng vẽ, bảng số liệu ẩn. */
function CartesianFrame({
  chart,
  series,
  swatch,
  extra,
  legend: legendItems,
  table,
  rightLabel,
  formatFor,
  slot,
  initialDimension,
  children,
}: CartesianFrameProps) {
  const {
    label,
    data,
    index,
    config,
    valueFormatter,
    showLegend,
    interactiveLegend = false,
    xAxisLabel,
    yAxisLabel,
    chartClassName,
    className,
  } = chart
  const figureProps = Object.fromEntries(
    Object.entries(chart).filter(([key]) => !OWN.has(key))
  )
  const text = useChartText(chart)
  const format = valueFormatter ?? text.number
  const columns = [...series.keys, ...(extra ? [extra.key] : [])]
  const items: readonly ChartLegendItem[] = legendItems ?? [
    ...series.keys.map((key) => ({
      key,
      label: config[key]?.label ?? key,
      color: chartColor(config, key),
      swatch: swatch(key),
    })),
    ...(extra ? [{ ...extra, swatch: "dashed" as const, fixed: true }] : []),
  ]
  const axisLabel = "text-sm font-medium text-secondary"
  return (
    <figure
      data-slot={slot}
      aria-label={label}
      className={cn("flex w-full min-w-0 flex-col gap-md", className)}
      {...figureProps}
    >
      {(showLegend ?? items.length > 1) && (
        <ChartLegendList
          className="justify-end"
          hidden={series.hidden}
          onToggle={interactiveLegend ? series.toggle : undefined}
          items={items}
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
          <ChartContainer
            config={config}
            className={chartClassName}
            initialDimension={initialDimension}
          >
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
        caption={table?.summary ? `${label}. ${table.summary}` : label}
        columns={
          table?.columns ?? [
            xAxisLabel ?? text.labels.category,
            ...columns.map((key) =>
              key === extra?.key ? extra.label : (config[key]?.label ?? key)
            ),
          ]
        }
        rows={
          table?.rows ??
          data.map((row) => [
            rowText(row[index]),
            ...columns.map((key) => {
              const value = rowNumber(row, key)
              return value == null
                ? text.labels.noData
                : (formatFor?.(key) ?? format)(value)
            }),
          ])
        }
      />
    </figure>
  )
}

/** Tooltip tự đặt dòng theo cả bản ghi đang trỏ (hộp, nến, cột thác nước), không phải mỗi chuỗi một dòng. */
function DatumTooltip({
  active,
  payload,
  label,
  rows,
  heading,
}: {
  /** Recharts tự truyền. */
  active?: boolean
  /** Recharts tự truyền. */
  payload?: readonly { payload?: Datum }[]
  /** Recharts tự truyền. */
  label?: React.ReactNode
  rows: (datum: Datum) => readonly ChartTooltipRow[]
  heading?: (datum: Datum) => React.ReactNode
}) {
  const datum = payload?.[0]?.payload
  if (!active || !datum) return null
  return (
    <ChartTooltipFrame heading={heading?.(datum) ?? label} rows={rows(datum)} />
  )
}

/** Các lớp dùng chung của biểu đồ dọc: lưới, hai trục, tooltip (vẽ sau), đường mục tiêu, mốc sự kiện (vẽ trước). */
function cartesianLayers({
  chart,
  text,
  swatch,
  bars,
  ticks,
  percent = false,
  extra,
  formatFor,
  tooltip,
  tick,
  below = 0,
}: {
  chart: CartesianChartProps
  /** Chữ và cách viết số của biểu đồ, lấy từ useChartText. */
  text: ChartText
  swatch: (key: string) => ChartSwatch
  bars: boolean
  ticks: number[]
  percent?: boolean
  extra?: ExtraSeries
  formatFor?: (key: string) => (value: number) => string
  /** Nội dung tooltip riêng, ví dụ <DatumTooltip rows={…} />. */
  tooltip?: React.ReactElement
  /** Nhãn trục X riêng: nhận đủ mọi mốc rồi tự chọn mốc nào hiện. */
  tick?: React.ReactElement<SVGElement>
  /** Chừa ngần này px ở đáy vùng vẽ cho một hàng khác cùng trục X (khối lượng dưới nến). */
  below?: number
}) {
  const {
    index,
    config,
    valueFormatter = text.number,
    showXAxis = true,
    showYAxis = true,
    showGridLines = true,
    showTooltip = true,
    yAxisWidth = 56,
    referenceLine,
    annotation,
  } = chart
  const axisFormat = percent
    ? (value: unknown) => text.percent(Number(value))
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
        interval={tick ? 0 : "preserveStartEnd"}
        tick={
          showXAxis
            ? (tick ?? <CategoryTick count={chart.data.length} />)
            : false
        }
      />,
      <YAxis
        key="y"
        width={showYAxis ? yAxisWidth : 0}
        axisLine={false}
        tickLine={false}
        interval={0}
        ticks={ticks}
        domain={axisDomain(ticks)}
        padding={{ bottom: below }}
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
            tooltip ?? (
              <ChartTooltipContent
                indicator={(key) =>
                  key === extra?.key ? "dashed" : swatch(key)
                }
                valueFormatter={(value, key) =>
                  (formatFor?.(key) ?? valueFormatter)(value)
                }
              />
            )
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
            value: referenceLine.label ?? text.labels.target,
            position: "insideBottomLeft",
            offset: 2,
            // Recharts ghi fill thẳng vào style của chữ: class fill-* không đè được.
            fill: "var(--color-text-tertiary)",
            className: cn(HALO, "text-xs font-medium"),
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
  }
}

export {
  axisDomain,
  axisValues,
  activeDot,
  barShape,
  cartesianLayers,
  CartesianFrame,
  CategoryTick,
  COMPACT,
  comparisonOf,
  CURVE,
  DatumTooltip,
  DIM,
  endLabel,
  labelWidth,
  GRID,
  HALO,
  MARGIN,
  noShape,
  PlotLayer,
  rowNumber,
  rowText,
  SideTick,
  TICK,
  useActiveLabelX,
  usePlotScale,
  useSeries,
}
export type {
  CartesianChartProps,
  Comparison,
  Curve,
  Datum,
  ShapeProps,
  TickProps,
}
