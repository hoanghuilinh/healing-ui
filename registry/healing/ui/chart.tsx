"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/registry/healing/lib/utils"

// Chart: khung chung của mọi biểu đồ, theo API shadcn Chart (Recharts 3) và Figma Chart legend 17046:2652,
// Legend item 17045:2553, Chart marker 8100:193259 (docs/mapping/chart.md, Claude tự duyệt theo A13 ngày 22/12/2026).
// Khác shadcn: màu mặc định chart-1 đến chart-8 theo thứ tự config; màu đặt bằng biến CSS trên khung, không chèn thẻ <style>;
// thêm ChartLegendList (chú thích HTML, bấm được) và ChartDataTable (bảng dữ liệu cho trình đọc màn hình).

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

/** Màu của một chuỗi. Quá 8 chuỗi thì dùng màu trung tính: nên gộp phần dư vào Other. */
function chartColor(config: ChartConfig, key: string) {
  const item = config[key]
  if (item?.theme) return `light-dark(${item.theme.light}, ${item.theme.dark})`
  if (item?.color) return item.color
  const index = Object.keys(config).indexOf(key)
  return index >= 0 && index < 8
    ? `var(--color-chart-${index + 1})`
    : "var(--color-chart-neutral)"
}

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error("useChart phải nằm trong <ChartContainer>")
  return context
}

type ChartContainerProps = React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  /** Cỡ dùng để vẽ trước khi đo được khung (SSR). */
  initialDimension?: { width: number; height: number }
}

/** Khung co giãn: cao theo className (mặc định 262, dưới 480 còn 222). Đặt var(--color-<khoá>) cho từng chuỗi. */
function ChartContainer({
  config,
  className,
  style,
  children,
  initialDimension = { width: 640, height: 262 },
  ...props
}: ChartContainerProps) {
  const value = React.useMemo(() => ({ config }), [config])
  const colors = Object.fromEntries(
    Object.keys(config).map((key) => [
      `--color-${key}`,
      chartColor(config, key),
    ])
  )
  return (
    <ChartContext.Provider value={value}>
      <div data-slot="chart" className="@container w-full min-w-0">
        <div
          data-slot="chart-container"
          className={cn(
            "h-[222px] w-full min-w-0 text-xs @[480px]:h-[262px]",
            "[&_.recharts-cartesian-grid_line]:stroke-(--color-border-secondary)",
            "[&_.recharts-polar-grid_:is(line,path,circle)]:stroke-(--color-border-secondary)",
            "[&_.recharts-cartesian-axis-tick_text]:fill-(--color-text-quaternary)",
            "[&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none",
            "[&_.recharts-surface]:rounded-sm [&_.recharts-surface]:outline-none [&_.recharts-surface:focus-visible]:shadow-focus-ring",
            className
          )}
          style={{ ...colors, ...style } as React.CSSProperties}
          {...props}
        >
          {/* Recharts gọi Math.random(): Next (Cache Components) cần Suspense mới dựng được trang tĩnh. Khung đã có cỡ sẵn. */}
          <React.Suspense fallback={null}>
            <RechartsPrimitive.ResponsiveContainer
              width="100%"
              height="100%"
              initialDimension={initialDimension}
            >
              {children}
            </RechartsPrimitive.ResponsiveContainer>
          </React.Suspense>
        </div>
      </div>
    </ChartContext.Provider>
  )
}

/** square: cột, vùng · line: đường · dot: điểm, lát · dashed: chuỗi so sánh (Figma Legend item swatch). */
type ChartSwatch = "square" | "line" | "dot" | "dashed"

function Swatch({ type, color }: { type: ChartSwatch; color?: string }) {
  if (type === "dashed")
    return (
      <span
        aria-hidden
        className="w-3.5 shrink-0 border-t-2 border-dashed"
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

/** Recharts Tooltip. Nội dung đặt bằng content={<ChartTooltipContent />}. */
const ChartTooltip = RechartsPrimitive.Tooltip

type TooltipItem = {
  dataKey?: unknown
  name?: unknown
  value?: unknown
  color?: string
  type?: string
  payload?: Record<string, unknown>
}

type ChartTooltipContentProps = Omit<React.ComponentProps<"div">, "color"> & {
  /** Recharts tự truyền. */
  active?: boolean
  /** Recharts tự truyền. */
  payload?: readonly TooltipItem[]
  /** Recharts tự truyền. */
  label?: React.ReactNode
  /** Hình trước tên chuỗi, hoặc hàm theo khoá chuỗi. Mặc định square. */
  indicator?: ChartSwatch | ((key: string) => ChartSwatch)
  hideLabel?: boolean
  hideIndicator?: boolean
  /** Khoá lấy tên chuỗi trong dữ liệu (biểu đồ tròn dùng "name"). */
  nameKey?: string
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
  /** Đổi số thành chữ. Mặc định toLocaleString. */
  valueFormatter?: (value: number, key: string) => string
}

function keyOf(item: TooltipItem, nameKey?: string) {
  const named = nameKey ? item.payload?.[nameKey] : undefined
  return String(named ?? item.dataKey ?? item.name ?? "value")
}

/** Khung tooltip (Figma: rộng tối thiểu 200, tiêu đề, đường kẻ, mỗi chuỗi một dòng). */
function ChartTooltipContent({
  active,
  payload,
  label,
  indicator = "square",
  hideLabel = false,
  hideIndicator = false,
  nameKey,
  labelFormatter,
  valueFormatter = (value) => value.toLocaleString("en-US"),
  className,
  style,
}: ChartTooltipContentProps) {
  const { config } = useChart()
  const items = payload?.filter((item) => item.type !== "none") ?? []
  if (!active || !items.length) return null
  const title =
    typeof label === "string" && config[label]?.label
      ? config[label].label
      : label
  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "w-max max-w-80 min-w-50 rounded-md bg-primary text-sm shadow-md inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      style={style}
    >
      {!hideLabel && title != null && title !== "" && (
        <div className="border-b border-secondary px-2xl py-md font-medium text-primary">
          {labelFormatter ? labelFormatter(title) : title}
        </div>
      )}
      <div className="flex flex-col gap-xs px-2xl py-md">
        {items.map((item, index) => {
          const key = keyOf(item, nameKey)
          const Icon = config[key]?.icon
          return (
            <div key={`${key}-${index}`} className="flex items-center gap-md">
              {Icon ? (
                <span
                  aria-hidden
                  className="shrink-0 text-fg-quaternary [&_svg]:size-4"
                >
                  <Icon />
                </span>
              ) : (
                !hideIndicator && (
                  <Swatch
                    type={
                      typeof indicator === "function"
                        ? indicator(key)
                        : indicator
                    }
                    color={key in config ? chartColor(config, key) : item.color}
                  />
                )
              )}
              <span className="flex-1 text-secondary">
                {config[key]?.label ?? String(item.name ?? key)}
              </span>
              <span className="ps-2xl font-medium text-primary tabular-nums">
                {typeof item.value === "number"
                  ? valueFormatter(item.value, key)
                  : Array.isArray(item.value)
                    ? item.value
                        .map((v) => valueFormatter(Number(v), key))
                        .join(" – ")
                    : String(item.value ?? "")}
              </span>
            </div>
          )
        })}
      </div>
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
}

const LEGEND_ITEM =
  "flex min-h-6 items-center gap-sm rounded-xs px-md py-xs text-start text-xs text-secondary"

/** Chú thích dạng HTML (Figma Chart legend): mỗi mục cao 24, cách nhau 2, tự xuống dòng. */
function ChartLegendList({
  items,
  hidden = [],
  onToggle,
  orientation = "horizontal",
  className,
  ...props
}: ChartLegendListProps) {
  return (
    <ul
      data-slot="chart-legend"
      className={cn(
        "flex gap-xxs",
        orientation === "vertical"
          ? "flex-col items-start"
          : "flex-wrap items-center",
        className
      )}
      {...props}
    >
      {items.map((item) => {
        const off = hidden.includes(item.key)
        const body = (
          <>
            <Swatch type={item.swatch ?? "square"} color={item.color} />
            <span>{item.label}</span>
            {item.value != null && (
              <span className="font-medium text-primary tabular-nums">
                {item.value}
              </span>
            )}
          </>
        )
        return (
          <li key={item.key}>
            {onToggle && !item.fixed ? (
              <button
                type="button"
                aria-pressed={!off}
                onClick={() => onToggle(item.key)}
                className={cn(
                  LEGEND_ITEM,
                  "cursor-pointer transition-colors duration-100 outline-none hover:bg-tertiary focus-visible:shadow-focus-ring motion-reduce:transition-none",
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
      })}
    </ul>
  )
}

/** Recharts Legend, dùng khi tự ghép biểu đồ: content={<ChartLegendContent />}. */
const ChartLegend = RechartsPrimitive.Legend

type ChartLegendContentProps = Omit<ChartLegendListProps, "items"> & {
  /** Recharts tự truyền. */
  payload?: readonly {
    dataKey?: unknown
    value?: unknown
    color?: string
    type?: string
  }[]
  /** Recharts tự truyền. */
  verticalAlign?: "top" | "middle" | "bottom"
  nameKey?: string
  swatch?: ChartSwatch
}

function ChartLegendContent({
  payload,
  verticalAlign = "bottom",
  nameKey,
  swatch,
  className,
  hidden,
  onToggle,
  orientation,
}: ChartLegendContentProps) {
  const { config } = useChart()
  const items = (payload ?? [])
    .filter((item) => item.type !== "none")
    .map((item) => {
      const key = String(nameKey ? item.value : (item.dataKey ?? item.value))
      return {
        key,
        label: config[key]?.label ?? key,
        color: key in config ? chartColor(config, key) : (item.color ?? ""),
        swatch,
      }
    })
  if (!items.length) return null
  return (
    <ChartLegendList
      items={items}
      hidden={hidden}
      onToggle={onToggle}
      orientation={orientation}
      className={cn(
        "justify-center",
        verticalAlign === "top" ? "pb-md" : "pt-md",
        className
      )}
    />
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
  ChartContainer,
  ChartDataTable,
  ChartLegend,
  ChartLegendContent,
  ChartLegendList,
  ChartTooltip,
  ChartTooltipContent,
  chartColor,
  useChart,
}
export type {
  ChartConfig,
  ChartContainerProps,
  ChartDataTableProps,
  ChartLegendContentProps,
  ChartLegendItem,
  ChartLegendListProps,
  ChartSwatch,
  ChartTooltipContentProps,
}
