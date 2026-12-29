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
  VIETNAM_ARCHIPELAGOS,
  VIETNAM_FRAME,
  VIETNAM_HEIGHT,
  VIETNAM_WIDTH,
  VietnamIslandNames,
  VietnamIslets,
  type VietnamArchipelago,
} from "@/registry/healing/ui/vietnam-map-base"
import { VIETNAM_LAND } from "@/registry/healing/ui/vietnam-map-data"
import {
  VIETNAM_PROVINCE_SHAPES,
  VIETNAM_PROVINCES,
} from "@/registry/healing/ui/vietnam-province-data"

// Vietnam province map chart theo Figma Map chart 17076:2905 region=vietnam-province: tô màu theo 34 tỉnh, thành
// (docs/mapping/chart.md). Cách dùng như World map chart.
// Quần đảo Hoàng Sa thuộc Đà Nẵng, quần đảo Trường Sa thuộc Khánh Hòa: cùng màu, cùng tooltip với tỉnh, luôn hiện.

type VietnamProvinceDatum = {
  /** Mã tỉnh, thành trong danh mục hành chính, ví dụ "01" Hà Nội, "79" TP. Hồ Chí Minh. Mã dạng số cũng được: 1 là "01". */
  code: string | number
  value: number
  /** Tên riêng, thay tên có sẵn. */
  name?: string
}

type VietnamProvinceMapChartProps = Omit<
  React.ComponentProps<"figure">,
  "children"
> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình, ví dụ "Orders by province. TP. Hồ Chí Minh leads". */
    label: string
    data: readonly VietnamProvinceDatum[]
    /** Tên của con số trong tooltip và bảng, ví dụ "Orders". */
    valueLabel?: string
    valueFormatter?: (value: number) => string
    /** sequential (mặc định): độ lớn, một màu · diverging: chênh lệch quanh 0, hai màu. */
    scale?: "sequential" | "diverging"
    /** Khoảng của thang màu. Mặc định từ 0 đến số lớn nhất. */
    domain?: readonly [number, number]
    showLegend?: boolean
    showTooltip?: boolean
    /** Class của bản đồ và chú thích, ví dụ max-w-120 để bản đồ lớn hơn 360 px. */
    chartClassName?: string
  }

/** Tỉnh không có số liệu, như World map chart. */
const NO_DATA = {
  sequential: "var(--color-bg-quaternary)",
  diverging: "var(--color-bg-tertiary)",
}
const NAMES = new Map(VIETNAM_PROVINCES.map(({ code, name }) => [code, name]))
const ISLETS: Partial<Record<string, VietnamArchipelago>> = {
  "48": "hoangSa",
  "56": "truongSa",
}

/** Bản đồ Việt Nam tô màu theo số liệu từng tỉnh, thành. */
function VietnamProvinceMapChart({
  label,
  data,
  valueLabel,
  valueFormatter,
  locale,
  labels,
  scale = "sequential",
  domain,
  showLegend = true,
  showTooltip = true,
  chartClassName,
  className,
  ...props
}: VietnamProvinceMapChartProps) {
  const id = React.useId()
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const amount = valueLabel ?? text.labels.value
  const color = chartScale(
    data.map((item) => item.value),
    scale,
    domain
  )
  // Từ lớn đến nhỏ: cũng là thứ tự của phím mũi tên và của bảng.
  const known = [...data]
    .sort((a, b) => b.value - a.value)
    .map((item) => {
      const code = String(item.code).padStart(2, "0")
      return {
        code,
        name: item.name ?? NAMES.get(code) ?? code,
        value: format(item.value),
        color: color(item.value),
      }
    })
  // Tỉnh không có số liệu vẫn trỏ được để biết tên, xếp sau cùng.
  const missing = VIETNAM_PROVINCES.filter(
    ({ code }) => !known.some((row) => row.code === code)
  ).map(({ code, name }) => ({
    code,
    name,
    value: text.labels.noData,
    color: NO_DATA[scale],
  }))
  const rows = [...known, ...missing]
  const shapes = rows.filter((row) => NAMES.has(row.code))
  return (
    <figure
      data-slot="vietnam-province-map-chart"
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
              ? rows.map((row) => ({
                  id: row.code,
                  heading: row.name,
                  rows: [{ label: amount, value: row.value, color: row.color }],
                }))
              : []
          }
          className={VIETNAM_FRAME}
        >
          <svg
            viewBox={`0 0 ${VIETNAM_WIDTH} ${VIETNAM_HEIGHT}`}
            strokeLinejoin="round"
            className="size-full overflow-visible forced-color-adjust-none"
          >
            {/* Nét ngăn vẽ dưới màu của chính tỉnh đó, nên chỉ lấn sang tỉnh bên cạnh và không làm mất đảo nhỏ. */}
            <g
              paintOrder="stroke"
              className="stroke-(--color-bg-primary) stroke-[1.5]"
            >
              {shapes.map((row) => (
                <g key={row.code} data-mark={row.code} fill={row.color}>
                  {/* Thuộc tính, không phải lớp CSS: bản sao qua use không nhận lớp theo phần tử cha. */}
                  <path
                    id={`${id}${row.code}`}
                    transform="scale(0.1)"
                    vectorEffect="non-scaling-stroke"
                    d={VIETNAM_PROVINCE_SHAPES[row.code]}
                  />
                </g>
              ))}
            </g>
            {/* Viền bờ và biên giới: tỉnh màu nhạt vẫn tách khỏi nền. */}
            <g className="stroke-(--color-border-primary) stroke-[0.5]">
              <path
                fill="none"
                transform="scale(0.1)"
                vectorEffect="non-scaling-stroke"
                d={VIETNAM_LAND}
                className="pointer-events-none"
              />
              {shapes.map((row) => {
                const name = ISLETS[row.code]
                return (
                  name && (
                    <g key={row.code} data-mark={row.code} fill={row.color}>
                      {/* Đảo rất nhỏ nên vùng trỏ rộng hơn hình. */}
                      <circle
                        cx={VIETNAM_ARCHIPELAGOS[name].x}
                        cy={VIETNAM_ARCHIPELAGOS[name].y}
                        r={16}
                        fill="none"
                        stroke="none"
                        pointerEvents="all"
                      />
                      <VietnamIslets
                        id={`${id}${row.code}-islets`}
                        name={name}
                      />
                    </g>
                  )
                )
              })}
            </g>
            {/* Viền tỉnh đang trỏ vẽ sau cùng để không bị tỉnh bên cạnh che. */}
            <g
              fill="none"
              className="pointer-events-none stroke-(--color-fg-primary) stroke-[1.5]"
            >
              {shapes.map((row) => (
                <g
                  key={row.code}
                  data-with={row.code}
                  className="invisible data-active:visible"
                >
                  <use href={`#${id}${row.code}`} />
                  {ISLETS[row.code] && (
                    <use href={`#${id}${row.code}-islets`} />
                  )}
                </g>
              ))}
            </g>
          </svg>
          <VietnamIslandNames labels={text.labels} />
        </ChartMarks>
        {showLegend && (
          <ChartScaleLegend
            colors={scale === "diverging" ? CHART_DIVERGING : CHART_SEQUENTIAL}
            low={text.labels.less}
            high={text.labels.more}
            noData={
              missing.length
                ? { label: text.labels.noData, color: NO_DATA[scale] }
                : undefined
            }
            className="flex-wrap justify-end"
          />
        )}
      </div>
      <ChartDataTable
        caption={label}
        columns={[text.labels.region, amount]}
        rows={rows.map((row) => [row.name, row.value])}
      />
    </figure>
  )
}

export { VIETNAM_PROVINCES, VietnamProvinceMapChart }
export type { VietnamProvinceDatum, VietnamProvinceMapChartProps }
