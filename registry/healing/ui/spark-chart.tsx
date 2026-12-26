import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Spark chart theo Figma 17053:2788 (docs/mapping/chart.md).
// Vẽ bằng SVG, không dùng Recharts và không cần "use client": hàng trăm hàng bảng vẫn nhẹ, chạy được trong Server Component.

type SparkTrend = "positive" | "negative" | "neutral" | "default"

const COLOR: Record<SparkTrend, string> = {
  positive: "var(--color-chart-positive)",
  negative: "var(--color-chart-negative)",
  neutral: "var(--color-chart-neutral)",
  default: "var(--color-chart-1)",
}

type SparkChartProps = Omit<
  React.ComponentProps<"svg">,
  "type" | "children"
> & {
  data: readonly number[]
  /** area (mặc định) · line · bar. */
  type?: "area" | "line" | "bar"
  /** Màu theo nghĩa: positive, negative, neutral; default (mặc định): màu chuỗi, không mang nghĩa tăng giảm. */
  trend?: SparkTrend
  /** sm (mặc định) 80 × 32 · md 112 × 48. Đổi cỡ khác bằng className. */
  size?: "sm" | "md"
  /** Khoảng giá trị [thấp, cao] của hình. Mặc định theo dữ liệu, nên dao động nhỏ cũng vẽ hết chiều cao; đặt cùng khoảng khi so nhiều hàng. */
  domain?: readonly [number, number]
  /** Cột cuối là kỳ hiện tại, tô fg-primary (chỉ type bar). */
  showCurrent?: boolean
  /** Tên đọc. Bỏ trống thì hình là trang trí: số liệu phải nằm ở chữ bên cạnh. */
  label?: string
}

/** Biểu đồ nhỏ không trục, luôn đặt cạnh con số và mức thay đổi. */
function SparkChart({
  data,
  type = "area",
  trend = "default",
  size = "sm",
  domain,
  showCurrent = false,
  label,
  className,
  ...props
}: SparkChartProps) {
  const id = React.useId().replace(/:/g, "")
  const [w, h] = size === "sm" ? [80, 32] : [112, 48]
  const color = COLOR[trend]
  const n = data.length
  const min = domain?.[0] ?? Math.min(...data)
  const max = domain?.[1] ?? Math.max(...data)
  const span = max - min || 1
  // Đường: chừa 3.5 trên, 3.5 dưới để nét 2 px không bị cắt; vùng tô xuống sát đáy.
  const points = data.map((value, i): [x: number, y: number] => [
    1 + (n > 1 ? (i / (n - 1)) * (w - 2) : (w - 2) / 2),
    max === min ? h / 2 : 3.5 + (1 - (value - min) / span) * (h - 7),
  ])
  const line = points
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ")
  // Một giá trị thì chưa có xu hướng: vẽ một chấm (nét dài 0, đầu tròn).
  const lone = n === 1
  // Cột: từ 0 (hoặc số âm nhỏ nhất) để chiều cao đúng tỉ lệ.
  const floor = Math.min(0, min)
  const top = Math.max(0, max)
  const slot = (w - 4) / Math.max(n, 1)
  return (
    <svg
      data-slot="spark-chart"
      data-type={type}
      data-trend={trend}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "shrink-0",
        size === "sm" ? "h-8 w-20" : "h-12 w-28",
        className
      )}
      {...props}
    >
      {n > 1 && type === "area" && (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points={`1,${h - 1} ${line} ${w - 1},${h - 1}`}
            fill={`url(#${id})`}
          />
        </>
      )}
      {n > 0 && type !== "bar" && (
        <polyline
          points={lone ? `${line} ${line}` : line}
          fill="none"
          stroke={color}
          strokeWidth={lone ? 6 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {type === "bar" &&
        data.map((value, i) => {
          const scale = (h - 3) / (top - floor || 1)
          const y0 = h - 1 + floor * scale
          const height = Math.max(Math.abs(value) * scale, 1)
          return (
            <rect
              key={i}
              x={2 + i * slot + slot * 0.15}
              y={value >= 0 ? y0 - height : y0}
              width={slot * 0.7}
              height={height}
              rx="1"
              fill={
                showCurrent && i === n - 1 ? "var(--color-fg-primary)" : color
              }
            />
          )
        })}
    </svg>
  )
}

export { SparkChart }
export type { SparkChartProps, SparkTrend }
