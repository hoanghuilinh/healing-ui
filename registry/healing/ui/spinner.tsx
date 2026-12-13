import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Spinner theo Figma 1192:610 (docs/mapping/spinner.md, Linh duyệt trang so sánh 13/12/2026).
// Hình vẽ lại đúng hai Ellipse của Figma (rãnh và cung), không lấy từ bộ icon: đây là hình của component.
// Kích thước, nét: vòng ngoài vừa khít khung (bán kính = (khung - nét) / 2, nét căn giữa như Figma).

type SpinnerVariant = "line-simple" | "line-spinner" | "dot-circle"
type SpinnerSize = "inline" | "sm" | "md" | "lg" | "xl"

/** [khung px, nét px]. inline: hình của Button loading icon 8993:429278 (20, nét 2), co giãn theo chỗ đặt. */
const GEOMETRY: Record<SpinnerSize, readonly [number, number]> = {
  inline: [20, 2],
  sm: [32, 4],
  md: [48, 6],
  lg: [56, 6],
  xl: [64, 8],
}

const BOX: Record<SpinnerSize, string> = {
  // inline: 1em trong chữ; trong Button, Icon button thì class [&_svg]:size-* của nút quyết.
  inline: "size-[1em]",
  sm: "size-8",
  md: "size-12",
  lg: "size-14",
  xl: "size-16",
}

/** Chiều dài cung (phần trăm vòng): line-simple 1/4 vòng, line-spinner 3/5 vòng (Figma 225° đến 441°). */
const ARC: Record<Exclude<SpinnerVariant, "dot-circle">, number> = {
  "line-simple": 25,
  "line-spinner": 60,
}

// 1 vòng mỗi giây; bật giảm chuyển động thì 3 giây một vòng (vòng đứng yên trông như treo).
const SPIN =
  "motion-safe:animate-spin motion-reduce:animate-[spin_3s_linear_infinite]"

type SpinnerGraphicProps = Omit<React.ComponentProps<"svg">, "children"> & {
  variant?: SpinnerVariant
  size?: SpinnerSize
}

/**
 * Chỉ phần hình (svg, aria-hidden), dùng trong component khác (Button, Icon button) khi tên đọc đã có ở chỗ khác.
 * size="inline": cung và rãnh theo màu chữ (rãnh mờ 30%), như icon loading trong Button của Figma.
 * sm đến xl: cung fg-brand-primary, rãnh bg-tertiary (đổi bằng class stroke-*).
 */
function SpinnerGraphic({
  variant = "line-simple",
  size = "sm",
  className,
  ...props
}: SpinnerGraphicProps) {
  const [box, stroke] = GEOMETRY[size]
  const c = box / 2
  const r = (box - stroke) / 2
  const inline = size === "inline"
  const arcColor = inline ? "stroke-current" : "stroke-fg-brand-primary"
  const trackColor = inline
    ? "stroke-current opacity-30"
    : "stroke-(--color-bg-tertiary)"

  return (
    <svg
      data-slot="spinner-graphic"
      data-variant={variant}
      viewBox={`0 0 ${box} ${box}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "shrink-0",
        BOX[size],
        SPIN,
        variant === "dot-circle" &&
          // Figma: vòng đầy che bằng mask chuyển góc (đậm dần về đầu vòng, trong suốt từ 92%).
          "[mask-image:conic-gradient(from_100deg,transparent,#000_92%)]",
        className
      )}
      {...props}
    >
      {variant === "dot-circle" ? (
        <circle
          cx={c}
          cy={c}
          r={r}
          strokeWidth={stroke}
          className={arcColor}
        />
      ) : (
        <>
          {/* line-spinner không có rãnh (Figma còn lớp rãnh bg-primary, đã ẩn ở CS-044). */}
          {variant === "line-simple" && (
            <circle
              cx={c}
              cy={c}
              r={r}
              strokeWidth={stroke}
              className={trackColor}
            />
          )}
          <circle
            cx={c}
            cy={c}
            r={r}
            strokeWidth={stroke}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${ARC[variant]} 100`}
            transform={`rotate(-90 ${c} ${c})`}
            className={arcColor}
          />
        </>
      )}
    </svg>
  )
}

/** Cỡ chữ và khoảng cách nhãn theo Figma: sm, md Text sm; lg, xl Text lg; cách vòng spacing-2xl, xl là 3xl. */
const LABEL: Record<Exclude<SpinnerSize, "inline">, string> = {
  sm: "gap-2xl text-sm",
  md: "gap-2xl text-sm",
  lg: "gap-2xl text-lg",
  xl: "gap-3xl text-lg",
}

type SpinnerProps = Omit<React.ComponentProps<"span">, "children"> & {
  variant?: SpinnerVariant
  size?: SpinnerSize
  /** Nhãn hiện dưới vòng, cũng là tên đọc. Không truyền: chỉ có vòng, tên đọc là aria-label. size="inline" không có nhãn. */
  children?: React.ReactNode
}

/**
 * Chỉ báo đang tải khi chưa biết thời gian chờ. A11y: role="status"; tên đọc là nhãn hoặc aria-label (mặc định "Loading").
 * Nút đang xử lý: dùng prop loading của Button, không tự đặt Spinner vào nút.
 */
function Spinner({
  variant = "line-simple",
  size = "sm",
  children,
  className,
  "aria-label": ariaLabel = "Loading",
  ...props
}: SpinnerProps) {
  const hasLabel = children != null && children !== false && size !== "inline"
  // role status không lấy tên từ nội dung, nên nối tên vào nhãn hiển thị.
  const labelId = React.useId()

  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={hasLabel ? undefined : ariaLabel}
      aria-labelledby={hasLabel ? labelId : undefined}
      className={cn(
        size === "inline"
          ? "inline-flex align-[-0.125em]"
          : "inline-flex flex-col items-center",
        size !== "inline" && hasLabel && LABEL[size],
        className
      )}
      {...props}
    >
      <SpinnerGraphic variant={variant} size={size} />
      {hasLabel && (
        <span
          id={labelId}
          data-slot="spinner-label"
          className="max-w-80 text-center font-medium text-secondary"
        >
          {children}
        </span>
      )}
    </span>
  )
}

export { Spinner, SpinnerGraphic }
export type { SpinnerProps, SpinnerGraphicProps, SpinnerSize, SpinnerVariant }
