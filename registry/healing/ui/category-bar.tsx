import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  chartColor,
  type ChartConfig,
  ChartDataTable,
  ChartLegendList,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Category bar theo Figma 17055:85 (docs/mapping/chart.md). Tremor có CategoryBar cùng
// vai trò; ở đây data và config giống Donut chart để mỗi đoạn có tên.

type CategoryBarProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, ví dụ "Storage: photos 40%, videos 25%". */
    label: string
    /** Các đoạn từ trái sang; key khớp với config. */
    data: readonly { key: string; value: number }[]
    config: ChartConfig
    /** Vạch chỉ một giá trị trên thanh (Figma showMarker), cùng thang với tổng các đoạn. */
    marker?: { value: number; label?: string }
    /** Số cộng dồn ở ranh giới đoạn. Số quá sát số khác thì ẩn. */
    showLabels?: boolean
    /** Tên các đoạn dưới thanh. Bật khi các đoạn là danh mục, không phải thang điểm. */
    showLegend?: boolean
    showTooltip?: boolean
    valueFormatter?: (value: number) => string
  }

/**
 * Số ở ranh giới đoạn, bỏ số đè lên số trước hoặc số cuối.
 * Bề rộng chữ ước theo số ký tự (8.4 px mỗi ký tự) trên thanh rộng 320, cỡ nhỏ nhất trong Figma.
 */
function boundaryLabels(
  ends: readonly number[],
  total: number,
  format: (value: number) => string
) {
  const width = (value: number) => (format(value).length * 8.4) / 3.2
  const shown: { value: number; at: number }[] = []
  let edge = width(0) + 2
  for (const value of ends.slice(0, -1)) {
    const at = total ? (value / total) * 100 : 0
    const half = width(value) / 2
    if (at - half < edge || at + half + 2 > 100 - width(total)) continue
    shown.push({ value, at })
    edge = at + half + 2
  }
  return shown
}

/** Một thanh chia đoạn theo tỉ lệ: phân bổ ngân sách, vùng điểm số. */
function CategoryBar({
  label,
  data,
  config,
  marker,
  showLabels = true,
  showLegend = false,
  showTooltip = true,
  valueFormatter,
  locale,
  labels,
  className,
  ...props
}: CategoryBarProps) {
  const text = chartText({ locale, labels })
  const names = text.labels
  const format = valueFormatter ?? text.number
  const total = data.reduce((sum, item) => sum + Math.max(item.value, 0), 0)
  const at = (value: number) => (total ? (value / total) * 100 : 0)
  const ends = data.map((_, i) =>
    data.slice(0, i + 1).reduce((sum, item) => sum + Math.max(item.value, 0), 0)
  )
  const name = (key: string) => config[key]?.label ?? key
  const inside = marker
    ? Math.max(
        0,
        ends.findIndex((end) => marker.value <= end)
      )
    : 0
  return (
    <figure
      data-slot="category-bar"
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 flex-col gap-md print:break-inside-avoid",
        className
      )}
      {...props}
    >
      {showLabels && (
        <div aria-hidden className="relative flex justify-between text-sm">
          <span className="font-medium text-secondary">{format(0)}</span>
          {boundaryLabels(ends, total, format).map((tick) => (
            <span
              key={tick.value}
              className="absolute -translate-x-1/2 font-medium text-secondary rtl:translate-x-1/2"
              style={{ insetInlineStart: `${tick.at}%` }}
            >
              {format(tick.value)}
            </span>
          ))}
          <span className="font-medium text-secondary">{format(total)}</span>
        </div>
      )}
      <ChartMarks
        label={label}
        tooltip="inverse"
        marks={
          showTooltip
            ? [
                ...data.map((item) => ({
                  id: item.key,
                  heading: (
                    <>
                      {name(item.key)} · {format(item.value)}
                    </>
                  ),
                })),
                ...(marker
                  ? [
                      {
                        id: "marker",
                        heading: `${marker.label ?? names.current} · ${format(marker.value)}`,
                      },
                    ]
                  : []),
              ]
            : []
        }
      >
        {/* Tổng bằng 0 thì còn rãnh; đoạn 0 không vẽ để hai đầu thanh vẫn tròn. */}
        <div
          className={cn(
            "flex h-2 gap-xxs",
            total === 0 && "rounded-full bg-tertiary forced-track"
          )}
        >
          {data
            .filter((item) => item.value > 0)
            .map((item) => (
              <span
                key={item.key}
                data-mark={item.key}
                className="relative h-full min-w-0 forced-color-adjust-none before:absolute before:-inset-x-px before:-inset-y-md first:rounded-s-full last:rounded-e-full"
                style={{
                  flex: `${item.value} 1 0`,
                  background: chartColor(config, item.key),
                }}
              />
            ))}
        </div>
        {marker && (
          <span
            data-mark="marker"
            className="absolute top-1/2 h-5 w-2 -translate-1/2 rounded-full border-2 border-(--color-bg-primary) forced-color-adjust-none rtl:translate-x-1/2"
            style={{
              insetInlineStart: `${Math.min(100, Math.max(0, at(marker.value)))}%`,
              background: chartColor(config, data[inside]?.key ?? ""),
            }}
          />
        )}
      </ChartMarks>
      {showLegend && (
        <ChartLegendList
          items={data.map((item) => ({
            key: item.key,
            label: name(item.key),
            color: chartColor(config, item.key),
            swatch: "dot",
            value: format(item.value),
          }))}
          className="-mx-md"
        />
      )}
      <ChartDataTable
        caption={label}
        columns={[names.category, names.value, names.share]}
        rows={[
          ...data.map((item) => [
            name(item.key),
            format(item.value),
            text.percent(at(item.value) / 100),
          ]),
          ...(marker
            ? [
                [
                  marker.label ?? names.current,
                  format(marker.value),
                  text.percent(at(marker.value) / 100),
                ],
              ]
            : []),
        ]}
      />
    </figure>
  )
}

export { CategoryBar }
export type { CategoryBarProps }
