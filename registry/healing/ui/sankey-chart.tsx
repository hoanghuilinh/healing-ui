import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import { ChartDataTable, chartHue } from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Sankey chart theo Figma 17074:2873 (docs/mapping/chart.md).
// Mọi cột cùng một thang nên so được độ dày giữa các cột. Dải là SVG kéo giãn, nút và chữ là HTML nên không méo;
// không cần Recharts hay d3-sankey, chạy được trong Server Component.

type SankeyNode = {
  id: string
  label: string
  /** Mặc định chart-1 đến 8 theo thứ tự nodes. Kết quả tốt nên dùng chart-positive, còn lại chart-neutral. */
  color?: string
}

type SankeyLink = { source: string; target: string; value: number }

type SankeyChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình. */
    label: string
    /** Tối đa khoảng 15 nút, 3 đến 4 cột. */
    nodes: readonly SankeyNode[]
    /** Không có vòng lặp. */
    links: readonly SankeyLink[]
    showLabels?: boolean
    showValues?: boolean
    showTooltip?: boolean
    valueFormatter?: (value: number) => string
    /** descending (mặc định): nút lớn nằm trên · none: giữ thứ tự của nodes. */
    sortOrder?: "descending" | "none"
  }

/** Đơn vị vẽ: chiều cao 360 như Figma, khe giữa hai nút 12. */
const HEIGHT = 360
const GAP = 12
const round = (value: number) => Number(value.toFixed(2))

function layout(
  nodes: readonly SankeyNode[],
  links: readonly SankeyLink[],
  sort: boolean
) {
  const known = new Set(nodes.map((node) => node.id))
  const flows = links.filter(
    (link) => link.value > 0 && known.has(link.source) && known.has(link.target)
  )
  // Cột của nút: xa nhất tính từ nút đầu. Chặn số vòng để dữ liệu có vòng lặp không treo trang.
  const column = new Map(nodes.map((node) => [node.id, 0]))
  let moved = true
  for (let pass = 0; moved && pass < nodes.length; pass++) {
    moved = false
    for (const { source, target } of flows) {
      const next = (column.get(source) ?? 0) + 1
      if (next > (column.get(target) ?? 0) && next < nodes.length) {
        column.set(target, next)
        moved = true
      }
    }
  }
  const last = Math.max(0, ...column.values())
  const sum = (list: readonly SankeyLink[]) =>
    list.reduce((total, link) => total + link.value, 0)
  const boxes = nodes
    .map((node, i) => {
      const from = flows.filter((link) => link.target === node.id)
      const to = flows.filter((link) => link.source === node.id)
      return {
        ...node,
        color: node.color ?? chartHue(i),
        // Nút không đi tiếp nằm ở cột cuối.
        column: to.length ? (column.get(node.id) ?? 0) : last,
        value: Math.max(sum(from), sum(to)),
        y: 0,
        height: 0,
      }
    })
    .filter((node) => node.value > 0)
  const columns = Array.from({ length: last + 1 }, (_, c) => {
    const list = boxes.filter((node) => node.column === c)
    return sort ? list.sort((a, b) => b.value - a.value) : list
  })
  // Một thang cho mọi cột: cột nhiều nhất lấp đủ chiều cao, cột khác căn giữa.
  const scale = Math.min(
    ...columns
      .filter((list) => list.length > 0)
      .map(
        (list) =>
          (HEIGHT - GAP * (list.length - 1)) /
          list.reduce((total, node) => total + node.value, 0)
      )
  )
  for (const list of columns) {
    const tall =
      list.reduce((total, node) => total + node.value * scale, 0) +
      GAP * (list.length - 1)
    let y = (HEIGHT - tall) / 2
    for (const node of list) {
      node.y = y
      node.height = node.value * scale
      y += node.height + GAP
    }
  }
  const byId = new Map(boxes.map((node) => [node.id, node]))
  const ribbons = flows.flatMap((link, i) => {
    const source = byId.get(link.source)
    const target = byId.get(link.target)
    if (!source || !target || source.column >= target.column) return []
    return [
      { id: `link-${i}`, source, target, value: link.value, from: 0, to: 0 },
    ]
  })
  // Trên mỗi nút, dải xếp theo vị trí đầu bên kia để ít cắt nhau.
  for (const node of boxes) {
    let y = node.y
    for (const ribbon of ribbons
      .filter((item) => item.source === node)
      .sort((a, b) => a.target.y - b.target.y)) {
      ribbon.from = y
      y += ribbon.value * scale
    }
    y = node.y
    for (const ribbon of ribbons
      .filter((item) => item.target === node)
      .sort((a, b) => a.source.y - b.source.y)) {
      ribbon.to = y
      y += ribbon.value * scale
    }
  }
  return { columns, ribbons, last, scale }
}

/** Dòng chảy giữa các bước: độ dày dải theo lượng đi từ nguồn đến đích. */
function SankeyChart({
  label,
  nodes,
  links,
  showLabels = true,
  showValues = true,
  showTooltip = true,
  valueFormatter,
  locale,
  labels,
  sortOrder = "descending",
  className,
  ...props
}: SankeyChartProps) {
  const text = chartText({ locale, labels })
  const names = text.labels
  const format = valueFormatter ?? text.number
  const percent = (part: number, whole: number) =>
    text.percent(whole > 0 ? part / whole : 0)
  const { columns, ribbons, last, scale } = layout(
    nodes,
    links,
    sortOrder === "descending"
  )
  const left = (column: number) => (last ? (column / last) * 100 : 0)
  const boxes = columns.flat()
  const nodeId = (id: string) => `node-${nodes.findIndex((n) => n.id === id)}`
  const total = columns[0]?.reduce((sum, node) => sum + node.value, 0) ?? 0
  const padded = showLabels || showValues
  return (
    <figure
      data-slot="sankey-chart"
      aria-label={label}
      className={cn(
        "@container h-90 w-full min-w-0 print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <ChartMarks
        dir="ltr"
        label={label}
        marks={
          showTooltip
            ? boxes.flatMap((node) => [
                {
                  id: nodeId(node.id),
                  heading: node.label,
                  rows: [
                    {
                      label: names.total,
                      value: format(node.value),
                      color: node.color,
                    },
                    { label: names.share, value: percent(node.value, total) },
                  ],
                },
                ...ribbons
                  .filter((ribbon) => ribbon.source === node)
                  .sort((a, b) => a.from - b.from)
                  .map((ribbon) => ({
                    id: ribbon.id,
                    heading: (
                      <>
                        {node.label}{" "}
                        <span className="inline-block rtl:-scale-x-100">→</span>{" "}
                        {ribbon.target.label}
                      </>
                    ),
                    rows: [
                      {
                        label: names.value,
                        value: format(ribbon.value),
                        color: node.color,
                      },
                      {
                        label: names.shareOfSource,
                        value: percent(ribbon.value, node.value),
                      },
                    ],
                  })),
              ])
            : []
        }
        className={cn("size-full", padded && "px-19 @[480px]:px-24")}
      >
        {/* Lùi 12 bên phải: mỗi cột tính theo mép trái của nút. */}
        <div className="relative me-3 h-full">
          <svg
            viewBox={`0 0 100 ${HEIGHT}`}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible forced-color-adjust-none"
          >
            {ribbons.map((ribbon) => {
              const x0 = left(ribbon.source.column)
              const x1 = left(ribbon.target.column)
              const middle = (x0 + x1) / 2
              const height = Math.max(ribbon.value * scale, 1)
              const [a, b] = [ribbon.from, ribbon.to]
              return (
                <path
                  key={ribbon.id}
                  data-mark={ribbon.id}
                  data-with={`${nodeId(ribbon.source.id)} ${nodeId(ribbon.target.id)}`}
                  d={[
                    `M${round(x0)},${round(a)}`,
                    `C${round(middle)},${round(a)} ${round(middle)},${round(b)} ${round(x1)},${round(b)}`,
                    `V${round(b + height)}`,
                    `C${round(middle)},${round(b + height)} ${round(middle)},${round(a + height)} ${round(x0)},${round(a + height)}Z`,
                  ].join("")}
                  fill={ribbon.source.color}
                  className="opacity-28 transition-opacity duration-100 in-data-marking:opacity-12 motion-reduce:transition-none data-active:opacity-50!"
                />
              )
            })}
          </svg>
          {boxes.map((node) => {
            const first = node.column === 0
            return (
              <div
                key={node.id}
                data-mark={nodeId(node.id)}
                className="absolute w-3 rounded-xxs forced-color-adjust-none before:absolute before:-inset-x-1 before:inset-y-0"
                style={{
                  left: `${left(node.column)}%`,
                  top: `${(node.y / HEIGHT) * 100}%`,
                  height: `max(1px, ${(node.height / HEIGHT) * 100}%)`,
                  background: node.color,
                }}
              >
                {padded && (
                  <span
                    className={cn(
                      "pointer-events-none absolute top-1/2 flex w-max max-w-17 -translate-y-1/2 flex-col text-xs leading-3.5 forced-color-adjust-auto @[480px]:max-w-22",
                      first
                        ? "right-full pr-md text-right"
                        : "left-full text-left",
                      !first && (node.column === last ? "pl-md" : "pl-sm")
                    )}
                  >
                    {showLabels && (
                      <span dir="auto" className="font-medium text-secondary">
                        {node.label}
                      </span>
                    )}
                    {showValues && (
                      <span dir="auto" className="text-tertiary tabular-nums">
                        {format(node.value)}
                      </span>
                    )}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </ChartMarks>
      <ChartDataTable
        caption={label}
        columns={[names.from, names.to, names.value, names.shareOfSource]}
        rows={ribbons.map((ribbon) => [
          ribbon.source.label,
          ribbon.target.label,
          format(ribbon.value),
          percent(ribbon.value, ribbon.source.value),
        ])}
      />
    </figure>
  )
}

export { SankeyChart }
export type { SankeyChartProps, SankeyLink, SankeyNode }
