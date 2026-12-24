import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  ChartDataTable,
  chartText,
  type ChartTextProps,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"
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
  }

const WIDTH = 360
const HEIGHT = 480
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
const place = ({ x, y }: { x: number; y: number }) => ({
  left: `${Number(((x / WIDTH) * 100).toFixed(2))}%`,
  top: `${Number(((y / HEIGHT) * 100).toFixed(2))}%`,
})

/** Bốn đảo tượng trưng quanh tâm quần đảo: x, y, bán kính ngang. */
const ISLETS = [
  [-3, -3, 3],
  [4, 2, 2],
  [-7, 3, 2],
  [1, -7, 2],
] as const
const ARCHIPELAGOS = [
  { name: "hoangSa", x: 248.8, y: 228.4, label: "bottom-full mb-md" },
  { name: "truongSa", x: 297.4, y: 390.9, label: "top-full mt-md" },
] as const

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
      size:
        max > 0
          ? Math.max(
              SMALLEST,
              Math.sqrt(Math.max(0, point.value) / max) * LARGEST
            )
          : SMALLEST,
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
      className={cn("flex w-full min-w-0 flex-col gap-md", className)}
      {...props}
    >
      <ChartMarks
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
        className="@container mx-auto aspect-[360/480] w-full max-w-90 text-xs leading-4"
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="size-full fill-(--color-bg-quaternary) stroke-(--color-border-primary) stroke-[0.5] forced-colors:fill-[Canvas] forced-colors:stroke-[CanvasText]"
        >
          <path transform="scale(0.1)" strokeWidth={5} d={VIETNAM_LAND} />
          {ARCHIPELAGOS.map((group) =>
            ISLETS.map(([x, y, r]) => (
              <ellipse
                key={`${group.name}${x}`}
                cx={group.x + x}
                cy={group.y + y}
                rx={r}
                ry={r === 3 ? 2.5 : r}
              />
            ))
          )}
        </svg>
        {ARCHIPELAGOS.map((group) => (
          <span
            key={group.name}
            className="absolute size-0 text-tertiary"
            style={place(group)}
          >
            <span
              className={cn(
                "absolute left-1/2 w-max -translate-x-1/2 text-center text-balance @max-[330px]:max-w-16",
                group.label
              )}
            >
              {text.labels[group.name]}
            </span>
          </span>
        ))}
        {points.map((point) => (
          <span
            key={point.id}
            className="absolute -translate-1/2"
            style={place(project(point.lng, point.lat))}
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
                {point.name}
              </span>
            )}
          </span>
        ))}
      </ChartMarks>
      {showLegend && (
        <div
          data-slot="chart-size-legend"
          aria-hidden
          className="mx-auto flex w-full max-w-90 items-center justify-end gap-sm text-xs text-quaternary"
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
