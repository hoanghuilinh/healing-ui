import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Delta bar theo Figma 17066:125 (docs/mapping/chart.md, Claude tự duyệt theo A13 ngày 23/12/2026). Tên prop theo Tremor DeltaBar.

type DeltaBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Chênh lệch có dấu: dương sang phải, âm sang trái. */
  value: number
  /** Giá trị ứng với hết nửa thanh. Mặc định 100 (phần trăm). */
  max?: number
  /** false khi giảm là tốt (chi phí, thời gian chờ): đổi màu hai phía. */
  isIncreasePositive?: boolean
  /** Tên đọc. Bỏ trống thì thanh là trang trí: con số có dấu phải nằm ngay bên cạnh. */
  label?: string
}

/** Thanh chênh lệch quanh mốc 0, luôn đặt cạnh con số có dấu. */
function DeltaBar({
  value,
  max = 100,
  isIncreasePositive = true,
  label,
  className,
  ...props
}: DeltaBarProps) {
  const up = value > 0
  const width = `${max > 0 ? Math.min(1, Math.abs(value) / max) * 50 : 0}%`
  return (
    <div
      data-slot="delta-bar"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "relative my-xs h-2 w-full min-w-0 rounded-full bg-tertiary forced-color-adjust-none",
        className
      )}
      {...props}
    >
      {value !== 0 && (
        <span
          className={cn(
            "absolute inset-y-0",
            up ? "start-1/2 rounded-e-full" : "end-1/2 rounded-s-full",
            up === isIncreasePositive
              ? "bg-(--color-chart-positive)"
              : "bg-(--color-chart-negative)"
          )}
          style={{ width }}
        />
      )}
      <span className="absolute -inset-y-xs start-1/2 w-0.5 -translate-x-1/2 bg-fg-primary rtl:translate-x-1/2" />
    </div>
  )
}

export { DeltaBar }
export type { DeltaBarProps }
