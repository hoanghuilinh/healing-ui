import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowDownRightIcon from "@healing-icons/react/outline/arrow-down-right"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowTrendDownIcon from "@healing-icons/react/outline/arrow-trend-down"
import ArrowTrendUpIcon from "@healing-icons/react/outline/arrow-trend-up"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { LabelText } from "@/registry/healing/lib/labels"
import { OneLine } from "@/registry/healing/lib/one-line"
import { cn } from "@/registry/healing/lib/utils"

// Metric theo Figma Metric 19005:2682 và Metric trend 1563:260319 (docs/mapping/metric.md).
// Một số liệu đứng riêng, không khung: nhãn, giá trị, đơn vị, xu hướng,
// icon. Metric card, Metric item là Blocks (Card + Metric). Không có hành vi: không cần "use client".

type Trend = "positive" | "negative" | "neutral"
type Direction = "up" | "down" | "flat"
type TrendType = "arrow" | "trend" | "outline" | "soft"
type Surface = "default" | "on-brand"

const DIRECTION: Record<Trend, Direction> = {
  positive: "up",
  negative: "down",
  neutral: "flat",
}
const LABELS: Record<Direction, string> = {
  up: "Up",
  down: "Down",
  flat: "No change",
}

// Icon theo type và hướng (Figma): arrow mũi tên thẳng, trend mũi tên xu hướng, outline, soft mũi tên chéo, thẳng.
const TREND_ICON: Record<TrendType, Record<Direction, typeof ArrowUpIcon>> = {
  arrow: { up: ArrowUpIcon, down: ArrowDownIcon, flat: ArrowRightIcon },
  trend: {
    up: ArrowTrendUpIcon,
    down: ArrowTrendDownIcon,
    flat: ArrowRightIcon,
  },
  outline: {
    up: ArrowUpRightIcon,
    down: ArrowDownRightIcon,
    flat: ArrowRightIcon,
  },
  soft: { up: ArrowUpIcon, down: ArrowDownIcon, flat: ArrowRightIcon },
}

// Màu chữ theo trend, riêng outline chữ xám. Icon có màu fg-* riêng, tươi hơn chữ; trên nền nhạt (soft) đậm hơn một bậc.
const TREND_TEXT: Record<Trend, string> = {
  positive: "text-success-primary",
  negative: "text-error-primary",
  neutral: "text-tertiary",
}
const TREND_FG: Record<Trend, string> = {
  positive: "text-fg-success-secondary",
  negative: "text-fg-error-secondary",
  neutral: "text-fg-tertiary",
}
const SOFT_FG: Record<Trend, string> = {
  positive: "text-fg-success-primary",
  negative: "text-fg-error-primary",
  neutral: "text-fg-tertiary",
}
const SOFT_BG: Record<Trend, string> = {
  positive: "bg-success-primary",
  negative: "bg-error-primary",
  neutral: "bg-secondary",
}

type MetricTrendProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Mức đổi, ví dụ "12%". */
  value: React.ReactNode
  /** positive (mặc định) · negative · neutral: tốt, xấu hay không đổi. Hướng mũi tên và chữ đọc mang nghĩa, màu chỉ bổ trợ. */
  trend?: Trend
  /**
   * up · down · flat. Mặc định theo trend (positive lên, negative xuống). Đặt riêng khi giảm là tốt hoặc tăng là xấu:
   * tỉ lệ thoát giảm thì trend="positive" direction="down".
   */
  direction?: Direction
  /** arrow (mặc định) · trend · outline (khung viền, chữ xám) · soft (viên thuốc nền nhạt). */
  type?: TrendType
  /** Câu so sánh, ví dụ "vs last month" (Figma showComparison). */
  comparison?: React.ReactNode
  /** on-brand: trên nền bg-brand-section. */
  surface?: Surface
}

/** Chỉ báo tăng, giảm của một số liệu: mũi tên + mức đổi (+ câu so sánh). Đọc "Up 12% vs last month". */
function MetricTrend({
  value,
  trend = "positive",
  direction = DIRECTION[trend],
  type = "arrow",
  comparison,
  surface = "default",
  className,
  ...props
}: MetricTrendProps) {
  const Icon = TREND_ICON[type][direction]
  const onBrand = surface === "on-brand"
  const boxed = type === "outline" || type === "soft"
  return (
    <span
      data-slot="metric-trend"
      data-trend={trend}
      data-direction={direction}
      className={cn(
        "inline-flex items-center gap-md text-sm font-medium",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "inline-flex items-center",
          boxed
            ? "gap-xs py-xxs ps-sm pe-md"
            : type === "trend"
              ? "gap-xs"
              : "gap-xxs",
          // Viền vẽ phía trong (stroke inside) như Figma: không cộng thêm cao, rộng.
          type === "outline" &&
            "rounded-md bg-primary shadow-xs inset-ring inset-ring-(--color-border-primary)",
          type === "soft" && cn("rounded-full forced-edge", SOFT_BG[trend]),
          onBrand
            ? "text-primary-on-brand"
            : type === "outline"
              ? "text-secondary"
              : TREND_TEXT[trend]
        )}
      >
        <Icon
          aria-hidden
          className={cn(
            boxed ? "size-3.5" : "size-4",
            "shrink-0",
            !onBrand && (type === "soft" ? SOFT_FG : TREND_FG)[trend]
          )}
        />
        <span className="sr-only">
          <LabelText component="metric" name={direction}>
            {LABELS[direction]}
          </LabelText>{" "}
        </span>
        {/* Chữ số thường như Figma (100% rộng 37); tabular làm ô rộng hơn. */}
        <span className="min-w-0">{asWritten(value)}</span>
      </span>
      {comparison && (
        <span
          className={cn(
            "min-w-0",
            onBrand ? "text-tertiary-on-brand" : "text-tertiary"
          )}
        >
          {asWritten(comparison)}
        </span>
      )}
    </span>
  )
}

type Size = "xs" | "sm" | "md" | "lg" | "xl"

// Giá trị Text lg, Text xl, Display xs, Display sm, Display md (Semibold); nhãn Text sm (xs đến md), Text md (lg, xl).
const VALUE = {
  xs: "text-lg",
  sm: "text-xl",
  md: "text-display-xs",
  lg: "text-display-sm",
  xl: "text-display-md",
} as const
const LABEL = {
  xs: "text-sm",
  sm: "text-sm",
  md: "text-sm",
  lg: "text-md",
  xl: "text-md",
} as const
// Khoảng cách icon với thân 8, 10, 10, 12, 12; trong thân 4, 4, 6, 6, 8 (Figma).
const ROOT_GAP = {
  xs: "gap-md",
  sm: "gap-lg",
  md: "gap-lg",
  lg: "gap-xl",
  xl: "gap-xl",
} as const
const BODY_GAP = {
  xs: "gap-xs",
  sm: "gap-xs",
  md: "gap-sm",
  lg: "gap-sm",
  xl: "gap-md",
} as const
// Featured icon md (40) cho xs đến md, lg (48) cho lg, xl: kích thước truyền qua prop icon.
const ICON_SIZE = { xs: "md", sm: "md", md: "md", lg: "lg", xl: "lg" } as const

type MetricProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Nhãn số liệu (cắt một dòng). */
  label: React.ReactNode
  /** Giá trị, đã định dạng ("105.700"). */
  value: React.ReactNode
  /** Đơn vị nhỏ sau số: h, %, người dùng. */
  unit?: React.ReactNode
  /** xs (mặc định) · sm · md · lg · xl. Một hàng số liệu dùng một size. */
  size?: Size
  /** Icon đầu, thường là FeaturedIcon (size md cho xs đến md, lg cho lg, xl); hàm nhận size gợi ý. */
  icon?: React.ReactNode | ((size: "md" | "lg") => React.ReactNode)
  /** top (mặc định) · start · end · bottom (ô số liệu điện thoại). */
  iconPlacement?: "top" | "start" | "end" | "bottom"
  /** Xu hướng, thường là MetricTrend (Figma showTrend). */
  trend?: React.ReactNode
  /** Chấm màu chuỗi (Figma showSwatch): nối số liệu với biểu đồ. Giá trị là màu CSS, ví dụ var(--color-chart-1). */
  swatch?: string
  /** Icon nhỏ trước nhãn (Figma showLabelIcon). */
  labelIcon?: React.ReactNode
  /** Phần cuối hàng nhãn: Count badge, Help icon (Figma showCount, showHint). */
  labelAside?: React.ReactNode
  /** Nút phụ ở góc, thường ButtonUtility More options (Figma showAction). */
  action?: React.ReactNode
  /** Nội dung thêm dưới xu hướng (Figma slot extra). */
  extra?: React.ReactNode
  /** on-brand: trên nền bg-brand-section; nội dung extra phải dùng màu *-on-brand. */
  surface?: Surface
}

/** Một số liệu đứng riêng, không khung. Đọc liền nhãn, giá trị, xu hướng; giá trị không phải heading. */
function Metric({
  label,
  value,
  unit,
  size = "xs",
  icon,
  iconPlacement = "top",
  trend,
  swatch,
  labelIcon,
  labelAside,
  action,
  extra,
  surface = "default",
  className,
  ...props
}: MetricProps) {
  const onBrand = surface === "on-brand"
  const iconNode = typeof icon === "function" ? icon(ICON_SIZE[size]) : icon
  const row = iconPlacement === "start" || iconPlacement === "end"
  const iconEl = iconNode ? <div className="shrink-0">{iconNode}</div> : null

  return (
    <div
      data-slot="metric"
      data-size={size}
      className={cn(
        "flex min-w-0 print:break-inside-avoid",
        row ? "flex-row items-start" : "flex-col",
        ROOT_GAP[size],
        className
      )}
      {...props}
    >
      {(iconPlacement === "top" || iconPlacement === "start") && iconEl}
      <div className={cn("flex min-w-0 flex-1 flex-col", BODY_GAP[size])}>
        <div className="flex min-w-0 items-center gap-md">
          <div className="flex min-w-0 flex-1 items-center gap-xs">
            {swatch && (
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full forced-color-adjust-none"
                style={{ background: swatch }}
              />
            )}
            {labelIcon && (
              <span
                aria-hidden
                className={cn(
                  "shrink-0 [&_svg]:size-4",
                  onBrand ? "text-tertiary-on-brand" : "text-fg-quaternary"
                )}
              >
                {labelIcon}
              </span>
            )}
            <OneLine
              data-slot="metric-label"
              className={cn(
                "truncate font-medium",
                LABEL[size],
                onBrand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {asWritten(label)}
            </OneLine>
            {labelAside}
          </div>
          {action && <div className="-my-sm shrink-0">{action}</div>}
        </div>
        <div className="flex items-baseline gap-xs">
          <span
            data-slot="metric-value"
            className={cn(
              "min-w-0 font-semibold tabular-nums",
              VALUE[size],
              onBrand ? "text-primary-on-brand" : "text-primary"
            )}
          >
            {asWritten(value)}
          </span>
          {unit && (
            <span
              className={cn(
                "font-medium",
                LABEL[size],
                onBrand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {asWritten(unit)}
            </span>
          )}
        </div>
        {trend}
        {extra}
      </div>
      {(iconPlacement === "end" || iconPlacement === "bottom") && iconEl}
    </div>
  )
}

export { Metric, MetricTrend }
export type { MetricProps, MetricTrendProps }
