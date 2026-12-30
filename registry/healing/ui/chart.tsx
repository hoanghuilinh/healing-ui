"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/registry/healing/lib/utils"
import {
  ChartDataTable,
  ChartLegendList,
  ChartTooltipFrame,
  chartColor,
  chartNumber,
  rowText,
  type ChartConfig,
  type ChartDataTableProps,
  type ChartLegendItem,
  type ChartLegendListProps,
  type ChartSwatch,
} from "@/registry/healing/ui/chart-base"

// Chart: khung chung của biểu đồ Recharts, theo API shadcn Chart (Recharts 3) và Figma Chart legend 17046:2652,
// Legend item 17045:2553, Chart marker 8100:193259 (docs/mapping/chart.md).
// Khác shadcn: màu mặc định chart-1 đến chart-8 theo thứ tự config; màu đặt bằng biến CSS trên khung, không chèn thẻ <style>;
// thêm ChartLegendList (chú thích HTML, bấm được) và ChartDataTable (bảng dữ liệu cho trình đọc màn hình), nằm ở chart-base.

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context)
    throw new Error("useChart must be used inside <ChartContainer>.")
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

/**
 * Khung co giãn: cao 262, dưới 480 còn 222; đổi bằng một class chiều cao, ví dụ h-80. Đặt var(--color-<khoá>) cho từng chuỗi.
 */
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
            // Chiều cao mặc định nằm trong biến nên một class h-… của nơi dùng thay được ở mọi bề rộng.
            "h-(--chart-height) w-full min-w-0 text-xs [--chart-height:var(--chart-height-small,222px)] @[480px]:[--chart-height:262px]",
            "[&_.recharts-cartesian-grid_line]:stroke-(--color-border-secondary)",
            "[&_.recharts-polar-grid_:is(line,path,circle)]:stroke-(--color-border-secondary)",
            // Chữ trục và nhãn của Recharts có hai màu xám mặc định ghi thẳng vào style (102 và 128): chỉ thay hai màu đó,
            // màu đặt qua tick={{ fill }}, label={{ fill }} vẫn giữ.
            "[&_.recharts-text[style*='rgb(102,_102,_102)']]:fill-(--color-text-quaternary)!",
            "[&_.recharts-text[style*='rgb(128,_128,_128)']]:fill-(--color-text-tertiary)!",
            "[&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none",
            // Trang viết từ phải sang trái: hình và trục vẫn đi từ trái sang phải; mỗi nhãn đọc theo chữ của chính nó.
            "[&_.recharts-surface]:[direction:ltr] [&_text]:[unicode-bidi:plaintext]",
            // Trước khi đo được khung, Recharts vẽ theo initialDimension: thu hình cho vừa, trang hẹp không cuộn ngang.
            "[&_.recharts-wrapper]:max-w-[100cqw]",
            // Lúc in, trang rộng bằng tờ giấy mà ResizeObserver không chạy: hình (có viewBox) tự co giãn theo khung, không chia đôi
            // giữa hai trang.
            "print:h-auto! print:break-inside-avoid print:[&_.recharts-responsive-container>div]:size-auto! print:[&_.recharts-surface]:h-auto! print:[&_.recharts-wrapper]:h-auto! print:[&_.recharts-wrapper]:w-full!",
            "[&_.recharts-surface]:rounded-sm [&_.recharts-surface]:outline-none [&_.recharts-surface:focus-visible]:shadow-focus-ring",
            className
          )}
          style={{ ...colors, ...style }}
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

/**
 * Recharts Tooltip, thêm Esc để đóng (WCAG 1.4.13): sang điểm khác thì hiện lại.
 * Nội dung đặt bằng content={<ChartTooltipContent />}.
 */
function ChartTooltip(
  props: React.ComponentProps<typeof RechartsPrimitive.Tooltip>
) {
  const point: unknown = RechartsPrimitive.useActiveTooltipDataPoints()?.[0]
  const [closed, setClosed] = React.useState<unknown>()
  const hidden = closed !== undefined && closed === point
  if (closed !== undefined && !hidden) setClosed(undefined)

  React.useEffect(() => {
    if (point === undefined || hidden) return
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      // Chỉ đóng tooltip, không đóng Dialog chứa biểu đồ.
      event.stopPropagation()
      setClosed(point)
    }
    window.addEventListener("keydown", close, true)
    return () => window.removeEventListener("keydown", close, true)
  }, [point, hidden])

  return (
    <RechartsPrimitive.Tooltip
      {...props}
      active={hidden ? false : props.active}
    />
  )
}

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
  return rowText(named ?? item.dataKey ?? item.name ?? "value")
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
  valueFormatter = chartNumber,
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
    <ChartTooltipFrame
      className={className}
      style={style}
      heading={
        hideLabel || title == null || title === ""
          ? undefined
          : labelFormatter
            ? labelFormatter(title)
            : title
      }
      rows={items.map((item) => {
        const key = keyOf(item, nameKey)
        const Icon = config[key]?.icon
        return {
          label: config[key]?.label ?? rowText(item.name ?? key),
          value:
            typeof item.value === "number"
              ? valueFormatter(item.value, key)
              : Array.isArray(item.value)
                ? item.value
                    .map((v) => valueFormatter(Number(v), key))
                    .join(" – ")
                : rowText(item.value),
          color: hideIndicator
            ? undefined
            : key in config
              ? chartColor(config, key)
              : item.color,
          swatch: typeof indicator === "function" ? indicator(key) : indicator,
          icon: Icon && <Icon />,
        }
      })}
    />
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
  scrollButtons,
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
      scrollButtons={scrollButtons}
      className={cn(
        "justify-center",
        verticalAlign === "top" ? "pb-md" : "pt-md",
        className
      )}
    />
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
