import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  ChartDataTable,
  ChartLegendList,
  chartColor,
  chartText,
  type ChartConfig,
  type ChartTextProps,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Activity gauge theo Figma 1078:155 (docs/mapping/chart.md, Claude tự duyệt theo A13 ngày 23/12/2026). Prop đặt giống Donut chart.
// Vẽ bằng SVG, chạy được trong Server Component. Một chỉ số thì dùng Progress circle.

type GaugeSize = "xs" | "sm" | "md" | "lg"

/** Đường kính, nét vòng, khe giữa hai vòng (Figma). */
const SIZE: Record<
  GaugeSize,
  {
    px: number
    stroke: number
    gap: number
    box: string
    label: string
    value: string
  }
> = {
  xs: {
    px: 160,
    stroke: 8,
    gap: 4,
    box: "size-40",
    label: "text-xs",
    value: "text-xl",
  },
  sm: {
    px: 200,
    stroke: 12,
    gap: 5,
    box: "size-50",
    label: "text-xs",
    value: "text-display-xs",
  },
  md: {
    px: 240,
    stroke: 16,
    gap: 4,
    box: "size-60",
    label: "text-sm",
    value: "text-display-sm",
  },
  lg: {
    px: 280,
    stroke: 18,
    gap: 6,
    box: "size-70",
    label: "text-sm",
    value: "text-display-md",
  },
}

type ActivityGaugeProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và số liệu tóm tắt, ví dụ "Activity: move 85%, exercise 70%, stand 60%". */
    label: string
    /** Mỗi dòng một vòng, từ ngoài vào trong, tối đa 3. max mặc định 100. */
    data: readonly { key: string; value: number; max?: number }[]
    config: ChartConfig
    /** Đường kính 160 (mặc định), 200, 240, 280. */
    size?: GaugeSize
    /** Chữ và số ở giữa vòng. */
    centerLabel?: React.ReactNode
    centerValue?: React.ReactNode
    showLegend?: boolean
    legendPosition?: "bottom" | "right"
    /** Thêm số liệu sau nhãn chú thích, để không phải trỏ mới biết. */
    showLegendValue?: boolean
    showTooltip?: boolean
    /** Chữ của một vòng, mặc định phần trăm so với max. */
    valueFormatter?: (value: number, max: number) => string
  }

/** Vòng tiến độ của vài chỉ số cùng lúc. */
function ActivityGauge({
  label,
  data,
  config,
  size = "xs",
  centerLabel,
  centerValue,
  showLegend = true,
  legendPosition = "bottom",
  showLegendValue = false,
  showTooltip = true,
  valueFormatter,
  locale,
  labels,
  className,
  ...props
}: ActivityGaugeProps) {
  const text = chartText({ locale, labels })
  const format =
    valueFormatter ??
    ((value: number, max: number) => text.percent(max > 0 ? value / max : 0))
  const s = SIZE[size]
  const rings = data.map((item, i) => {
    const max = item.max ?? 100
    return {
      key: item.key,
      label: config[item.key]?.label ?? item.key,
      color: chartColor(config, item.key),
      text: format(item.value, max),
      share: max > 0 ? Math.min(1, Math.max(0, item.value / max)) : 0,
      radius: (s.px - s.stroke) / 2 - i * (s.stroke + s.gap),
    }
  })
  return (
    <figure
      data-slot="activity-gauge"
      data-size={size}
      aria-label={label}
      className={cn(
        "flex w-fit max-w-full",
        legendPosition === "right"
          ? // Khung hẹp: chú thích xuống dưới vòng.
            "flex-wrap items-start justify-center gap-2xl"
          : "flex-col items-center gap-2xl",
        className
      )}
      {...props}
    >
      <ChartMarks
        label={label}
        marks={
          showTooltip
            ? [
                {
                  id: "rings",
                  heading: centerLabel,
                  rows: rings.map((ring) => ({
                    label: ring.label,
                    value: ring.text,
                    color: ring.color,
                    swatch: "dot",
                  })),
                },
              ]
            : []
        }
        className={cn("shrink-0 rounded-full", s.box)}
      >
        <div data-mark="rings" className="absolute inset-0 rounded-full">
          <svg
            viewBox={`0 0 ${s.px} ${s.px}`}
            className="size-full -rotate-90 forced-color-adjust-none"
          >
            {rings.map((ring) => {
              const circle = {
                cx: s.px / 2,
                cy: s.px / 2,
                r: ring.radius,
                fill: "none",
                strokeWidth: s.stroke,
              }
              // Tâm đầu bo nằm đúng 12 giờ và đúng giá trị. Chưa đủ 100% thì luôn chừa khe nhìn thấy được.
              const length = 2 * Math.PI * ring.radius
              const arc = Math.min(
                ring.share * length,
                length - s.stroke - s.gap
              )
              return (
                <React.Fragment key={ring.key}>
                  <circle
                    {...circle}
                    stroke="var(--color-utility-neutral-100)"
                  />
                  {ring.share > 0 && (
                    <circle
                      {...circle}
                      stroke={ring.color}
                      strokeLinecap="round"
                      strokeDasharray={
                        ring.share < 1 ? `${arc} ${length}` : undefined
                      }
                    />
                  )}
                </React.Fragment>
              )
            })}
          </svg>
        </div>
        {(centerLabel || centerValue) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerLabel && (
              <span className={cn("font-medium text-tertiary", s.label)}>
                {centerLabel}
              </span>
            )}
            {centerValue && (
              <span className={cn("font-semibold text-primary", s.value)}>
                {centerValue}
              </span>
            )}
          </div>
        )}
      </ChartMarks>
      {showLegend && (
        <ChartLegendList
          orientation={legendPosition === "right" ? "vertical" : "horizontal"}
          className={legendPosition === "bottom" ? "justify-center" : undefined}
          items={rings.map((ring) => ({
            key: ring.key,
            label: ring.label,
            color: ring.color,
            swatch: "dot",
            value: showLegendValue ? ring.text : undefined,
          }))}
        />
      )}
      <ChartDataTable
        caption={label}
        columns={[text.labels.metric, text.labels.value]}
        rows={rings.map((ring) => [ring.label, ring.text])}
      />
    </figure>
  )
}

export { ActivityGauge }
export type { ActivityGaugeProps, GaugeSize }
