import * as React from "react"

import { asWritten, ONE_LINE } from "@/registry/healing/lib/inline-text"
import { LabelText, useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ChartLegendRow } from "@/registry/healing/ui/chart-legend-row"

// Phần chung của mọi biểu đồ: màu, chú thích, khung tooltip, bảng số liệu, mốc trục, chữ và cách viết số (docs/mapping/chart.md).
// Không cần Recharts và không có "use client": biểu đồ dựng bằng HTML, SVG lấy thẳng từ đây
// nên vẽ được trong Server Component (useChartText là hook duy nhất, chỉ gọi trong biểu đồ chạy ở trình duyệt).
// chart.tsx xuất lại đủ các tên này cho biểu đồ Recharts.

/** Mỗi khoá là một chuỗi dữ liệu. Thứ tự khoá quyết định màu mặc định, nên giữ nguyên khi lọc bớt chuỗi. */
type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | {
        /** Màu CSS, ví dụ var(--color-chart-neutral). Bỏ trống: chart-1, chart-2... theo thứ tự. */
        color?: string
        theme?: never
      }
    | { color?: never; theme: { light: string; dark: string } }
  )
>

/** Màu phân loại thứ n (từ 0). Quá 8 thì dùng màu trung tính: nên gộp phần dư vào Other. */
function chartHue(index: number) {
  return index >= 0 && index < 8
    ? `var(--color-chart-${index + 1})`
    : "var(--color-chart-neutral)"
}

/** Màu của một chuỗi theo config. */
function chartColor(config: ChartConfig, key: string) {
  const item = config[key]
  if (item?.theme) return `light-dark(${item.theme.light}, ${item.theme.dark})`
  if (item?.color) return item.color
  return chartHue(Object.keys(config).indexOf(key))
}

/** Thang một màu, nhạt đến đậm: độ lớn (Figma chart-seq-1 đến 7). */
const CHART_SEQUENTIAL = [1, 2, 3, 4, 5, 6, 7].map(
  (step) => `var(--color-chart-seq-${step})`
)

/** Thang hai màu quanh một mốc: âm, giữa, dương (Figma chart-div). */
const CHART_DIVERGING = [
  "neg-3",
  "neg-2",
  "neg-1",
  "mid",
  "pos-1",
  "pos-2",
  "pos-3",
].map((step) => `var(--color-chart-div-${step})`)

/**
 * Đổi giá trị thành màu trên thang 7 bậc cách đều. sequential bắt đầu từ 0 (hoặc số âm nhỏ nhất), diverging cân hai phía quanh 0;
 * truyền domain khi muốn khoảng khác, ví dụ nhiệt độ 15 đến 35.
 */
function chartScale(
  values: readonly number[],
  scale: "sequential" | "diverging" = "sequential",
  domain?: readonly [number, number]
) {
  const [low, high] = domain ?? [Math.min(0, ...values), Math.max(0, ...values)]
  const diverging = scale === "diverging"
  const bound = Math.max(Math.abs(low), Math.abs(high)) || 1
  const from = diverging ? -bound : low
  const range = (diverging ? 2 * bound : high - low) || 1
  const colors = diverging ? CHART_DIVERGING : CHART_SEQUENTIAL
  return (value: number) => {
    const level = Math.floor(((value - from) / range) * colors.length)
    return colors[Math.min(colors.length - 1, Math.max(0, level))] ?? ""
  }
}

const chartNumber = (value: number) => value.toLocaleString("en-US")

/** Chữ có sẵn trong biểu đồ: chú thích, tooltip, bảng số liệu. */
const CHART_LABELS = {
  category: "Category",
  name: "Name",
  group: "Group",
  value: "Value",
  size: "Size",
  count: "Count",
  share: "Share",
  total: "Total",
  noData: "No data",
  target: "Target",
  previousPeriod: "Previous period",
  forecast: "Forecast",
  // Category bar, Tracker, Radar, Activity gauge, Calendar heatmap
  current: "Current",
  time: "Time",
  date: "Date",
  status: "Status",
  criteria: "Criteria",
  metric: "Metric",
  region: "Region",
  less: "Less",
  more: "More",
  // Vietnam map
  small: "Small",
  large: "Large",
  hoangSa: "Quần đảo Hoàng Sa",
  truongSa: "Quần đảo Trường Sa",
  // Bullet chart, Bar list
  ofTarget: "of target",
  newTab: "opens in a new tab",
  // Funnel
  step: "Step",
  fromPrevious: "From previous step",
  fromFirst: "From first step",
  converted: "converted",
  // Sankey
  from: "From",
  to: "To",
  shareOfSource: "Share of source",
  // Waterfall
  item: "Item",
  change: "Change",
  increase: "Increase",
  decrease: "Decrease",
  balance: "Running total",
  // Histogram, Box plot
  range: "Range",
  mean: "Mean",
  median: "Median",
  mode: "Most common",
  min: "Min",
  q1: "Q1",
  q3: "Q3",
  max: "Max",
  outliers: "Outliers",
  none: "None",
  samples: "Samples",
  // Candlestick
  open: "Open",
  high: "High",
  low: "Low",
  close: "Close",
  up: "Up",
  down: "Down",
  volume: "Volume",
  // Tracker
  operational: "Operational",
  degraded: "Degraded",
  outage: "Outage",
  // Chart card
  loading: "Loading chart",
  emptyTitle: "No data yet",
  emptyText: "Data will appear here once it is collected.",
  errorTitle: "Couldn’t load data",
  errorText: "Check your connection and try again.",
  retry: "Try again",
  noResultsTitle: "No results",
  noResultsText: "Try changing the filters or date range.",
  clearFilters: "Clear filters",
}

type ChartLabels = Record<keyof typeof CHART_LABELS, string>

type ChartTextProps = {
  /** Ngôn ngữ của số, phần trăm, ngày có sẵn. Mặc định theo LabelsProvider (biểu đồ chạy ở trình duyệt), không có thì en-US. */
  locale?: string
  /** Đổi chữ có sẵn (tiếng Anh) ở chú thích, tooltip và bảng. Một bộ dùng chung được cho mọi biểu đồ. */
  labels?: Partial<ChartLabels>
}

/** Chữ và cách viết số theo ngôn ngữ: number 1,234 · compact 1.2K · percent (0 đến 1) 42% · signed +1,800, −1,500. */
function chartText({ locale = "en-US", labels }: ChartTextProps) {
  return {
    labels: { ...CHART_LABELS, ...labels },
    number: (value: number) => value.toLocaleString(locale),
    compact: (value: number) =>
      value.toLocaleString(locale, {
        notation: "compact",
        maximumFractionDigits: 1,
      }),
    percent: (value: number, digits = 0) =>
      value.toLocaleString(locale, {
        style: "percent",
        maximumFractionDigits: digits,
      }),
  }
}

type ChartText = ReturnType<typeof chartText>

/** Như chartText cho biểu đồ "use client": locale, chữ không truyền thì lấy từ LabelsProvider (nhóm "chart"). */
function useChartText({ locale, labels }: ChartTextProps) {
  return chartText({
    locale: useLocale(locale),
    labels: useLabels("chart", CHART_LABELS, labels),
  })
}

/** Số có dấu: +1,800 và −1,500 (dấu trừ U+2212 rộng bằng dấu cộng). */
const chartSigned = (value: number, format: (value: number) => string) =>
  value > 0
    ? `+${format(value)}`
    : value < 0
      ? `−${format(-value)}`
      : format(value)

const STEPS = [1, 2, 2.5, 5, 10]
const ALIGNED_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10]

/**
 * Mốc trục là số tròn, tối đa 5 khoảng. Luôn có 0, trừ khi zero: false (giá cổ phiếu, toạ độ).
 * intervals: bắt đúng số khoảng này để hai trục trùng đường lưới.
 * whole: dữ liệu toàn số nguyên (đơn hàng, lượt xem) nên mốc cũng nguyên, không có "2.5 đơn hàng".
 */
function niceAxis(
  values: readonly number[],
  {
    intervals,
    zero = true,
    whole = values.every(Number.isInteger),
  }: { intervals?: number; zero?: boolean; whole?: boolean } = {}
) {
  const base = zero || !values.length ? [0] : []
  let low = Math.min(...base, ...values)
  let high = Math.max(...base, ...values)
  if (low === high) {
    // Mọi giá trị như nhau: một điểm, giá đứng yên. Chừa chỗ hai phía để hình không nằm sát mép; toàn số 0 thì trục từ 0 đến 1.
    const room = Math.abs(low) / 2
    low -= room
    high += room || 1
  }
  const range = high - low
  const rough = range / (intervals ?? 5)
  const power = 10 ** Math.floor(Math.log10(rough))
  for (const scale of [power, power * 10]) {
    for (const base of intervals ? ALIGNED_STEPS : STEPS) {
      const step = base * scale
      if (whole && !Number.isInteger(step)) continue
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

/** Chữ của một ô dữ liệu (tên mục, nhãn trục); ô trống là chuỗi rỗng. */
const rowText = (value: unknown) =>
  value == null ? "" : `${value as string | number}`

/** Bề rộng ước tính (px) của chữ 12 px, nhỉnh hơn bề rộng thật vài px. Đủ để biết nhãn có vừa chỗ không. */
const chartTextWidth = (text: string) =>
  [...text].reduce(
    (sum, char) =>
      sum +
      (char > "\u2e7f" || /[MWmw@%]/.test(char)
        ? 12
        : /[ .,:;'|!()[\]/ijlftrI]/.test(char)
          ? 4.5
          : /\p{Lu}/u.test(char)
            ? 9
            : 7.2),
    0
  )

/** square: cột, vùng · line: đường · dot: điểm, lát · dashed: chuỗi so sánh · outline: cột rỗng (nến tăng). */
type ChartSwatch = "square" | "line" | "dot" | "dashed" | "outline"

/** Hình màu trước tên chuỗi trong chú thích và tooltip (Figma Legend item swatch). */
function ChartSwatchMark({
  type = "square",
  color,
}: {
  type?: ChartSwatch
  color?: string
}) {
  if (type === "dashed")
    return (
      <span
        aria-hidden
        className="w-3.5 shrink-0 border-t-2 border-dashed"
        style={{ borderColor: color }}
      />
    )
  if (type === "outline")
    return (
      <span
        aria-hidden
        className="size-2 shrink-0 rounded-xxs border-[1.5px] forced-color-adjust-none"
        style={{ borderColor: color }}
      />
    )
  return (
    <span
      aria-hidden
      className={cn(
        "shrink-0 forced-color-adjust-none",
        type === "line" && "h-[3px] w-3.5 rounded-full",
        type === "square" && "size-2 rounded-xxs",
        type === "dot" && "size-2 rounded-full"
      )}
      style={{ background: color }}
    />
  )
}

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  /** Có màu thì hiện hình màu trước tên. */
  color?: string
  swatch?: ChartSwatch
  /** Icon thay hình màu. */
  icon?: React.ReactNode
}

type ChartTooltipFrameProps = Omit<React.ComponentProps<"div">, "children"> & {
  heading?: React.ReactNode
  rows: readonly ChartTooltipRow[]
}

/** Khung tooltip (Figma: rộng tối thiểu 200, tiêu đề, đường kẻ, mỗi giá trị một dòng). */
function ChartTooltipFrame({
  heading,
  rows,
  className,
  ...props
}: ChartTooltipFrameProps) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "w-max max-w-80 min-w-50 rounded-md bg-primary text-sm shadow-md inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      {...props}
    >
      {heading != null && heading !== "" && (
        <div className="border-b border-secondary px-2xl py-md font-medium text-primary last:border-0">
          {asWritten(heading)}
        </div>
      )}
      {rows.length > 0 && (
        <div className="flex flex-col gap-xs px-2xl py-md">
          {rows.map((row, index) => (
            <div key={index} className="flex items-start gap-md">
              {row.icon ? (
                <span
                  aria-hidden
                  className={cn(MARK_LINE, "text-fg-quaternary [&_svg]:size-4")}
                >
                  {row.icon}
                </span>
              ) : (
                row.color && (
                  <span className={MARK_LINE}>
                    <ChartSwatchMark type={row.swatch} color={row.color} />
                  </span>
                )
              )}
              <span className="min-w-0 flex-1 text-secondary">
                {asWritten(row.label)}
              </span>
              <span className="ps-2xl font-medium text-primary tabular-nums">
                {asWritten(row.value)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

type ChartLegendItem = {
  key: string
  label: React.ReactNode
  color: string
  swatch?: ChartSwatch
  /** Chữ số sau nhãn, ví dụ tỉ lệ của lát. */
  value?: React.ReactNode
  /** Không bật, tắt được (kỳ so sánh, mục tiêu) dù danh sách có onToggle. */
  fixed?: boolean
}

type ChartLegendListProps = Omit<
  React.ComponentProps<"ul">,
  "children" | "hidden" | "onToggle"
> & {
  items: readonly ChartLegendItem[]
  /** Khoá các chuỗi đang ẩn: mục mờ 40% (Figma state=inactive). */
  hidden?: readonly string[]
  /** Có hàm thì mỗi mục là nút bật, tắt chuỗi. */
  onToggle?: (key: string) => void
  orientation?: "horizontal" | "vertical"
  /**
   * Hàng ngang không xuống dòng: dài hơn khung thì cuộn, có hai nút tới lui ở cuối hàng (Figma showSlider). Dùng khi có nhiều
   * chuỗi mà chiều cao phải giữ nguyên.
   */
  scrollButtons?: boolean
}

const LEGEND_ITEM =
  "flex min-h-6 items-start gap-sm rounded-xs px-md py-xs text-start text-xs text-secondary"

/** Ký hiệu màu luôn ở ngang dòng chữ đầu, kể cả khi nhãn xuống nhiều dòng. */
const MARK_LINE = "flex h-lh shrink-0 items-center"

/** Chú thích dọc đứng cạnh vòng: nhãn ngắn thì ôm chữ, nhãn dài xuống dòng, còn dưới 160 thì cả khối xuống dưới vòng. */
const CHART_LEGEND_BESIDE = "max-w-max flex-[1_1_10rem]"

/** Chú thích dạng HTML (Figma Chart legend): mỗi mục cao 24, cách nhau 2, tự xuống dòng; scrollButtons thì giữ một hàng. */
function ChartLegendList({
  items,
  hidden = [],
  onToggle,
  orientation = "horizontal",
  scrollButtons = false,
  className,
  ...props
}: ChartLegendListProps) {
  const vertical = orientation === "vertical"
  const row = scrollButtons && !vertical
  const list = items.map((item) => {
    const off = hidden.includes(item.key)
    const body = (
      <>
        <span className={MARK_LINE}>
          <ChartSwatchMark type={item.swatch} color={item.color} />
        </span>
        <span className="min-w-0">{asWritten(item.label)}</span>
        {item.value != null && (
          <span className="font-medium text-primary tabular-nums">
            {asWritten(item.value)}
          </span>
        )}
      </>
    )
    return (
      <li key={item.key} className={cn("max-w-full", row && "shrink-0")}>
        {onToggle && !item.fixed ? (
          <button
            type="button"
            aria-pressed={!off}
            onClick={() => onToggle(item.key)}
            className={cn(
              LEGEND_ITEM,
              "cursor-pointer transition-colors duration-100 outline-none hover:bg-tertiary hover:forced-hover focus-visible:shadow-focus-ring motion-reduce:transition-none",
              off && "[&>*]:opacity-40"
            )}
          >
            {body}
          </button>
        ) : (
          <span className={cn(LEGEND_ITEM, off && "[&>*]:opacity-40")}>
            {body}
          </span>
        )}
      </li>
    )
  })
  if (row)
    return (
      <ChartLegendRow className={className} {...props}>
        {list}
      </ChartLegendRow>
    )
  return (
    <ul
      data-slot="chart-legend"
      className={cn(
        "flex max-w-full min-w-0 gap-xxs",
        vertical ? "flex-col items-start" : "flex-wrap items-center",
        className
      )}
      {...props}
    >
      {list}
    </ul>
  )
}

/** Chú thích của thang màu: Less, các bậc màu, More. Trang trí, số liệu nằm ở bảng và tooltip. */
function ChartScaleLegend({
  colors = CHART_SEQUENTIAL,
  low = (
    <LabelText component="chart" name="less">
      {CHART_LABELS.less}
    </LabelText>
  ),
  high = (
    <LabelText component="chart" name="more">
      {CHART_LABELS.more}
    </LabelText>
  ),
  noData,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  colors?: readonly string[]
  low?: React.ReactNode
  high?: React.ReactNode
  /** Chữ và màu của phần không có số liệu, ví dụ nước không có trong data. */
  noData?: { label: React.ReactNode; color: string }
}) {
  const swatch = (color: string, edge?: string) => (
    <span
      key={color}
      className={cn(
        "size-3 shrink-0 rounded-xxs forced-color-adjust-none",
        edge
      )}
      style={{ background: color }}
    />
  )
  return (
    <div
      data-slot="chart-scale-legend"
      aria-hidden
      className={cn(
        "flex items-center gap-x-2xl gap-y-xs text-xs text-quaternary",
        className
      )}
      {...props}
    >
      {noData && (
        <span className="flex items-center gap-sm">
          {swatch(
            noData.color,
            "forced-colors:border forced-colors:border-[GrayText]"
          )}
          {asWritten(noData.label)}
        </span>
      )}
      {/* Một nhóm: khung hẹp xuống dòng thì thang màu không tách khỏi hai chữ đầu, cuối. */}
      <span className="flex items-center gap-sm">
        <span>{asWritten(low)}</span>
        {colors.map((color) => swatch(color))}
        <span>{asWritten(high)}</span>
      </span>
    </div>
  )
}

/** Tên trục dọc, chữ xoay theo trục. Dài hơn vùng vẽ thì có dấu ba chấm, không kéo cả biểu đồ cao thêm. */
function ChartAxisLabel({
  side = "left",
  children,
  className,
  ...props
}: React.ComponentProps<"span"> & { side?: "left" | "right" }) {
  return (
    <span
      data-slot="chart-axis-label"
      className={cn(
        "relative w-5 shrink-0 text-sm font-medium text-secondary",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "absolute inset-0 overflow-y-clip text-center text-ellipsis whitespace-nowrap [writing-mode:vertical-rl]",
          side === "left" && "rotate-180"
        )}
      >
        {asWritten(children)}
      </span>
    </span>
  )
}

/** Nhãn và số ở giữa vòng: nằm gọn trong lòng vòng (width), nhãn dài xuống tối đa hai dòng. */
function ChartCenter({
  label,
  value,
  width,
  labelClassName,
  valueClassName,
}: {
  label?: React.ReactNode
  value?: React.ReactNode
  /** Bề rộng của lòng vòng ở ngang tầm chữ. */
  width: number
  labelClassName?: string
  valueClassName?: string
}) {
  if (!label && !value) return null
  return (
    <div
      data-slot="chart-center"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
    >
      {label && (
        // Chừa đệm hai bên: dòng canh giữa đặt dấu ba chấm lấn ra ngoài vài px, không có đệm thì dấu bị cắt.
        <span
          className={cn(
            "line-clamp-2 px-xs font-medium text-tertiary",
            labelClassName
          )}
          style={{ maxWidth: width + 8 }}
        >
          {asWritten(label)}
        </span>
      )}
      {value && (
        <span
          className={cn(ONE_LINE, "font-semibold text-primary", valueClassName)}
          style={{ maxWidth: width }}
        >
          {asWritten(value)}
        </span>
      )}
    </div>
  )
}

type ChartDataTableProps = {
  caption: string
  columns: readonly React.ReactNode[]
  rows: readonly (readonly React.ReactNode[])[]
  className?: string
}

/** Bảng dữ liệu của biểu đồ. Mặc định chỉ trình đọc màn hình thấy; truyền className="not-sr-only" để hiện. */
function ChartDataTable({
  caption,
  columns,
  rows,
  className,
}: ChartDataTableProps) {
  return (
    <div data-slot="chart-data-table" className={cn("sr-only", className)}>
      <table className="w-full text-sm text-secondary [&_td]:py-sm [&_th]:py-sm [&_th]:text-start [&_th]:font-medium">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column, i) => (
              <th key={i} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-secondary">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="tabular-nums">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export {
  CHART_DIVERGING,
  CHART_LEGEND_BESIDE,
  CHART_SEQUENTIAL,
  ChartAxisLabel,
  ChartCenter,
  ChartDataTable,
  ChartLegendList,
  ChartScaleLegend,
  ChartSwatchMark,
  ChartTooltipFrame,
  chartColor,
  chartHue,
  chartNumber,
  chartScale,
  chartSigned,
  chartText,
  chartTextWidth,
  niceAxis,
  rowText,
  useChartText,
}
export type {
  ChartConfig,
  ChartDataTableProps,
  ChartLabels,
  ChartLegendItem,
  ChartLegendListProps,
  ChartSwatch,
  ChartText,
  ChartTextProps,
  ChartTooltipFrameProps,
  ChartTooltipRow,
}
