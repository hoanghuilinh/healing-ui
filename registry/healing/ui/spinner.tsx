import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { LabelText } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Spinner theo Figma 1192:610 (docs/mapping/spinner.md).
// Hình vẽ lại đúng hai Ellipse của Figma (rãnh và cung), không lấy từ bộ icon: đây là hình của component.
// Kích thước, nét: vòng ngoài vừa khít khung (bán kính = (khung - nét) / 2, nét căn giữa như Figma).

const LABELS = { loading: "Loading" }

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

/** dot-circle (Figma): vòng chấm là nét đứt 0,1, đầu tròn, khoảng 8 px ở md; [bán kính, nét] theo size. */
const DOTS: Record<Exclude<SpinnerSize, "inline">, readonly [number, number]> = {
  sm: [14, 4],
  md: [21, 6],
  lg: [25, 8],
  xl: [29, 8],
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
          // Figma: vòng chấm che bằng mask góc: đặc ở đầu (khoảng 9 giờ), mờ dần theo chiều kim đồng hồ, trong suốt từ 92%.
          // Nét lg, xl tràn khung 1 px như Figma: cho svg hiện phần tràn.
          "overflow-visible [mask-image:conic-gradient(from_265deg,black,transparent_92%)]",
        className
      )}
      {...props}
    >
      {variant === "dot-circle" ? (
        (() => {
          const [dotR, dotW] = inline ? [r, stroke] : DOTS[size as Exclude<SpinnerSize, "inline">]
          // Khoảng chấm co giãn theo cỡ như Figma (8 px ở md 48); làm tròn thành số chấm nguyên để chia đều
          // vòng, không có chấm vắt qua mép mặt nạ.
          const dots = Math.round((2 * Math.PI * dotR) / (inline ? 4 : (8 * box) / 48))
          return (
            <circle
              cx={c}
              cy={c}
              r={dotR}
              strokeWidth={dotW}
              strokeLinecap="round"
              pathLength={dots}
              strokeDasharray="0.001 0.999"
              // Chấm đầu nằm ngay sau mép đặc của mặt nạ (265°), không bị cắt nửa.
              transform={`rotate(188 ${c} ${c})`}
              className={arcColor}
            />
          )
        })()
      ) : (
        <>
          {/* line-spinner không có rãnh (lớp rãnh trong Figma đang ẩn). */}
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
 * Chỉ báo đang tải khi chưa biết thời gian chờ. A11y: role="status"; tên đọc là nhãn, aria-label, hoặc chữ ẩn "Loading" (đổi ngôn ngữ bằng LabelsProvider).
 * Nút đang xử lý: dùng prop loading của Button, không tự đặt Spinner vào nút.
 */
function Spinner({
  variant = "line-simple",
  size = "sm",
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: SpinnerProps) {
  const hasLabel = children != null && children !== false && size !== "inline"
  // role status không lấy tên từ nội dung, nên nối tên vào nhãn hiển thị hoặc chữ ẩn.
  const labelId = React.useId()
  const hasHiddenName = !hasLabel && ariaLabel == null

  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={hasLabel ? undefined : ariaLabel}
      aria-labelledby={hasLabel || hasHiddenName ? labelId : undefined}
      className={cn(
        "inline-flex",
        // Giữ chữ ẩn (absolute) trong khung của vòng.
        hasHiddenName && "relative",
        size === "inline" ? "align-[-0.125em]" : "flex-col items-center",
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
          {asWritten(children)}
        </span>
      )}
      {hasHiddenName && (
        <span id={labelId} className="sr-only">
          <LabelText component="spinner" name="loading">
            {LABELS.loading}
          </LabelText>
        </span>
      )}
    </span>
  )
}

export { Spinner, SpinnerGraphic }
export type { SpinnerProps, SpinnerGraphicProps, SpinnerSize, SpinnerVariant }
