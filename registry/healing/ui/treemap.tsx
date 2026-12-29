import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import { ChartDataTable, chartHue } from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Treemap theo Figma 17072:2906 (docs/mapping/chart.md).
// Chia ô bằng thuật toán squarified (Bruls, Huizing, van Wijk 2000), vị trí tính bằng phần trăm nên kéo giãn được mà
// chữ giữ nguyên cỡ. Không cần Recharts, chạy được trong Server Component.

type TreemapItem = {
  name: string
  value: number
  /** Màu riêng, ví dụ var(--color-chart-neutral) cho Other. */
  color?: string
}

type TreemapProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình. */
    label: string
    data: readonly TreemapItem[]
    /** categorical (mặc định): mỗi mục một màu · sequential: một màu, đậm dần theo độ lớn. */
    colorScale?: "categorical" | "sequential"
    valueFormatter?: (value: number) => string
    /** Tỉ lệ rộng trên cao dùng để chia ô cho gần vuông. Đổi khi khung khác nhiều so với 5:3. */
    aspect?: number
    showTooltip?: boolean
  }

type Box = { x: number; y: number; width: number; height: number }

/** Chia hình chữ nhật thành các ô có diện tích theo giá trị (đã xếp giảm dần), mỗi ô gần vuông nhất có thể. */
function squarify(values: readonly number[], frame: Box) {
  const total = values.reduce((sum, value) => sum + value, 0)
  const areas = values.map((v) => (v / total) * frame.width * frame.height)
  const boxes: Box[] = []
  let free = frame
  while (boxes.length < areas.length) {
    const side = Math.min(free.width, free.height)
    const rest = areas.slice(boxes.length)
    let row: number[] = []
    let worst = Infinity
    for (const area of rest) {
      const next = [...row, area]
      const sum = next.reduce((a, b) => a + b, 0)
      const ratio = Math.max(
        (side ** 2 * Math.max(...next)) / sum ** 2,
        sum ** 2 / (side ** 2 * Math.min(...next))
      )
      if (ratio > worst) break
      row = next
      worst = ratio
    }
    const depth = row.reduce((a, b) => a + b, 0) / side
    // Khung nằm ngang: xếp thành cột bên trái; khung đứng: xếp thành hàng bên trên.
    const wide = free.width >= free.height
    let at = 0
    for (const area of row) {
      const length = area / depth
      boxes.push(
        wide
          ? { x: free.x, y: free.y + at, width: depth, height: length }
          : { x: free.x + at, y: free.y, width: length, height: depth }
      )
      at += length
    }
    free = wide
      ? { ...free, x: free.x + depth, width: free.width - depth }
      : { ...free, y: free.y + depth, height: free.height - depth }
  }
  return boxes
}

/** Tối đa 3 bậc: chữ trên chart-seq-4 trở lên không đạt 4,5:1 ở nền tối. */
const level = (share: number) => (share >= 0.6 ? 3 : share >= 0.3 ? 2 : 1)

/** Tỉ trọng của nhiều mục: diện tích ô theo giá trị. Dùng thay Donut khi có hơn 7 mục. */
function Treemap({
  label,
  data,
  colorScale = "categorical",
  valueFormatter,
  locale,
  labels,
  aspect = 5 / 3,
  showTooltip = true,
  className,
  ...props
}: TreemapProps) {
  const text = chartText({ locale, labels })
  const names = text.labels
  const format = valueFormatter ?? text.number
  const total = data.reduce((sum, item) => sum + Math.max(item.value, 0), 0)
  // Màu theo thứ tự trong data, nên lọc hay đổi giá trị không làm mục đổi màu.
  const items = data
    .map((item, i) => ({ ...item, id: String(i), hue: chartHue(i) }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value)
  const max = items[0]?.value ?? 1
  const boxes = squarify(
    items.map((item) => item.value),
    { x: 0, y: 0, width: aspect, height: 1 }
  )
  const share = (value: number) => text.percent(total ? value / total : 0)
  const color = (item: (typeof items)[number]) =>
    colorScale === "sequential"
      ? `var(--color-chart-seq-${level(item.value / max)})`
      : (item.color ?? item.hue)
  return (
    <figure
      data-slot="treemap"
      data-color-scale={colorScale}
      aria-label={label}
      className={cn("h-90 w-full min-w-0 print:break-inside-avoid", className)}
      {...props}
    >
      <ChartMarks
        dir="ltr"
        label={label}
        marks={
          showTooltip
            ? items.map((item) => ({
                id: item.id,
                heading: item.name,
                rows: [
                  {
                    label: names.value,
                    value: format(item.value),
                    color: color(item),
                  },
                  { label: names.share, value: share(item.value) },
                ],
              }))
            : []
        }
        className="size-full"
      >
        {items.map((item, i) => {
          const box = boxes[i]
          if (!box) return null
          return (
            <div
              key={item.id}
              dir="auto"
              data-mark={item.id}
              // Khe 2 px: mỗi ô lùi vào 1.
              className="[container-type:size] absolute rounded-xs border border-transparent bg-clip-padding text-xs leading-3.5 text-primary forced-color-adjust-none"
              style={{
                left: `${(box.x / aspect) * 100}%`,
                top: `${box.y * 100}%`,
                width: `${(box.width / aspect) * 100}%`,
                height: `${box.height * 100}%`,
                backgroundColor:
                  colorScale === "sequential"
                    ? color(item)
                    : `color-mix(in srgb, ${color(item)} 24%, transparent)`,
              }}
            >
              {/* Ô nhỏ hơn 70 × 44 thì ẩn nhãn, đọc qua tooltip. */}
              <div className="hidden flex-col gap-xxs px-[7px] py-[5px] [@container(min-width:68px)_and_(min-height:42px)]:flex">
                <span className="truncate font-medium">{item.name}</span>
                <span className="truncate">{format(item.value)}</span>
              </div>
            </div>
          )
        })}
      </ChartMarks>
      <ChartDataTable
        caption={label}
        columns={[names.name, names.value, names.share]}
        rows={items.map((item) => [
          item.name,
          format(item.value),
          share(item.value),
        ])}
      />
    </figure>
  )
}

export { Treemap }
export type { TreemapItem, TreemapProps }
