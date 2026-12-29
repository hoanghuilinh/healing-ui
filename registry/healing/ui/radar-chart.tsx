import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { ONE_LINE } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  CHART_LEGEND_BESIDE,
  chartColor,
  type ChartConfig,
  ChartDataTable,
  ChartLegendList,
  chartTextWidth,
  niceAxis,
  rowText,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Radar chart theo Figma 1084:7362, khung .Radar chart base (docs/mapping/chart.md).
// data, index, config giống Line, Bar chart. Hình là SVG, chữ là HTML nên không co theo khung; chạy được trong Server Component.

type RadarChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình. */
    label: string
    /** Mỗi dòng một trục (tiêu chí), 5 đến 8 trục. */
    data: readonly Record<string, unknown>[]
    /** Khoá chứa tên trục. */
    index: string
    /** Chuỗi dữ liệu, tối đa 3. Chuỗi đầu vẽ trên cùng. */
    config: ChartConfig
    /** Giá trị ở vòng ngoài cùng, chung cho mọi trục. Mặc định số tròn trên giá trị lớn nhất. */
    max?: number
    valueFormatter?: (value: number) => string
    /** Mặc định hiện khi có từ hai chuỗi. */
    showLegend?: boolean
    legendPosition?: "bottom" | "right"
    showGridLines?: boolean
    /** Số ở các vòng, trên trục thứ nhất. Mặc định tắt vì che dữ liệu. */
    showTickLabels?: boolean
    showTooltip?: boolean
  }

const RINGS = [0.2, 0.4, 0.6, 0.8, 1]
const fixed = (value: number) => Number(value.toFixed(4))

/** So sánh nhiều tiêu chí cùng thang đo của một đến ba đối tượng. */
function RadarChart({
  label,
  data,
  index,
  config,
  max: end,
  valueFormatter,
  locale,
  labels,
  showLegend,
  legendPosition = "bottom",
  showGridLines = true,
  showTickLabels = false,
  showTooltip = true,
  className,
  ...props
}: RadarChartProps) {
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const keys = Object.keys(config)
  const number = (row: Record<string, unknown>, key: string) => {
    const value = row[key]
    return typeof value === "number" ? value : null
  }
  const values = data.flatMap((row) => keys.map((key) => number(row, key) ?? 0))
  const max = end ?? niceAxis(values).at(-1) ?? 1
  // Trục đầu ở 12 giờ, đi theo chiều kim đồng hồ; toạ độ tính theo bán kính 1.
  const at = (i: number, radius: number) => {
    const angle = (i / data.length) * 2 * Math.PI
    return {
      x: fixed(radius * Math.sin(angle)),
      y: fixed(-radius * Math.cos(angle)),
    }
  }
  const all = data.map((_, i) => i)
  const corners = (axes: readonly number[], radius: (i: number) => number) =>
    axes
      .map((i) => at(i, radius(i)))
      .map((p) => `${p.x},${p.y}`)
      .join(" ")
  const share = (row: Record<string, unknown>, key: string) =>
    max > 0 ? Math.min(1, Math.max(0, (number(row, key) ?? 0) / max)) : 0
  // Các tiêu chí liền nhau có đủ số, đi vòng qua đỉnh. Thiếu số thì hình hở ở đó: kéo về tâm sẽ đọc thành 0.
  const runs = (key: string) => {
    const has = (i: number) => number(data[i] ?? {}, key) != null
    const gap = all.findIndex((i) => !has(i))
    if (gap < 0) return [all]
    const found: number[][] = [[]]
    for (const step of all.slice(1)) {
      const i = (gap + step) % all.length
      if (has(i)) found.at(-1)?.push(i)
      else found.push([])
    }
    return found.filter((run) => run.length > 0)
  }
  // Tâm cách mép trên một bán kính và 32 cho nhãn; số trục lẻ thì đáy hình cao hơn đỉnh nên khung thấp lại theo.
  const low = Math.max(0, ...data.map((_, i) => at(i, 1).y))
  const place = (p: { x: number; y: number }, offset = 0) => ({
    left: `calc(50% + (var(--r) + ${offset}px) * ${p.x})`,
    top: `calc(32px + var(--r) + (var(--r) + ${offset}px) * ${p.y})`,
  })
  // Tên trục ở đỉnh, đáy nằm một dòng; tên hai bên xuống tối đa hai dòng, tên thấp nhất thì cần thêm chỗ ở đáy
  // (ngoài 32 đã chừa). wrap: bề rộng tối đa của tên, 68 khi khung hẹp và 120 khi rộng.
  const upright = (i: number) => Math.abs(at(i, 1).x) < 0.01
  const more = (wrap: number) =>
    Math.max(
      0,
      ...data.map((row, i) => {
        const { y } = at(i, 1)
        const width = (chartTextWidth(rowText(row[index])) * 14) / 12
        return upright(i) || width <= wrap
          ? 0
          : Math.ceil((y - low) * 84 + 12 * y + (y + 1) * 20 - 32)
      })
    )
  const show = (row: Record<string, unknown>, key: string) => {
    const value = number(row, key)
    return value == null ? text.labels.noData : format(value)
  }
  const line = { vectorEffect: "non-scaling-stroke" as const }
  return (
    <figure
      data-slot="radar-chart"
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 print:break-inside-avoid",
        legendPosition === "right"
          ? "flex-wrap items-start justify-center gap-2xl"
          : "flex-col items-center gap-2xl",
        className
      )}
      {...props}
    >
      {/* Bán kính 160 như Figma; khung hẹp thì thu lại để chừa 76 mỗi bên cho nhãn. */}
      <div
        className={cn(
          "@container w-full min-w-0",
          legendPosition === "right" && "max-w-120 grow basis-72"
        )}
      >
        <ChartMarks
          dir="ltr"
          label={label}
          marks={
            showTooltip
              ? data.map((row, i) => ({
                  id: String(i),
                  heading: rowText(row[index]),
                  rows: keys.map((key) => ({
                    label: config[key]?.label ?? key,
                    value: show(row, key),
                    color: chartColor(config, key),
                  })),
                }))
              : []
          }
          className="h-[calc(var(--r)*var(--tall)+64px+var(--more-sm))] w-full text-sm [--r:min(160px,50cqw-76px)] @[480px]:h-[calc(var(--r)*var(--tall)+64px+var(--more-lg))]"
          style={
            {
              "--tall": 1 + low,
              "--more-sm": `${more(68)}px`,
              "--more-lg": `${more(120)}px`,
            } as React.CSSProperties
          }
        >
          <svg
            viewBox="-1 -1 2 2"
            className="absolute top-8 left-1/2 size-[calc(2*var(--r))] -translate-x-1/2 overflow-visible forced-color-adjust-none"
          >
            {showGridLines && (
              <g
                fill="none"
                stroke="var(--color-utility-neutral-100)"
                className="forced-colors:stroke-(--color-border-secondary)"
              >
                {RINGS.map((ring) => (
                  <polygon
                    key={ring}
                    points={corners(all, () => ring)}
                    {...line}
                  />
                ))}
                {data.map((_, i) => {
                  const p = at(i, 1)
                  return <line key={i} x2={p.x} y2={p.y} {...line} />
                })}
              </g>
            )}
            {[...keys].reverse().map((key) =>
              runs(key).map((run) => {
                const points = corners(run, (i) => share(data[i] ?? {}, key))
                const fill = { fill: chartColor(config, key), fillOpacity: 0.2 }
                const stroke = {
                  stroke: chartColor(config, key),
                  strokeWidth: 2,
                  strokeLinejoin: "round" as const,
                  ...line,
                }
                return run.length === all.length ? (
                  <polygon key={key} points={points} {...fill} {...stroke} />
                ) : (
                  <React.Fragment key={`${key} ${run[0]}`}>
                    <polygon points={`0,0 ${points}`} {...fill} />
                    <polyline points={points} fill="none" {...stroke} />
                  </React.Fragment>
                )
              })
            )}
            {/* Vùng trỏ của một trục: nửa góc mỗi bên. */}
            {showTooltip &&
              data.map((_, i) => {
                const reach = 1.3
                const points = [
                  at(i - 0.5, reach),
                  at(i, reach),
                  at(i + 0.5, reach),
                ].map((p) => `${p.x},${p.y}`)
                return (
                  <polygon
                    key={i}
                    data-mark={i}
                    points={`0,0 ${points.join(" ")}`}
                    fill="transparent"
                  />
                )
              })}
          </svg>
          {data.map((row, i) => {
            const p = at(i, 1)
            return (
              <React.Fragment key={i}>
                <span
                  dir="auto"
                  data-with={i}
                  className={cn(
                    "absolute w-max text-center font-medium text-tertiary data-active:text-primary",
                    upright(i)
                      ? cn(ONE_LINE, "max-w-[calc(var(--r)*1.4)]")
                      : "line-clamp-2 max-w-17 @[480px]:max-w-30"
                  )}
                  style={{
                    ...place(p, 12),
                    transform: `translate(${(p.x - 1) * 50}%, ${(p.y - 1) * 50}%)`,
                  }}
                >
                  {rowText(row[index])}
                </span>
                {[...keys]
                  .reverse()
                  .filter((key) => number(row, key) != null)
                  .map((key) => (
                    <span
                      key={key}
                      data-with={i}
                      className={cn(
                        "pointer-events-none absolute size-3 -translate-1/2 rounded-full border-2 border-(--color-bg-primary) forced-color-adjust-none",
                        // Một, hai trục, hay hai bên đều thiếu số thì không có nét nào: chấm luôn hiện để giá trị không mất.
                        data.length > 2 &&
                          !runs(key).some(
                            (run) => run.length === 1 && run[0] === i
                          ) &&
                          "opacity-0 data-active:opacity-100"
                      )}
                      style={{
                        ...place(at(i, share(row, key))),
                        background: chartColor(config, key),
                      }}
                    />
                  ))}
              </React.Fragment>
            )
          })}
          {showTickLabels &&
            RINGS.map((ring) => (
              <span
                key={ring}
                className="pointer-events-none absolute -translate-y-1/2 ps-xs text-xs text-quaternary"
                style={place(at(0, ring))}
              >
                <bdi>{format(max * ring)}</bdi>
              </span>
            ))}
        </ChartMarks>
      </div>
      {(showLegend ?? keys.length > 1) && (
        <ChartLegendList
          orientation={legendPosition === "right" ? "vertical" : "horizontal"}
          className={
            legendPosition === "bottom" ? "justify-center" : CHART_LEGEND_BESIDE
          }
          items={keys.map((key) => ({
            key,
            label: config[key]?.label ?? key,
            color: chartColor(config, key),
          }))}
        />
      )}
      <ChartDataTable
        caption={label}
        columns={[
          text.labels.criteria,
          ...keys.map((key) => config[key]?.label ?? key),
        ]}
        rows={data.map((row) => [
          rowText(row[index]),
          ...keys.map((key) => show(row, key)),
        ])}
      />
    </figure>
  )
}

export { RadarChart }
export type { RadarChartProps }
