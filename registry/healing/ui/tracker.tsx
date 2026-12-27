import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { cn } from "@/registry/healing/lib/utils"
import { ChartDataTable } from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Tracker theo Figma 17056:893 (docs/mapping/chart.md). Tremor có Tracker cùng vai trò;
// ở đây mỗi ô có status theo nghĩa thay cho tên màu.

type TrackerStatus = "success" | "warning" | "error" | "neutral"

type TrackerBlock = {
  /** Mốc của ô, ví dụ "Aug 21". */
  label: string
  /** neutral (mặc định): không có dữ liệu. */
  status?: TrackerStatus
  /** Chữ trạng thái riêng của ô, thay cho statusLabels. */
  text?: string
}

type TrackerProps = Omit<React.ComponentProps<"div">, "children"> &
  Pick<ChartTextProps, "labels"> & {
    /** Tên và tóm tắt bằng chữ, ví dụ "API uptime, last 90 days: 99.2%". */
    label: string
    /** Từ cũ đến mới. Khung hẹp chỉ hiện các mốc mới nhất: dưới 360 px 30 ô, dưới 540 px 60 ô. */
    data: readonly TrackerBlock[]
    /** Chữ của từng trạng thái trong tooltip và bảng. */
    statusLabels?: Partial<Record<TrackerStatus, string>>
    showTooltip?: boolean
    /** Ô đang trỏ mờ 50%. Mặc định bật. */
    hoverEffect?: boolean
  }

const COLOR: Record<TrackerStatus, string> = {
  // Tương phản cao: token fg-* thành màu chữ nên ba trạng thái sẽ giống nhau; ô giữ màu gốc, "không có dữ liệu" là ô rỗng.
  success: "bg-fg-success-primary forced-colors:bg-utility-green-600",
  warning: "bg-fg-warning-primary forced-colors:bg-utility-yellow-500",
  error: "bg-fg-error-primary forced-colors:bg-utility-red-600",
  neutral: "bg-quaternary forced-edge",
}

/** Khoá chữ mặc định trong bộ chữ chung. */
const TEXT = {
  success: "operational",
  warning: "degraded",
  error: "outage",
  neutral: "noData",
} as const satisfies Record<TrackerStatus, string>

/** Dải ô trạng thái theo thời gian: uptime, lịch sử deploy, chấm công. */
function Tracker({
  label,
  data,
  statusLabels,
  labels,
  showTooltip = true,
  hoverEffect = true,
  className,
  ...props
}: TrackerProps) {
  const names = chartText({ labels }).labels
  const statusOf = ({ text, status = "neutral" }: TrackerBlock) =>
    text ?? statusLabels?.[status] ?? names[TEXT[status]]
  return (
    <div
      data-slot="tracker"
      className={cn("@container w-full min-w-0", className)}
      {...props}
    >
      <ChartMarks
        label={label}
        tooltip="inverse"
        marks={
          showTooltip
            ? data.map((block, i) => ({
                id: String(i),
                heading: `${block.label} · ${statusOf(block)}`,
              }))
            : []
        }
        className="flex h-8 w-full gap-xxs"
      >
        {data.map((block, i) => {
          const fromEnd = data.length - i
          return (
            <span
              key={i}
              data-mark={i}
              className={cn(
                "relative h-full min-w-0 flex-1 rounded-xxs forced-color-adjust-none first:rounded-s-xs last:rounded-e-xs",
                // Phủ khe 2 px để tooltip không chớp khi rê qua.
                "before:absolute before:-inset-x-px before:inset-y-0",
                fromEnd > 60
                  ? "hidden @[540px]:block"
                  : fromEnd > 30 && "hidden @[360px]:block",
                hoverEffect && "data-active:opacity-50",
                COLOR[block.status ?? "neutral"]
              )}
            />
          )
        })}
      </ChartMarks>
      <ChartDataTable
        caption={label}
        columns={[names.time, names.status]}
        rows={data.map((block) => [block.label, statusOf(block)])}
      />
    </div>
  )
}

export { Tracker }
export type { TrackerBlock, TrackerProps, TrackerStatus }
