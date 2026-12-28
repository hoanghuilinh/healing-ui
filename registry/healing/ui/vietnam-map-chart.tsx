import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import { ChartDataTable } from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"
import {
  VIETNAM_FRAME,
  VIETNAM_HEIGHT,
  VIETNAM_WIDTH,
  VietnamIslandNames,
  VietnamIslets,
  vietnamPlace,
} from "@/registry/healing/ui/vietnam-map-base"
import { VIETNAM_LAND } from "@/registry/healing/ui/vietnam-map-data"

// Vietnam map chart theo Figma 17076:2905 region=vietnam (docs/mapping/chart.md).
// Quần đảo Hoàng Sa và Trường Sa luôn hiện, không có prop để tắt.
// Hình là SVG giữ tỉ lệ, bong bóng và chữ là HTML nên cỡ không đổi theo khung.

type VietnamMapPoint = {
  name: string
  /** Toạ độ, ví dụ Hà Nội: lng 105.85, lat 21.03. */
  lng: number
  lat: number
  value: number
  /** Phía đặt tên so với bong bóng. Mặc định right; đổi khi tên đè lên điểm bên cạnh. */
  labelSide?: "right" | "left" | "top" | "bottom"
}

type VietnamMapChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình, ví dụ "Orders by city. Hà Nội and TP. Hồ Chí Minh lead". */
    label: string
    /** Mỗi địa điểm một bong bóng, diện tích theo value. */
    data: readonly VietnamMapPoint[]
    /** Tên của con số trong tooltip và bảng, ví dụ "Orders". */
    valueLabel?: string
    valueFormatter?: (value: number) => string
    /** Màu bong bóng. Mặc định var(--color-chart-1). */
    color?: string
    /** Tên địa điểm cạnh bong bóng. Tên hai quần đảo luôn hiện. */
    showLabels?: boolean
    showLegend?: boolean
    showTooltip?: boolean
    /** Class của bản đồ và chú thích, ví dụ max-w-120 để bản đồ lớn hơn 360 px. */
    chartClassName?: string
  }

/** Đường kính bong bóng lớn nhất, nhỏ nhất. */
const LARGEST = 36
const SMALLEST = 8

/** Mercator, 24.4 px mỗi độ kinh, Hà Nội ở (99.2, 112): cùng phép chiếu với VIETNAM_LAND. */
const DEGREE = 24.4
const mercator = (lat: number) =>
  Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI)
const project = (lng: number, lat: number) => ({
  x: 99.2 + DEGREE * (lng - 105.8542),
  y: 112 - DEGREE * (mercator(lat) - mercator(21.0278)),
})

const SIDE = {
  right: "start-full ms-xs top-1/2 -translate-y-1/2",
  left: "end-full me-xs top-1/2 -translate-y-1/2",
  top: "bottom-full mb-xxs left-1/2 -translate-x-1/2",
  bottom: "top-full mt-xxs left-1/2 -translate-x-1/2",
}

/** Bản đồ Việt Nam với bong bóng theo địa điểm. */
function VietnamMapChart({
  label,
  data,
  valueLabel,
  valueFormatter,
  locale,
  labels,
  color = "var(--color-chart-1)",
  showLabels = true,
  showLegend = true,
  showTooltip = true,
  chartClassName,
  className,
  ...props
}: VietnamMapChartProps) {
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const amount = valueLabel ?? text.labels.value
  const max = Math.max(0, ...data.map((point) => point.value))
  // Từ lớn đến nhỏ: bong bóng nhỏ nằm trên, phím mũi tên và bảng đi theo thứ hạng.
  const points = [...data]
    .sort((a, b) => b.value - a.value)
    .map((point, i) => ({
      ...point,
      id: String(i),
      // Đường kính nguyên: số lẻ thì trình duyệt làm tròn rộng, cao khác nhau, bong bóng bị méo.
      size: Math.max(
        SMALLEST,
        Math.round(Math.sqrt(Math.max(0, point.value) / (max || 1)) * LARGEST)
      ),
    }))
  const bubble = (size: number) => ({
    width: size,
    height: size,
    background: `color-mix(in oklab, ${color} 70%, transparent)`,
  })
  return (
    <figure
      data-slot="vietnam-map-chart"
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 flex-col gap-md print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-90 flex-col gap-md",
          chartClassName
        )}
      >
        <ChartMarks
          dir="ltr"
          label={label}
          marks={
            showTooltip
              ? points.map((point) => ({
                  id: point.id,
                  heading: point.name,
                  rows: [
                    {
                      label: amount,
                      value: format(point.value),
                      color,
                      swatch: "dot" as const,
                    },
                  ],
                }))
              : []
          }
          className={VIETNAM_FRAME}
        >
          <svg
            viewBox={`0 0 ${VIETNAM_WIDTH} ${VIETNAM_HEIGHT}`}
            className="size-full fill-(--color-bg-quaternary) stroke-(--color-border-primary) stroke-[0.5] forced-colors:fill-[Canvas] forced-colors:stroke-[CanvasText]"
          >
            <path transform="scale(0.1)" strokeWidth={5} d={VIETNAM_LAND} />
            <VietnamIslets name="hoangSa" />
            <VietnamIslets name="truongSa" />
          </svg>
          <VietnamIslandNames labels={text.labels} />
          {points.map((point) => (
            <span
              key={point.id}
              className="absolute -translate-1/2"
              style={vietnamPlace(project(point.lng, point.lat))}
            >
              <span
                data-mark={point.id}
                className="block rounded-full ring-1 ring-(--color-bg-primary) forced-color-adjust-none data-active:ring-2"
                style={bubble(point.size)}
              />
              {showLabels && (
                <span
                  data-with={point.id}
                  className={cn(
                    "pointer-events-none absolute font-medium whitespace-nowrap text-secondary data-active:text-primary",
                    SIDE[point.labelSide ?? "right"]
                  )}
                >
                  <bdi>{point.name}</bdi>
                </span>
              )}
            </span>
          ))}
        </ChartMarks>
        {showLegend && (
          <div
            data-slot="chart-size-legend"
            aria-hidden
            className="flex items-center justify-end gap-sm text-xs text-quaternary"
          >
            <span
              className="rounded-full forced-color-adjust-none"
              style={bubble(10)}
            />
            {text.labels.small}
            <span
              className="ms-xs rounded-full forced-color-adjust-none"
              style={bubble(24)}
            />
            {text.labels.large}
          </div>
        )}
      </div>
      <ChartDataTable
        caption={label}
        columns={[text.labels.region, amount]}
        rows={points.map((point) => [point.name, format(point.value)])}
      />
    </figure>
  )
}

export { VietnamMapChart }
export type { VietnamMapChartProps, VietnamMapPoint }
