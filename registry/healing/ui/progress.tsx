"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { localePercent } from "@/registry/healing/lib/digits"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Progress (1085:57382) và Progress (circle) (1084:2717), gộp thành một component với shape.
// Bảng ánh xạ: docs/mapping/progress.md. Hành vi là Base UI Progress: role progressbar, aria-valuenow,
// aria-valuemin 0, aria-valuemax 100, aria-valuetext "60%"; label nối bằng aria-labelledby.

type ProgressTone = "brand" | "neutral" | "success" | "warning" | "error"
type ProgressShape = "bar" | "circle" | "half-circle"
type ProgressBarSize = "sm" | "md"
type ProgressCircleSize = "3xs" | "2xs" | "xs" | "sm" | "md" | "lg"
type ProgressLabelPosition = "none" | "right" | "top" | "bottom" | "top-floating" | "bottom-floating"

// Đoạn tô theo tone; rãnh luôn bg-tertiary.
const TONE_BG: Record<ProgressTone, string> = {
  brand: "bg-(--color-fg-brand-primary)",
  neutral: "bg-(--color-fg-quaternary)",
  success: "bg-(--color-fg-success-primary)",
  warning: "bg-(--color-fg-warning-primary)",
  error: "bg-(--color-fg-error-primary)",
}
const TONE_STROKE: Record<ProgressTone, string> = {
  brand: "stroke-(--color-fg-brand-primary)",
  neutral: "stroke-(--color-fg-quaternary)",
  success: "stroke-(--color-fg-success-primary)",
  warning: "stroke-(--color-fg-warning-primary)",
  error: "stroke-(--color-fg-error-primary)",
}

type ProgressProps = Omit<ProgressPrimitive.Root.Props, "className" | "children" | "locale" | "value"> & {
  className?: string
  /** 0 đến 100; null là chưa xác định (dùng Spinner thì tốt hơn). */
  value: number | null
  /** bar (mặc định) · circle · half-circle. */
  shape?: ProgressShape
  /** bar: sm (rãnh 4) · md (rãnh 8). circle: 3xs (20, cùng hàng chữ) · 2xs (64) · xs · sm · md · lg (160 đến 280). */
  size?: ProgressBarSize | ProgressCircleSize
  /** brand (tiến độ tác vụ) · neutral · success (đúng kế hoạch) · warning (chậm) · error (bị dừng). Mặc định brand. */
  tone?: ProgressTone
  /** Chữ nhãn: hiện ở bar top và ở circle; cũng là tên đọc. Không có thì đặt aria-label. */
  label?: React.ReactNode
  /** Chỉ bar: none · right · top · bottom · top-floating · bottom-floating (bong bóng theo đầu đoạn tô). Mặc định none. */
  labelPosition?: ProgressLabelPosition
  /** Cách viết phần trăm. Mặc định theo LabelsProvider, không có thì "en-US". */
  locale?: string
}

/**
 * Tiến độ xác định của một việc, chỉ hiển thị: thanh (mặc định) hoặc vòng. Báo xong hoặc lỗi qua vùng aria-live riêng.
 * Số đo lên xuống được (dung lượng, hạn mức) dùng Meter; vẽ bằng vòng tròn thì đặt role="meter".
 * Màu không là tín hiệu duy nhất: tone warning, error kèm chữ.
 */
function Progress({
  shape = "bar",
  size,
  tone = "brand",
  label,
  labelPosition = "none",
  className,
  value,
  locale: localeProp,
  ...props
}: ProgressProps) {
  const locale = useLocale(localeProp)
  const v = value == null ? null : Math.min(100, Math.max(0, value))
  const percent = v == null ? "" : localePercent(v, locale)
  // id tự đặt để tên đọc có sẵn trong HTML từ máy chủ: Base UI chỉ nối nhãn khi trang đã chạy JavaScript.
  const labelId = React.useId()
  return (
    <ProgressPrimitive.Root
      suppressHydrationWarning
      data-slot="progress"
      data-shape={shape}
      data-tone={tone}
      value={v}
      getAriaValueText={() => percent}
      aria-labelledby={label ? labelId : undefined}
      className={cn("print:break-inside-avoid", shape === "bar" ? "w-full" : "w-fit", className)}
      {...props}
    >
      {shape === "bar" ? (
        <Bar value={v} percent={percent} size={(size as ProgressBarSize | undefined) ?? "sm"} tone={tone} label={label} labelId={labelId} position={labelPosition} />
      ) : (
        <Circle value={v} percent={percent} size={size ?? "3xs"} tone={tone} label={label} labelId={labelId} half={shape === "half-circle"} />
      )}
    </ProgressPrimitive.Root>
  )
}

function Bar({
  value,
  percent: written,
  size,
  tone,
  label,
  labelId,
  position,
}: {
  value: number | null
  percent: string
  size: ProgressBarSize
  tone: ProgressTone
  label: React.ReactNode
  labelId: string
  position: ProgressLabelPosition
}) {
  const text = size === "md" ? "text-sm" : "text-xs"
  const percent = (
    <span aria-hidden suppressHydrationWarning data-slot="progress-value" className={cn("font-medium text-secondary tabular-nums", text)}>
      {written}
    </span>
  )
  const floating = position === "top-floating" || position === "bottom-floating"
  const track = (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn("relative w-full min-w-0 flex-1 rounded-full bg-tertiary forced-track", size === "md" ? "h-2" : "h-1")}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn("h-full rounded-full transition-[width] duration-300", TONE_BG[tone])}
      />
      {floating && value != null && (
        <span
          aria-hidden
          suppressHydrationWarning
          data-slot="progress-bubble"
          style={{ insetInlineStart: `${value}%` }}
          className={cn(
            "absolute -translate-x-1/2 rtl:translate-x-1/2 rounded-md border border-secondary-alt bg-primary-alt px-[11px] py-[7px] text-xs font-semibold whitespace-nowrap text-secondary shadow-lg tabular-nums",
            position === "top-floating" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]"
          )}
        >
          {written}
        </span>
      )}
    </ProgressPrimitive.Track>
  )
  const labelEl = label ? (
    <ProgressPrimitive.Label id={labelId} data-slot="progress-label" className={cn("min-w-0 flex-1 font-medium text-primary", text)}>
      {asWritten(label)}
    </ProgressPrimitive.Label>
  ) : null

  if (position === "right")
    return (
      <div className="flex items-center gap-xl">
        {track}
        <span className="flex w-10 shrink-0 justify-end">{percent}</span>
        {labelEl && <span className="sr-only">{labelEl}</span>}
      </div>
    )
  if (position === "top")
    return (
      <div className="flex flex-col gap-md">
        <div className="flex items-center gap-xl">
          {labelEl ?? <span className="flex-1" />}
          {percent}
        </div>
        {track}
      </div>
    )
  if (position === "bottom")
    return (
      <div className="flex flex-col gap-md">
        {track}
        <span className="flex self-end">{percent}</span>
        {labelEl && <span className="sr-only">{labelEl}</span>}
      </div>
    )
  return (
    <div className={cn("flex", position === "top-floating" && "pt-10", position === "bottom-floating" && "pb-10")}>
      {track}
      {labelEl && <span className="sr-only">{labelEl}</span>}
    </div>
  )
}

// Vòng: khung, nét, chữ số giữa và nhãn theo Figma. half: chữ của nửa vòng cách đáy khung.
const CIRCLE: Record<ProgressCircleSize, { box: number; ring: number; stroke: number; number: string; label: string; half: string }> = {
  "3xs": { box: 20, ring: 18, stroke: 2, number: "text-sm", label: "text-sm", half: "" },
  "2xs": { box: 64, ring: 58, stroke: 6, number: "text-sm", label: "text-xs", half: "bottom-0" },
  xs: { box: 160, ring: 144, stroke: 16, number: "text-display-xs", label: "text-xs", half: "bottom-[3px]" },
  sm: { box: 200, ring: 180, stroke: 20, number: "text-display-sm", label: "text-xs", half: "bottom-[5px]" },
  md: { box: 240, ring: 216, stroke: 24, number: "text-display-md", label: "text-sm", half: "bottom-xs" },
  lg: { box: 280, ring: 252, stroke: 28, number: "text-display-lg", label: "text-sm", half: "bottom-xs" },
}

function Circle({
  value,
  percent,
  size,
  tone,
  label,
  labelId,
  half,
}: {
  value: number | null
  percent: string
  size: ProgressCircleSize
  tone: ProgressTone
  label: React.ReactNode
  labelId: string
  half: boolean
}) {
  // 3xs chỉ có circle (Figma Q82).
  const isHalf = half && size !== "3xs"
  const c = CIRCLE[size]
  // Figma: nét căn giữa trên vòng ring (ring + stroke = box), không nằm trong ring.
  const r = c.ring / 2
  const full = 2 * Math.PI * r
  const arc = isHalf ? full / 2 : full
  const filled = ((value ?? 0) / 100) * arc
  const cx = c.box / 2
  // Nửa vòng: nửa khung trên và nửa nét ở đầu tròn hai bên (Figma lg cao 154 = 140 + 14).
  const h = isHalf ? c.box / 2 + c.stroke / 2 : c.box
  const ring = (
    <svg
      aria-hidden
      data-slot="progress-ring"
      width={c.box}
      height={h}
      viewBox={`0 0 ${c.box} ${h}`}
      className="shrink-0 overflow-visible"
    >
      <g transform={isHalf ? `rotate(180 ${cx} ${cx})` : `rotate(-90 ${cx} ${cx})`} fill="none" strokeWidth={c.stroke} strokeLinecap="round">
        <circle
          cx={cx}
          cy={cx}
          r={r}
          className="stroke-(--color-bg-tertiary)"
          strokeDasharray={`${arc} ${full}`}
        />
        {filled > 0 && (
          <circle
            cx={cx}
            cy={cx}
            r={r}
            data-slot="progress-indicator"
            className={cn("transition-[stroke-dasharray] duration-300", TONE_STROKE[tone])}
            strokeDasharray={`${filled} ${full}`}
          />
        )}
      </g>
    </svg>
  )
  const labelEl = label ? (
    <ProgressPrimitive.Label id={labelId} data-slot="progress-label" className={cn("font-medium text-tertiary", c.label)}>
      {asWritten(label)}
    </ProgressPrimitive.Label>
  ) : null
  const number = (
    <span aria-hidden suppressHydrationWarning data-slot="progress-value" className={cn("font-semibold text-primary tabular-nums", c.number)}>
      {percent}
    </span>
  )

  if (size === "3xs")
    return (
      <div className="flex items-center gap-md">
        {ring}
        {number}
        {labelEl}
      </div>
    )
  if (size === "2xs")
    return (
      <div className={cn("flex w-16 flex-col items-center text-center", !isHalf && "gap-xs")}>
        <div className="relative grid place-items-center">
          {ring}
          <span className={cn("absolute flex", isHalf && c.half)}>{number}</span>
        </div>
        {labelEl}
      </div>
    )
  return (
    <div className="relative grid place-items-center" style={{ width: c.box, height: h }}>
      {ring}
      <div className={cn("absolute flex flex-col items-center text-center", isHalf && c.half)}>
        {labelEl}
        {number}
      </div>
    </div>
  )
}

export { Progress }
export type { ProgressProps, ProgressTone, ProgressShape, ProgressLabelPosition }
