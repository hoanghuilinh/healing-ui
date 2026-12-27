import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import BanIcon from "@healing-icons/react/outline/ban"
import CircleXmarkIcon from "@healing-icons/react/outline/circle-xmark"

import { asWritten, ONE_LINE } from "@/registry/healing/lib/inline-text"
import { LabelText } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Status badge (18532:4451), icon tiến độ .Status badge icon (18532:4360).
// Bảng ánh xạ: docs/mapping/status-badge.md. Màu theo Badge soft: nền utility 100, chữ 700, icon 500.
const LABELS = {
  "to-do": "To do",
  "in-progress": "In progress",
  "in-review": "In review",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled",
}

const STATUS = {
  "to-do": {
    tone: "bg-utility-neutral-100 text-utility-neutral-700",
    icon: "text-utility-neutral-500",
    progress: 0,
  },
  "in-progress": {
    tone: "bg-utility-blue-100 text-utility-blue-700",
    icon: "text-utility-blue-500",
    progress: 25,
  },
  "in-review": {
    tone: "bg-utility-yellow-100 text-utility-yellow-700",
    icon: "text-utility-yellow-500",
    progress: 50,
  },
  done: {
    tone: "bg-utility-green-100 text-utility-green-700",
    icon: "text-utility-green-500",
    progress: 100,
  },
  blocked: {
    tone: "bg-utility-red-100 text-utility-red-700",
    icon: "text-utility-red-500",
    progress: null,
  },
  // Chữ nhạt hơn một bậc (600): việc đã huỷ.
  cancelled: {
    tone: "bg-utility-neutral-100 text-utility-neutral-600",
    icon: "text-utility-neutral-500",
    progress: null,
  },
} as const

type Status = keyof typeof STATUS
const STATUS_BADGE_STATUSES = Object.keys(STATUS) as Status[]

const statusBadgeVariants = cva(
  "inline-flex max-w-full shrink-0 items-center rounded-full font-medium whitespace-nowrap forced-edge",
  {
    variants: {
      size: {
        sm: "h-5 gap-xs py-xxs ps-xs pe-md text-xs",
        md: "h-6 gap-xs py-xxs ps-xs pe-md text-sm",
        lg: "h-7 gap-sm py-xs ps-sm pe-lg text-sm",
      },
    },
    defaultVariants: { size: "sm" },
  }
)

// Quạt tiến độ ở giữa vòng, bắt đầu từ 12 giờ, chiều kim đồng hồ (như Progress trong Figma).
const SECTOR: Record<number, string> = {
  0: "",
  25: "bg-[conic-gradient(currentColor_25%,transparent_0)] forced-color-adjust-none forced-colors:text-[CanvasText]",
  50: "bg-[conic-gradient(currentColor_50%,transparent_0)] forced-color-adjust-none forced-colors:text-[CanvasText]",
  100: "bg-current",
}

/** Icon tiến độ: vòng 1,5 px và quạt ở giữa. xs 12 px (vòng 12, quạt 6), sm 16 px (vòng 14, quạt 8). */
function ProgressIcon({
  progress,
  small,
}: {
  progress: number
  small: boolean
}) {
  return (
    <span
      data-slot="status-badge-progress"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        small ? "size-3" : "size-4"
      )}
    >
      <span
        className={cn(
          "absolute rounded-full border-[1.5px] border-current",
          small ? "inset-0" : "inset-px"
        )}
      />
      {progress > 0 && (
        <span
          className={cn(
            "rounded-full",
            small ? "size-1.5" : "size-2",
            SECTOR[progress]
          )}
        />
      )}
    </span>
  )
}

type StatusBadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof statusBadgeVariants> & {
    /** Mặc định `to-do`. */
    status?: Status
    /** Chữ thay tên trạng thái. Bỏ trống: tên tiếng Anh như Figma, hoặc theo LabelsProvider. */
    children?: React.ReactNode
  }

/**
 * Nhãn trạng thái công việc có icon tiến độ (bảng việc, danh sách task).
 * Chữ là tên trạng thái; icon trang trí (aria-hidden), không dựa vào màu hay hình cung.
 */
function StatusBadge({
  className,
  size,
  status = "to-do",
  children,
  ...props
}: StatusBadgeProps) {
  const s = STATUS[status]
  const small = (size ?? "sm") === "sm"
  return (
    <span
      data-slot="status-badge"
      data-status={status}
      className={cn(statusBadgeVariants({ size }), s.tone, className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0",
          s.icon,
          small ? "[&_svg]:size-3" : "[&_svg]:size-4"
        )}
      >
        {s.progress !== null ? (
          <ProgressIcon progress={s.progress} small={small} />
        ) : status === "blocked" ? (
          <BanIcon />
        ) : (
          <CircleXmarkIcon />
        )}
      </span>
      <span className={ONE_LINE}>
        {asWritten(children) ?? (
          <LabelText component="status-badge" name={status}>
            {LABELS[status]}
          </LabelText>
        )}
      </span>
    </span>
  )
}

export { StatusBadge, statusBadgeVariants, STATUS_BADGE_STATUSES }
export type { StatusBadgeProps, Status as StatusBadgeStatus }
