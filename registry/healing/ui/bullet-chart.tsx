import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Bullet chart theo Figma 17066:92 (docs/mapping/chart.md).
// role="meter" đọc giá trị và mục tiêu; không có hook nên chạy được trong Server Component, kể cả trong hàng bảng.

type BulletChartProps = Omit<React.ComponentProps<"div">, "children"> &
  ChartTextProps & {
    /** Tên chỉ số, hiện trên thanh. */
    label: string
    value: number
    /** Vạch mục tiêu (Figma showTarget). */
    target?: number
    /** Cận trên của từng vùng đánh giá, từ kém đến tốt, tối đa 3 (Figma showRanges). Ví dụ [50, 80, 100]. */
    ranges?: readonly number[]
    /** Cuối thang. Mặc định số lớn nhất trong ranges, target, value. */
    max?: number
    /** sm (mặc định): thanh cao 12 · md: 20. */
    size?: "sm" | "md"
    /** Dòng tên và giá trị phía trên. Tắt khi bảng đã có cột riêng. */
    showLabel?: boolean
    /** Chữ bên phải, mặc định giá trị. Nên kèm mục tiêu, ví dụ "68 of 85". */
    valueText?: string
    valueFormatter?: (value: number) => string
  }

// Ba bậc xám khác nhau ở cả hai chế độ sáng, tối; tương phản cao thì pha từ hai màu hệ thống.
const RANGE = [
  "bg-(--color-fg-disabled-subtle) forced-colors:bg-[color-mix(in_srgb,CanvasText_45%,Canvas)]",
  "bg-(--color-bg-quaternary) forced-colors:bg-[color-mix(in_srgb,CanvasText_28%,Canvas)]",
  "bg-(--color-bg-tertiary) forced-colors:bg-[color-mix(in_srgb,CanvasText_14%,Canvas)]",
]

/** Một chỉ số so với mục tiêu và các vùng đánh giá, gọn trong một hàng. */
function BulletChart({
  label,
  value,
  target,
  ranges = [],
  max: end,
  size = "sm",
  showLabel = true,
  valueFormatter,
  locale,
  labels,
  valueText,
  className,
  ...props
}: BulletChartProps) {
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const max = end ?? Math.max(value, target ?? 0, ...ranges, 0)
  const at = (n: number) =>
    `${max > 0 ? Math.min(100, Math.max(0, (n / max) * 100)) : 0}%`
  // Vùng cuối luôn là màu nhạt nhất, dù chỉ có một hay hai vùng.
  const zones = ranges.slice(0, 3)
  const spoken =
    target == null
      ? format(value)
      : `${format(value)} ${text.labels.ofTarget} ${format(target)}`
  return (
    <div
      data-slot="bullet-chart"
      data-size={size}
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuetext={spoken}
      className={cn("flex w-full min-w-0 flex-col gap-md", className)}
      {...props}
    >
      {showLabel && (
        <div className="flex justify-between gap-xl text-sm font-medium">
          <span className="min-w-0 text-secondary">{asWritten(label)}</span>
          <span className="shrink-0 text-primary tabular-nums">
            {asWritten(valueText ?? format(value))}
          </span>
        </div>
      )}
      {/* Vạch mục tiêu cao hơn thanh 4 mỗi bên. */}
      <div className="py-xs">
        <div
          className={cn(
            "relative w-full forced-track forced-color-adjust-none",
            size === "sm" ? "h-3" : "h-5",
            (!zones.length || max <= 0) && "bg-tertiary"
          )}
        >
          {/* Vẽ từ vùng tốt (rộng nhất) đến vùng kém, vùng sau đè lên vùng trước. */}
          {zones
            .map((to, i) => (
              <span
                key={to}
                className={cn(
                  "absolute inset-y-0 start-0",
                  RANGE[i + RANGE.length - zones.length]
                )}
                style={{ width: at(to) }}
              />
            ))
            .reverse()}
          <span
            className="absolute start-0 top-1/4 h-1/2 rounded-e-xxs bg-(--color-chart-1)"
            style={{ width: at(value) }}
          />
          {target != null && (
            <span
              className="absolute -inset-y-xs w-0.5 -translate-x-1/2 bg-fg-primary rtl:translate-x-1/2"
              style={{ insetInlineStart: at(target) }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export { BulletChart }
export type { BulletChartProps }
