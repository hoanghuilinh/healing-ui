"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, Sector } from "recharts"

import {
  type ChartTextProps,
  useChartText,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/registry/healing/ui/chart"
import {
  CHART_LEGEND_BESIDE,
  ChartCenter,
  chartColor,
  type ChartConfig,
  ChartDataTable,
  ChartLegendList,
} from "@/registry/healing/ui/chart-base"

// Donut chart theo Figma 1084:114 (docs/mapping/chart.md).
// Đường kính 120, 160, 200, 240, 280; lỗ 75%; khe trắng 2 giữa các lát.

type DonutSize = "2xs" | "xs" | "sm" | "md" | "lg"

const SIZE: Record<
  DonutSize,
  { box: string; label: string; value: string; px: number }
> = {
  "2xs": { box: "size-30", label: "text-xs", value: "text-md", px: 120 },
  xs: { box: "size-40", label: "text-xs", value: "text-xl", px: 160 },
  sm: { box: "size-50", label: "text-xs", value: "text-display-xs", px: 200 },
  md: { box: "size-60", label: "text-sm", value: "text-display-sm", px: 240 },
  lg: { box: "size-70", label: "text-sm", value: "text-display-md", px: 280 },
}

type DonutChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên biểu đồ, đọc bởi trình đọc màn hình. */
    label: string
    /** Mỗi dòng một phần; key khớp với config. Phần nhỏ gộp vào Other (màu chart-neutral), tối đa 7 phần. */
    data: readonly { key: string; value: number }[]
    config: ChartConfig
    /** donut (mặc định) · pie: đặc, không có nhãn giữa. */
    variant?: "donut" | "pie"
    /** Đường kính 120, 160, 200, 240, 280. Mặc định sm. */
    size?: DonutSize
    /** Chữ và số ở giữa vòng, thường là tổng (chỉ donut). */
    centerLabel?: React.ReactNode
    centerValue?: React.ReactNode
    showLegend?: boolean
    legendPosition?: "right" | "bottom"
    /** Thêm tỉ lệ sau nhãn chú thích. */
    showLegendValue?: boolean
    /** Nhãn % trên lát từ 8% trở lên; dùng từ size sm. */
    showDataLabels?: boolean
    showTooltip?: boolean
    /** Khoá lát làm nổi, lát khác mờ 30%. */
    highlight?: string
    valueFormatter?: (value: number) => string
  }

const RAD = Math.PI / 180

/** Biểu đồ vòng, tròn: tỉ trọng các phần trong một tổng. */
function DonutChart({
  label,
  data,
  config,
  variant = "donut",
  size = "sm",
  centerLabel,
  centerValue,
  showLegend = true,
  legendPosition = "right",
  showLegendValue = false,
  showDataLabels = false,
  showTooltip = true,
  highlight,
  valueFormatter,
  locale,
  labels,
  className,
  ...props
}: DonutChartProps) {
  const text = useChartText({ locale, labels })
  const names = text.labels
  const format = valueFormatter ?? text.number
  const total = data.reduce((sum, item) => sum + item.value, 0)
  // Một phần chiếm trọn thì không có khe: khe sẽ thành vết cắt ở 12 giờ.
  const gap = data.filter((item) => item.value > 0).length > 1 ? 2 : 0
  const share = (value: number) => text.percent(total ? value / total : 0)
  const s = SIZE[size]
  const donut = variant === "donut"
  const radius = s.px / 2
  const name = (key: string) => config[key]?.label ?? key
  return (
    <figure
      data-slot="donut-chart"
      data-variant={variant}
      data-size={size}
      aria-label={label}
      className={cn(
        "flex w-fit max-w-full print:break-inside-avoid",
        legendPosition === "right"
          ? // Khung hẹp (điện thoại 320): chú thích xuống dưới vòng.
            "flex-wrap items-center justify-center gap-2xl"
          : "flex-col items-center gap-2xl",
        className
      )}
      {...props}
    >
      <div className={cn("relative shrink-0", s.box)}>
        {/* Tổng bằng 0: còn vòng trống, chữ ở giữa không đứng trơ một mình. */}
        {total <= 0 && (
          <svg
            aria-hidden
            data-slot="donut-chart-empty"
            viewBox={`0 0 ${s.px} ${s.px}`}
            className="absolute inset-0 size-full forced-color-adjust-none"
          >
            <circle
              cx={radius}
              cy={radius}
              r={donut ? radius * 0.875 : radius}
              fill={donut ? "none" : "var(--color-utility-neutral-100)"}
              stroke={donut ? "var(--color-utility-neutral-100)" : undefined}
              strokeWidth={radius / 4}
            />
          </svg>
        )}
        {/* Hình là trang trí với trình đọc màn hình: số liệu nằm ở bảng dữ liệu bên dưới. */}
        <div aria-hidden className="size-full">
          <ChartContainer
            config={config}
            style={{ "--chart-height": `${s.px}px` } as React.CSSProperties}
            initialDimension={{ width: s.px, height: s.px }}
          >
            <RechartsPieChart
              accessibilityLayer={false}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            >
              {showTooltip && (
                <ChartTooltip
                  isAnimationActive={false}
                  allowEscapeViewBox={{ x: true, y: true }}
                  wrapperStyle={{ zIndex: 10 }}
                  content={
                    <ChartTooltipContent
                      hideLabel
                      nameKey="key"
                      indicator="dot"
                      className="min-w-40"
                      valueFormatter={(value) =>
                        `${format(value)} (${share(value)})`
                      }
                    />
                  }
                />
              )}
              <Pie
                data={data}
                dataKey="value"
                nameKey="key"
                innerRadius={donut ? "75%" : 0}
                outerRadius="100%"
                startAngle={90}
                endAngle={-270}
                stroke="var(--color-bg-primary)"
                strokeWidth={gap}
                rootTabIndex={-1}
                isAnimationActive={false}
                shape={(sector) => {
                  const key = data[sector.index ?? 0]?.key ?? ""
                  return (
                    // Không rải cả sector: Recharts gộp dòng dữ liệu vào đó, có khoá "key" trùng key của React.
                    <Sector
                      className="recharts-sector"
                      cx={sector.cx}
                      cy={sector.cy}
                      innerRadius={sector.innerRadius}
                      outerRadius={sector.outerRadius}
                      startAngle={sector.startAngle}
                      endAngle={sector.endAngle}
                      stroke={sector.stroke}
                      strokeWidth={sector.strokeWidth}
                      fill={chartColor(config, key)}
                      opacity={highlight && highlight !== key ? 0.3 : 1}
                    />
                  )
                }}
              />
            </RechartsPieChart>
          </ChartContainer>
        </div>
        {donut && (
          <ChartCenter
            label={centerLabel}
            value={centerValue}
            // Lòng vòng rộng 75%, chữ lấy 86% của phần đó để không chạm vòng ở hàng trên và dưới tâm.
            width={Math.round(s.px * 0.75 * 0.86)}
            labelClassName={s.label}
            valueClassName={s.value}
          />
        )}
        {showDataLabels &&
          data.map((item, i) => {
            const part = total ? item.value / total : 0
            if (part < 0.08) return null
            const before =
              data.slice(0, i).reduce((sum, d) => sum + d.value, 0) / total
            const angle = (before + part / 2) * 360 * RAD
            const r = radius * (donut ? 0.875 : 0.62)
            return (
              <span
                key={item.key}
                aria-hidden
                className="pointer-events-none absolute -translate-1/2 rounded-full bg-primary px-sm py-xxs text-xs font-medium text-primary shadow-xs"
                style={{
                  // Làm tròn để máy chủ và trình duyệt ra cùng một số.
                  left: Math.round((radius + r * Math.sin(angle)) * 100) / 100,
                  top: Math.round((radius - r * Math.cos(angle)) * 100) / 100,
                }}
              >
                {share(item.value)}
              </span>
            )
          })}
      </div>
      {showLegend && (
        <ChartLegendList
          orientation={legendPosition === "right" ? "vertical" : "horizontal"}
          className={
            legendPosition === "bottom" ? "justify-center" : CHART_LEGEND_BESIDE
          }
          style={
            legendPosition === "bottom"
              ? { maxWidth: Math.max(200, s.px + 40) }
              : undefined
          }
          items={data.map((item) => ({
            key: item.key,
            label: name(item.key),
            color: chartColor(config, item.key),
            swatch: "dot",
            value: showLegendValue ? share(item.value) : undefined,
          }))}
        />
      )}
      <ChartDataTable
        caption={label}
        columns={[names.category, names.value, names.share]}
        rows={data.map((item) => [
          name(item.key),
          format(item.value),
          share(item.value),
        ])}
      />
    </figure>
  )
}

export { DonutChart }
export type { DonutChartProps, DonutSize }
