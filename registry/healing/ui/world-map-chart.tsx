import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  CHART_DIVERGING,
  CHART_SEQUENTIAL,
  ChartDataTable,
  chartScale,
  ChartScaleLegend,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"
import {
  WORLD_HEIGHT,
  WORLD_POINTS,
  WORLD_SHAPES,
  WORLD_WIDTH,
} from "@/registry/healing/ui/world-map-data"

// World map chart theo Figma 17076:2905 region=world (docs/mapping/chart.md).
// Đường viền nằm sẵn trong world-map-data nên không cần d3 hay react-simple-maps; chạy được trong Server Component.

type WorldMapDatum = {
  /** Mã ISO 3166-1 hai chữ, ví dụ "VN", "US". */
  code: string
  value: number
  /** Tên riêng, thay tên có sẵn theo locale. */
  name?: string
}

type WorldMapChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình, ví dụ "Sessions by country. The US and Vietnam lead". */
    label: string
    data: readonly WorldMapDatum[]
    /** Tên của con số trong tooltip và bảng, ví dụ "Sessions". */
    valueLabel?: string
    valueFormatter?: (value: number) => string
    /** sequential (mặc định): độ lớn, một màu · diverging: chênh lệch quanh 0, hai màu. */
    scale?: "sequential" | "diverging"
    /** Khoảng của thang màu. Mặc định từ 0 đến số lớn nhất. */
    domain?: readonly [number, number]
    showLegend?: boolean
    showTooltip?: boolean
  }

/** Nước không có số liệu. Thang diverging đã dùng xám đậm hơn cho mốc giữa nên ở đây nhạt hơn một bậc. */
const NO_DATA = {
  sequential: "var(--color-bg-quaternary)",
  diverging: "var(--color-bg-tertiary)",
}
const at = (value: number, size: number) =>
  `${Number(((value / size) * 100).toFixed(2))}%`

/** Bản đồ thế giới tô màu theo số liệu từng nước. */
function WorldMapChart({
  label,
  data,
  valueLabel,
  valueFormatter,
  locale = "en-US",
  labels,
  scale = "sequential",
  domain,
  showLegend = true,
  showTooltip = true,
  className,
  ...props
}: WorldMapChartProps) {
  const id = React.useId()
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const amount = valueLabel ?? text.labels.value
  const regions = new Intl.DisplayNames(locale, { type: "region" })
  const color = chartScale(
    data.map((item) => item.value),
    scale,
    domain
  )
  // Từ lớn đến nhỏ: cũng là thứ tự của phím mũi tên và của bảng.
  const rows = [...data]
    .sort((a, b) => b.value - a.value)
    .map((item) => {
      const code = item.code.toUpperCase()
      return {
        code,
        name:
          item.name ??
          (/^[A-Z]{2}$/.test(code) ? regions.of(code) : undefined) ??
          item.code,
        value: item.value,
        color: color(item.value),
      }
    })
  const known = new Set(rows.map((row) => row.code))
  const rest = Object.keys(WORLD_SHAPES).filter((code) => !known.has(code))
  const shapes = rows.filter((row) => WORLD_SHAPES[row.code])
  return (
    <figure
      data-slot="world-map-chart"
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 flex-col gap-2xl print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <ChartMarks
        dir="ltr"
        label={label}
        marks={
          showTooltip
            ? rows.map((row) => ({
                id: row.code,
                heading: row.name,
                rows: [
                  { label: amount, value: format(row.value), color: row.color },
                ],
              }))
            : []
        }
        className="w-full"
        style={{ aspectRatio: `${WORLD_WIDTH} / ${WORLD_HEIGHT}` }}
      >
        <svg
          viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
          className="size-full overflow-visible stroke-(--color-bg-primary) stroke-[0.5] forced-color-adjust-none"
        >
          <path
            fill={NO_DATA[scale]}
            vectorEffect="non-scaling-stroke"
            d={rest.map((c) => WORLD_SHAPES[c]).join("")}
          />
          {shapes.map((row) => (
            <g key={row.code} data-mark={row.code} fill={row.color}>
              {/* Thuộc tính, không phải lớp CSS: bản sao qua use không nhận lớp theo phần tử cha. */}
              <path
                id={`${id}${row.code}`}
                vectorEffect="non-scaling-stroke"
                d={WORLD_SHAPES[row.code]}
              />
            </g>
          ))}
          {/* Viền nước đang trỏ vẽ sau cùng để không bị nước bên cạnh che. */}
          <g
            fill="none"
            className="pointer-events-none stroke-(--color-fg-primary) stroke-[1.5]"
          >
            {shapes.map((row) => (
              <use
                key={row.code}
                href={`#${id}${row.code}`}
                data-with={row.code}
                className="invisible data-active:visible"
              />
            ))}
          </g>
        </svg>
        {rows.map((row) => {
          const point = WORLD_SHAPES[row.code]
            ? undefined
            : WORLD_POINTS[row.code]
          return (
            point && (
              <span
                key={row.code}
                data-mark={row.code}
                className="absolute size-2 -translate-1/2 rounded-full ring-1 ring-(--color-bg-primary) forced-color-adjust-none before:absolute before:-inset-1 data-active:z-1 data-active:ring-(--color-fg-primary)"
                style={{
                  left: at(point[0], WORLD_WIDTH),
                  top: at(point[1], WORLD_HEIGHT),
                  background: row.color,
                }}
              />
            )
          )
        })}
      </ChartMarks>
      {showLegend && (
        <ChartScaleLegend
          colors={scale === "diverging" ? CHART_DIVERGING : CHART_SEQUENTIAL}
          low={text.labels.less}
          high={text.labels.more}
          noData={
            rest.length
              ? { label: text.labels.noData, color: NO_DATA[scale] }
              : undefined
          }
          className="flex-wrap justify-end"
        />
      )}
      <ChartDataTable
        caption={label}
        columns={[text.labels.region, amount]}
        rows={rows.map((row) => [row.name, format(row.value)])}
      />
    </figure>
  )
}

export { WorldMapChart }
export type { WorldMapChartProps, WorldMapDatum }
