import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  ChartAxisLabel,
  chartColor,
  type ChartConfig,
  ChartDataTable,
  ChartLegendList,
  niceAxis,
  rowText,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Scatter chart theo Figma 17064:3378 (docs/mapping/chart.md).
// Điểm là HTML đặt theo phần trăm nên điểm luôn tròn, chữ không co; không cần Recharts, chạy được trong Server Component.
// Số đo khung giống các biểu đồ có trục khác (cartesian-frame).

type ScatterChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, ví dụ "Price and sales. Cheaper products sell more". */
    label: string
    data: readonly Record<string, unknown>[]
    /** Khoá hai số của mỗi điểm. */
    x: string
    y: string
    /** Khoá số thứ ba: điểm thành bong bóng 8 đến 36 px, diện tích theo giá trị (Figma type=bubble). */
    size?: string
    /** Khoá nhóm; giá trị khớp với khoá trong config. Bỏ trống: một nhóm, màu chart-1. */
    category?: string
    /** Khoá tên điểm, làm tiêu đề tooltip. */
    name?: string
    config?: ChartConfig
    /** Tên hai trục và kích thước: hiện cạnh trục, trong tooltip và bảng. */
    xAxisLabel: string
    yAxisLabel: string
    sizeLabel?: string
    valueFormatter?: {
      x?: (value: number) => string
      y?: (value: number) => string
      size?: (value: number) => string
    }
    /** Khoảng của trục [thấp, cao]. Mặc định số tròn bao quanh dữ liệu, không ép về 0. */
    xDomain?: readonly [number, number]
    yDomain?: readonly [number, number]
    /** Mặc định hiện khi có từ hai nhóm. */
    showLegend?: boolean
    /** Nhiều nhóm: chú thích giữ một hàng, cuộn ngang bằng hai nút. */
    scrollLegend?: boolean
    showXAxis?: boolean
    showYAxis?: boolean
    showGridLines?: boolean
    showAxisLabels?: boolean
    showTooltip?: boolean
    /** Khoá nhóm làm nổi, nhóm khác mờ 30% (Figma highlightSeries). */
    highlight?: string
    /** Bề rộng cột nhãn trục Y; tăng khi số dài. */
    yAxisWidth?: number
    /** Lớp của vùng vẽ, thường để đổi chiều cao. */
    chartClassName?: string
  }

/** Tương quan giữa hai chỉ số; thêm size để có chỉ số thứ ba. */
function ScatterChart({
  label,
  data,
  x,
  y,
  size,
  category,
  name,
  config = {},
  xAxisLabel,
  yAxisLabel,
  sizeLabel: givenSizeLabel,
  valueFormatter,
  locale,
  labels,
  xDomain,
  yDomain,
  showLegend,
  scrollLegend,
  showXAxis = true,
  showYAxis = true,
  showGridLines = true,
  showAxisLabels = true,
  showTooltip = true,
  highlight,
  yAxisWidth = 56,
  chartClassName,
  className,
  ...props
}: ScatterChartProps) {
  const text = chartText({ locale, labels })
  const names = text.labels
  const sizeLabel = givenSizeLabel ?? names.size
  const keys = Object.keys(config)
  const format = {
    x: valueFormatter?.x ?? text.number,
    y: valueFormatter?.y ?? text.number,
    size: valueFormatter?.size ?? text.number,
  }
  const points = data.flatMap((row, i) => {
    const [px, py] = [row[x], row[y]]
    if (typeof px !== "number" || typeof py !== "number") return []
    const amount = size ? row[size] : undefined
    const group = category ? rowText(row[category]) : undefined
    return [
      {
        id: String(i),
        x: px,
        y: py,
        size: typeof amount === "number" ? Math.max(amount, 0) : undefined,
        name: name ? rowText(row[name]) : undefined,
        key: group,
        group: group == null ? undefined : (config[group]?.label ?? group),
        color:
          group == null ? "var(--color-chart-1)" : chartColor(config, group),
      },
    ]
  })
  const axis = (values: number[], domain?: readonly [number, number]) => {
    const ticks = niceAxis(domain ?? values, {
      zero: false,
      whole: values.every(Number.isInteger),
    })
    const low = domain?.[0] ?? ticks[0] ?? 0
    const high = domain?.[1] ?? ticks[ticks.length - 1] ?? 1
    const at = (value: number) => ((value - low) / (high - low || 1)) * 100
    return { ticks: ticks.filter((t) => t >= low && t <= high), at }
  }
  const ax = axis(
    points.map((p) => p.x),
    xDomain
  )
  const ay = axis(
    points.map((p) => p.y),
    yDomain
  )
  const largest = Math.max(0, ...points.map((p) => p.size ?? 0))
  // Diện tích theo giá trị nên đường kính theo căn bậc hai, từ 8 đến 36.
  const diameter = (value = 0) =>
    size && largest ? 8 + Math.sqrt(value / largest) * 28 : 8
  // Bong bóng lớn vẽ trước để không che bong bóng nhỏ.
  const drawn = size
    ? [...points].sort((a, b) => (b.size ?? 0) - (a.size ?? 0))
    : points
  return (
    <figure
      data-slot="scatter-chart"
      data-type={size ? "bubble" : "scatter"}
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 flex-col gap-md print:break-inside-avoid",
        className
      )}
      {...props}
    >
      {(showLegend ?? keys.length > 1) && (
        <ChartLegendList
          className="justify-end"
          scrollButtons={scrollLegend}
          items={keys.map((key) => ({
            key,
            label: config[key]?.label ?? key,
            color: chartColor(config, key),
            swatch: "dot",
          }))}
        />
      )}
      <div className="flex min-w-0 rtl:flex-row-reverse">
        {showAxisLabels && (
          <ChartAxisLabel aria-hidden>{yAxisLabel}</ChartAxisLabel>
        )}
        <div className="@container min-w-0 flex-1">
          <ChartMarks
            dir="ltr"
            label={label}
            // Phím mũi tên đi từ trái sang phải theo trục X.
            marks={
              showTooltip
                ? [...points]
                    .sort((a, b) => a.x - b.x || a.y - b.y)
                    .map((p) => ({
                      id: p.id,
                      heading: p.name ?? p.group,
                      rows: [
                        ...(p.name && p.group
                          ? [
                              {
                                label: names.group,
                                value: p.group,
                                color: p.color,
                                swatch: "dot" as const,
                              },
                            ]
                          : []),
                        { label: xAxisLabel, value: format.x(p.x) },
                        { label: yAxisLabel, value: format.y(p.y) },
                        ...(p.size == null
                          ? []
                          : [{ label: sizeLabel, value: format.size(p.size) }]),
                      ],
                    }))
                : []
            }
            className={cn(
              "h-(--chart-height) w-full text-xs leading-4 text-quaternary [--bubble:0.7] [--chart-height:var(--chart-height-small,222px)] @[480px]:[--bubble:1] @[480px]:[--chart-height:262px]",
              chartClassName
            )}
          >
            <div
              className={cn(
                "absolute top-2 right-0",
                showXAxis ? "bottom-7.5" : "bottom-2"
              )}
              style={{ left: showYAxis ? yAxisWidth : 0 }}
            >
              {ay.ticks.map((tick) => (
                <React.Fragment key={tick}>
                  {showGridLines && (
                    <span
                      className="absolute inset-x-0 h-px translate-y-1/2 bg-(--color-border-secondary)"
                      style={{ bottom: `${ay.at(tick)}%` }}
                    />
                  )}
                  {showYAxis && (
                    <span
                      className="absolute right-full translate-y-1/2 pr-md whitespace-nowrap tabular-nums"
                      style={{ bottom: `${ay.at(tick)}%` }}
                    >
                      <bdi>{format.y(tick)}</bdi>
                    </span>
                  )}
                </React.Fragment>
              ))}
              {showXAxis &&
                ax.ticks.map((tick, i) => {
                  const last = i === ax.ticks.length - 1
                  const middle = i * 2 === ax.ticks.length - 1
                  return (
                    <span
                      key={tick}
                      className={cn(
                        "absolute top-full mt-3.5 whitespace-nowrap tabular-nums",
                        i > 0 &&
                          (last ? "-translate-x-full" : "-translate-x-1/2"),
                        // Khung hẹp: chỉ mốc đầu, giữa, cuối.
                        i > 0 && !last && !middle && "hidden @[480px]:block"
                      )}
                      style={{ left: `${ax.at(tick)}%` }}
                    >
                      <bdi>{format.x(tick)}</bdi>
                    </span>
                  )
                })}
              {drawn.map((p) => (
                <span
                  key={p.id}
                  data-mark={p.id}
                  className={cn(
                    // Vùng trỏ rộng hơn điểm 4 mỗi bên.
                    "absolute size-(--size) -translate-x-1/2 translate-y-1/2 rounded-full forced-color-adjust-none before:absolute before:-inset-1 before:rounded-full data-active:z-1 data-active:ring-2 data-active:ring-(--color-bg-primary)",
                    size && "border border-(--color-bg-primary)"
                  )}
                  style={
                    {
                      "--size": size
                        ? `max(8px, ${diameter(p.size).toFixed(1)}px * var(--bubble))`
                        : "8px",
                      left: `${ax.at(p.x)}%`,
                      bottom: `${ay.at(p.y)}%`,
                      backgroundColor: size
                        ? `color-mix(in srgb, ${p.color} 70%, transparent)`
                        : p.color,
                      opacity: highlight && highlight !== p.key ? 0.3 : 1,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </ChartMarks>
          {showAxisLabels && (
            <span
              aria-hidden
              className="block text-center text-sm font-medium text-secondary"
              style={{ paddingLeft: showYAxis ? yAxisWidth : 0 }}
            >
              {asWritten(xAxisLabel)}
            </span>
          )}
        </div>
      </div>
      <ChartDataTable
        caption={label}
        columns={[
          ...(name ? [names.name] : []),
          ...(category ? [names.group] : []),
          xAxisLabel,
          yAxisLabel,
          ...(size ? [sizeLabel] : []),
        ]}
        rows={points.map((p) => [
          ...(name ? [p.name] : []),
          ...(category ? [p.group] : []),
          format.x(p.x),
          format.y(p.y),
          ...(size
            ? [p.size == null ? names.noData : format.size(p.size)]
            : []),
        ])}
      />
    </figure>
  )
}

export { ScatterChart }
export type { ScatterChartProps }
