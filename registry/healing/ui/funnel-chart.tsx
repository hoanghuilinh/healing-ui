import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ChartDataTable } from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Funnel chart theo Figma 17065:3240 (docs/mapping/chart.md).
// Cột và hàng dựng bằng HTML: chữ xuống dòng được, chạy trong Server Component.

type FunnelStep = {
  label: string
  value: number
  /** Đổi màu bước có vấn đề, ví dụ var(--color-chart-negative). */
  color?: string
}

type FunnelChartProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình. */
    label: string
    /** Các bước theo đúng thứ tự hành trình, cùng một đơn vị. */
    data: readonly FunnelStep[]
    /** vertical (mặc định): cột trên nền 100%, khung hẹp hơn 480 tự chuyển thành horizontal · horizontal: thanh căn giữa thu hẹp dần. */
    layout?: "vertical" | "horizontal"
    /** Tỉ lệ so với bước ngay trước. */
    showConversion?: boolean
    showTooltip?: boolean
    valueFormatter?: (value: number) => string
  }

/** Phễu chuyển đổi: số lượng qua từng bước và tỉ lệ giữ lại giữa các bước. */
function FunnelChart({
  label,
  data,
  layout = "vertical",
  showConversion = true,
  showTooltip = true,
  valueFormatter,
  locale,
  labels,
  className,
  ...props
}: FunnelChartProps) {
  const text = chartText({ locale, labels })
  const names = text.labels
  const format = valueFormatter ?? text.number
  const percent = (part: number, whole: number) =>
    text.percent(whole > 0 ? part / whole : 0)
  const vertical = layout === "vertical"
  const first = data[0]?.value ?? 0
  const top = Math.max(first, ...data.map((step) => step.value))
  const steps = data.map((step, i) => ({
    ...step,
    share: top > 0 ? Math.max(step.value, 0) / top : 0,
    kept: percent(step.value, data[i - 1]?.value ?? step.value),
    overall: percent(step.value, first),
  }))
  return (
    <figure
      data-slot="funnel-chart"
      data-layout={layout}
      aria-label={label}
      className={cn(
        "@container w-full min-w-0 print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <ChartMarks
        label={label}
        marks={
          showTooltip
            ? steps.map((step, i) => ({
                id: String(i),
                heading: step.label,
                rows: [
                  { label: names.count, value: format(step.value) },
                  ...(i > 0
                    ? [
                        { label: names.fromPrevious, value: step.kept },
                        { label: names.fromFirst, value: step.overall },
                      ]
                    : []),
                ],
              }))
            : []
        }
        className={cn(
          "flex w-full flex-col gap-sm",
          vertical && "@[480px]:flex-row @[480px]:gap-md"
        )}
      >
        {steps.map((step, i) => (
          <div
            key={i}
            data-mark={i}
            className={cn(
              // Hàng: tên, thanh, số. Dạng cột đổi thứ tự bằng order, không vẽ hai lần.
              "relative grid min-w-0 flex-1 grid-cols-[minmax(72px,96px)_minmax(0,1fr)_auto] items-center gap-x-xl rounded-xs before:absolute before:inset-x-0 before:-inset-y-[3px]",
              vertical &&
                "@[480px]:flex @[480px]:flex-col @[480px]:items-stretch @[480px]:gap-xxs @[480px]:before:-inset-x-xs @[480px]:before:inset-y-0"
            )}
          >
            <span className="min-w-0 text-sm leading-5 font-medium text-secondary">
              {asWritten(step.label)}
            </span>
            <div
              className={cn(
                "flex h-8 justify-center forced-color-adjust-none",
                vertical &&
                  "@[480px]:order-last @[480px]:mt-sm @[480px]:h-50 @[480px]:items-end @[480px]:rounded-xs @[480px]:bg-tertiary"
              )}
            >
              <span
                className={cn(
                  "h-full w-(--share) rounded-xs",
                  step.value > 0 && "min-w-0.5",
                  vertical && "@[480px]:h-(--share) @[480px]:w-full",
                  vertical && step.value > 0 && "@[480px]:min-h-0.5"
                )}
                style={
                  {
                    "--share": `${step.share * 100}%`,
                    background: step.color ?? "var(--color-chart-1)",
                  } as React.CSSProperties
                }
              />
            </div>
            <div
              className={cn(
                "flex min-w-13 flex-col items-end justify-center tabular-nums",
                showConversion ? "h-9" : "h-8",
                vertical &&
                  "@[480px]:h-auto @[480px]:items-start @[480px]:gap-xxs"
              )}
            >
              <span
                className={cn(
                  "text-sm leading-4.5 font-medium text-primary",
                  vertical &&
                    "@[480px]:text-lg @[480px]:leading-7 @[480px]:font-semibold"
                )}
              >
                {format(step.value)}
              </span>
              {showConversion && (
                <span className="text-xs leading-4 text-tertiary">
                  {i === 0 ? names.total : step.kept}
                  {i > 0 && vertical && (
                    <span className="hidden @[480px]:inline">
                      {" "}
                      {names.converted}
                    </span>
                  )}
                </span>
              )}
            </div>
          </div>
        ))}
      </ChartMarks>
      <ChartDataTable
        caption={label}
        columns={[names.step, names.count, names.fromPrevious, names.fromFirst]}
        rows={steps.map((step, i) => [
          step.label,
          format(step.value),
          i === 0 ? names.total : step.kept,
          step.overall,
        ])}
      />
    </figure>
  )
}

export { FunnelChart }
export type { FunnelChartProps, FunnelStep }
