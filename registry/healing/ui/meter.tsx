"use client"

import * as React from "react"
import { Meter as MeterPrimitive } from "@base-ui/react/meter"

import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Meter (17072:2931), đồng hồ bán nguyệt có vùng ngưỡng. type zones · single; size xs · md · xl;
// showTarget, showMarker, showZoneLabels. Bảng ánh xạ: docs/mapping/meter.md.
// Base UI Meter cho role="meter" và aria-value*; cung vẽ bằng SVG (Figma ghi "SVG arc").

const LABELS = { poor: "Poor", fair: "Fair", good: "Good" }

type MeterSize = "xs" | "md" | "xl"
type MeterType = "zones" | "single"
type MeterTone = "error" | "warning" | "success" | "brand" | "gray"

type MeterZone = {
  /** Giá trị kết thúc vùng (cùng thang min, max). Vùng bắt đầu ở cuối vùng trước. */
  to: number
  tone: MeterTone
  /** Tên vùng: hiện quanh cung (showZoneLabels) và đọc kèm giá trị. */
  label: string
}

// Số đo Figma: cung rộng 160, 240, 320 (đường giữa nét bán kính 74, 112, 150), nét 12, 16, 20; khung 202, 266, 332.
const GEO: Record<
  MeterSize,
  {
    w: number
    h: number
    r: number
    sw: number
    box: string
    label: string
    value: string
  }
> = {
  xs: {
    w: 202,
    h: 108,
    r: 74,
    sw: 12,
    box: "aspect-202/108 w-50.5",
    label: "text-xs",
    value: "text-xl",
  },
  md: {
    w: 266,
    h: 150,
    r: 112,
    sw: 16,
    box: "aspect-266/150 w-66.5",
    label: "text-sm",
    value: "text-display-xs",
  },
  xl: {
    w: 332,
    h: 192,
    r: 150,
    sw: 20,
    box: "aspect-332/192 w-83",
    label: "text-sm",
    value: "text-display-sm",
  },
}

const TONE: Record<MeterTone, string> = {
  // Tương phản cao: màu là dữ liệu nên giữ, không đổi hết thành màu chữ.
  error:
    "stroke-(--color-fg-error-primary) forced-colors:stroke-(--color-chart-negative)",
  warning:
    "stroke-(--color-fg-warning-primary) forced-colors:stroke-(--color-utility-yellow-500)",
  success:
    "stroke-(--color-fg-success-primary) forced-colors:stroke-(--color-chart-positive)",
  brand: "stroke-(--color-chart-1)",
  gray: "stroke-(--color-fg-quaternary) forced-colors:stroke-(--color-chart-neutral)",
}

const GAP = 4 // khe giữa các vùng (px theo đường giữa nét)

type MeterProps = Omit<MeterPrimitive.Root.Props, "children" | "locale"> & {
  /** Tên chỉ số (Figma label), hiện trên giá trị; cũng là tên đọc. */
  label: React.ReactNode
  /** Chữ giá trị thay cho số tự định dạng (Figma value), ví dụ "720 points". */
  valueText?: string
  /** zones: các vùng ngưỡng nhiều màu (mặc định) · single: một màu chart-1 trên rãnh bg-tertiary. */
  type?: MeterType
  /** xs 160 · md 240 · xl 320. Mặc định xs. */
  size?: MeterSize
  /** Các vùng của type zones. Mặc định Poor 0 đến 40, Fair 40 đến 70, Good 70 đến 100. */
  zones?: readonly MeterZone[]
  /** Vạch mục tiêu (Figma showTarget), cùng thang với value. */
  target?: number
  /** Vạch chỉ giá trị (Figma showMarker). Mặc định true. */
  showMarker?: boolean
  /** Tên vùng quanh cung (zones) hoặc nhãn min, max ở hai đầu (single). Mặc định true. */
  showZoneLabels?: boolean
  /** Cách viết số. Mặc định theo LabelsProvider, không có thì "en-US". */
  locale?: string
}

/** Đồng hồ đo một giá trị so với vùng ngưỡng hoặc mục tiêu (role="meter"). Không dùng cho tiến độ: dùng Progress. */
function Meter({
  label,
  valueText,
  type = "zones",
  size = "xs",
  zones: zonesProp,
  target,
  showMarker = true,
  showZoneLabels = true,
  value,
  min = 0,
  max = 100,
  format,
  locale: localeProp,
  className,
  getAriaValueText,
  ...props
}: MeterProps) {
  // id tự đặt để tên đọc có sẵn trong HTML từ máy chủ: Base UI chỉ nối nhãn khi trang đã chạy JavaScript.
  const labelId = React.useId()
  const labels = useLabels("meter", LABELS)
  const locale = useLocale(localeProp)
  const zones: readonly MeterZone[] = zonesProp ?? [
    { to: 40, tone: "error", label: labels.poor },
    { to: 70, tone: "warning", label: labels.fair },
    { to: 100, tone: "success", label: labels.good },
  ]
  const g = GEO[size]
  const cx = g.w / 2
  const cy = g.h - g.sw / 2
  const frac = (v: number) =>
    Math.min(1, Math.max(0, (v - min) / (max - min || 1)))
  // Góc: min ở bên trái (180°), max ở bên phải (0°).
  const point = (f: number, radius: number) => {
    const a = Math.PI * (1 - f)
    // Làm tròn: Math.cos, Math.sin của máy chủ và trình duyệt lệch nhau ở số lẻ cuối, React báo HTML không khớp.
    const round = (n: number) => Math.round(n * 100) / 100
    return [
      round(cx + radius * Math.cos(a)),
      round(cy - radius * Math.sin(a)),
    ] as const
  }
  const arc = (f0: number, f1: number) => {
    const [x0, y0] = point(f0, g.r)
    const [x1, y1] = point(f1, g.r)
    return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${g.r} ${g.r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
  }
  const gapF = GAP / (Math.PI * g.r)
  const radial = (
    f: number,
    length: number,
    width: number,
    cls: string,
    key: string
  ) => {
    const deg = 90 - 180 * (1 - f) // xoay vạch dọc theo bán kính
    const [x, y] = point(f, g.r)
    return (
      <rect
        key={key}
        x={-width / 2}
        y={-length / 2}
        width={width}
        height={length}
        rx={width / 2}
        transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${deg.toFixed(2)})`}
        className={cls}
      />
    )
  }

  const current = zones.find((z) => value <= z.to) ?? zones[zones.length - 1]
  // Nhãn hai đầu (single): theo format nếu có, không thì phần trăm như giá trị mặc định của Base UI.
  const scale = (n: number) =>
    format
      ? new Intl.NumberFormat(locale, format).format(n)
      : new Intl.NumberFormat(locale, { style: "percent" }).format(frac(n))

  return (
    <MeterPrimitive.Root
      data-slot="meter"
      data-size={size}
      data-type={type}
      aria-labelledby={labelId}
      value={value}
      min={min}
      max={max}
      format={format}
      locale={locale}
      getAriaValueText={
        getAriaValueText ??
        ((formatted) => {
          const text = valueText ?? formatted
          return type === "zones" && current
            ? `${text}, ${current.label}`
            : text
        })
      }
      // Khung hẹp hơn thì cả đồng hồ thu nhỏ theo tỉ lệ (svg theo viewBox), không tràn. Đổi bề rộng bằng className.
      className={cn(
        "relative inline-block max-w-full shrink-0",
        g.box,
        className
      )}
      {...props}
    >
      <svg
        aria-hidden
        viewBox={`0 0 ${g.w} ${g.h}`}
        className="absolute inset-0 size-full overflow-visible"
      >
        {type === "zones" ? (
          zones.map((z, i) => {
            const f0 = frac(i === 0 ? min : zones[i - 1].to)
            const f1 = frac(z.to)
            const a = i === 0 ? f0 : f0 + gapF / 2
            const b = i === zones.length - 1 ? f1 : f1 - gapF / 2
            return (
              <path
                key={i}
                d={arc(a, b)}
                fill="none"
                strokeWidth={g.sw}
                className={TONE[z.tone]}
              />
            )
          })
        ) : (
          <>
            <path
              d={arc(0, 1)}
              fill="none"
              strokeWidth={g.sw}
              className="stroke-(--color-bg-tertiary)"
            />
            {frac(value) > 0 ? (
              <path
                d={arc(0, frac(value))}
                fill="none"
                strokeWidth={g.sw}
                className={TONE.brand}
              />
            ) : null}
          </>
        )}
        {target !== undefined
          ? radial(
              frac(target),
              g.sw + 10,
              2,
              "fill-(--color-fg-primary)",
              "target"
            )
          : null}
        {showMarker
          ? radial(
              frac(value),
              g.sw + 8,
              4,
              // Viền 2 bg-primary phía ngoài như Figma: nét 4 vẽ dưới phần tô (paint-order) nên thân vạch giữ đủ 4 × (nét + 8).
              "fill-(--color-fg-primary) stroke-(--color-bg-primary) [stroke-width:4] [paint-order:stroke]",
              "marker"
            )
          : null}
        {showZoneLabels && type === "zones"
          ? zones.map((z, i) => {
              const f0 = frac(i === 0 ? min : zones[i - 1].to)
              const mid = (f0 + frac(z.to)) / 2
              const [x, y] = point(mid, g.r + g.sw / 2 + 6)
              const anchor =
                Math.abs(x - cx) < 8 ? "middle" : x < cx ? "end" : "start"
              return (
                <text
                  key={i}
                  x={x}
                  y={y}
                  textAnchor={anchor}
                  dominantBaseline={anchor === "middle" ? "auto" : "middle"}
                  className="fill-(--color-text-tertiary) text-xs font-medium"
                >
                  {z.label}
                </text>
              )
            })
          : null}
        {showZoneLabels && type === "single" ? (
          <>
            <text
              x={cx - g.r + g.sw / 2 + 4}
              y={g.h - 14}
              className="fill-(--color-text-tertiary) text-xs"
            >
              {scale(min)}
            </text>
            <text
              x={cx + g.r - g.sw / 2 - 4}
              y={g.h - 14}
              textAnchor="end"
              className="fill-(--color-text-tertiary) text-xs"
            >
              {scale(max)}
            </text>
          </>
        ) : null}
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        <MeterPrimitive.Label
          id={labelId}
          data-slot="meter-label"
          className={cn("font-medium text-tertiary", g.label)}
        >
          {label}
        </MeterPrimitive.Label>
        <MeterPrimitive.Value
          data-slot="meter-value"
          className={cn("font-semibold text-primary tabular-nums", g.value)}
        >
          {(formatted) => valueText ?? formatted}
        </MeterPrimitive.Value>
      </div>
    </MeterPrimitive.Root>
  )
}

export { Meter }
export type { MeterProps, MeterSize, MeterTone, MeterType, MeterZone }
