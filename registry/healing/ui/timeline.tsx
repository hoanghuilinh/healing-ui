"use client"

import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Timeline theo Figma Timeline 17018:2422, Timeline item 17018:2257 và .Timeline marker 19076:1849
// (docs/mapping/timeline.md). ol có thứ tự, mỗi mốc là li;
// điểm đánh dấu, đường nối trang trí (aria-hidden); trạng thái có chữ (aria-current, chữ ẩn). Activity feed là
// Blocks dựng từ Timeline. Context size, orientation cần client.

type Size = "sm" | "md"
type Orientation = "vertical" | "horizontal"
type Status = "default" | "complete" | "current" | "incomplete"
type MarkerColor = "gray" | "brand" | "success" | "warning" | "error"

const TimelineCtx = React.createContext<{ size: Size; orientation: Orientation }>({ size: "sm", orientation: "vertical" })

type TimelineProps = React.ComponentProps<"ol"> & {
  /** vertical (mặc định) · horizontal. */
  orientation?: Orientation
  /** sm (mặc định) · md: điểm đánh dấu 24, 32; chữ Text sm, Text md. */
  size?: Size
}

/** Dòng thời gian (ol): các TimelineItem theo thứ tự. Mốc cuối tự tắt đường nối. */
function Timeline({ orientation = "vertical", size = "sm", className, ...props }: TimelineProps) {
  const ctx = React.useMemo(() => ({ size, orientation }), [size, orientation])
  return (
    <TimelineCtx.Provider value={ctx}>
      <ol
        data-slot="timeline"
        data-orientation={orientation}
        // Ngang: hàng mốc cuộn trong khung của nó, cuộn được bằng phím (axe scrollable-region-focusable).
        tabIndex={orientation === "horizontal" ? 0 : undefined}
        className={cn(
          "flex",
          orientation === "vertical"
            ? "flex-col"
            : // relative: chữ ẩn của từng mốc (sr-only, absolute) nằm trong vùng cuộn, không kéo dài trang.
              "relative flex-row overflow-x-auto overscroll-x-contain rounded-xs outline-none focus-visible:shadow-focus-ring print:flex-wrap print:gap-y-2xl print:overflow-visible",
          className
        )}
        {...props}
      />
    </TimelineCtx.Provider>
  )
}

// Màu chấm, vòng (fg-*) và nền icon (bg-*) theo color (Figma .Timeline marker).
const FG: Record<MarkerColor, string> = {
  gray: "bg-fg-quaternary",
  brand: "bg-fg-brand-primary",
  success: "bg-fg-success-primary",
  warning: "bg-fg-warning-primary",
  error: "bg-fg-error-primary",
}
const RING: Record<MarkerColor, string> = {
  gray: "border-fg-quaternary",
  brand: "border-fg-brand-primary",
  success: "border-fg-success-primary",
  warning: "border-fg-warning-primary",
  error: "border-fg-error-primary",
}
const ICON_BG: Record<MarkerColor, string> = {
  gray: "bg-tertiary text-fg-quaternary",
  brand: "bg-brand-primary text-fg-brand-primary",
  success: "bg-success-primary text-fg-success-primary",
  warning: "bg-warning-primary text-fg-warning-primary",
  error: "bg-error-primary text-fg-error-primary",
}

// Khung 24, 32; chấm 8, 10; vòng current 14, 16 (chấm giữa 6, 8); vòng rỗng 10, 12; icon 14, 16.
const MARK = {
  sm: { box: "size-6", dot: "size-2", ring: "size-3.5", inner: "size-1.5", empty: "size-2.5", icon: "[&_svg]:size-3.5" },
  md: { box: "size-8", dot: "size-2.5", ring: "size-4", inner: "size-2", empty: "size-3", icon: "[&_svg]:size-4" },
} as const

type TimelineMarkerProps = Omit<React.ComponentProps<"span">, "color"> & {
  /** dot · current (vòng có chấm) · incomplete (vòng rỗng) · icon (children là icon) · avatar (children là Avatar). */
  type?: "dot" | "current" | "incomplete" | "icon" | "avatar"
  /** gray · brand · success · warning · error. avatar không theo color. */
  color?: MarkerColor
}

/** Điểm đánh dấu của một mốc (trang trí, aria-hidden). Truyền vào TimelineItem marker để thay mặc định theo status. */
function TimelineMarker({ type = "dot", color = "gray", className, children, ...props }: TimelineMarkerProps) {
  const { size } = React.useContext(TimelineCtx)
  const m = MARK[size]
  return (
    <span
      data-slot="timeline-marker"
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        m.box,
        type === "icon" && cn("rounded-full forced-edge", ICON_BG[color], m.icon),
        type === "avatar" && "overflow-hidden rounded-full",
        className
      )}
      {...props}
    >
      {type === "dot" && <span className={cn("rounded-full", m.dot, FG[color])} />}
      {type === "current" && (
        <span className={cn("inline-flex items-center justify-center rounded-full border-2 bg-primary", m.ring, RING[color])}>
          <span className={cn("rounded-full", m.inner, FG[color])} />
        </span>
      )}
      {type === "incomplete" && <span className={cn("rounded-full border-2 bg-primary", m.empty, RING[color])} />}
      {(type === "icon" || type === "avatar") && children}
    </span>
  )
}

const STATUS_MARKER: Record<Status, React.ReactNode> = {
  default: <TimelineMarker color="brand" />,
  complete: <TimelineMarker color="brand" />,
  current: <TimelineMarker type="current" color="brand" />,
  incomplete: <TimelineMarker type="incomplete" />,
}
// Chữ ẩn cho trạng thái (màu không mang nghĩa một mình).
const LABELS = { complete: "completed", current: "current", incomplete: "upcoming" }

const TEXT = {
  sm: { title: "text-sm", time: "text-xs", desc: "text-sm", pad: "pt-xxs" },
  md: { title: "text-md", time: "text-sm", desc: "text-md", pad: "pt-xs" },
} as const

type TimelineItemProps = Omit<React.ComponentProps<"li">, "title"> & {
  /** Tiêu đề mốc. */
  title: React.ReactNode
  /** Thời gian hiển thị; dateTime để máy đọc (thẻ time). */
  time?: React.ReactNode
  dateTime?: string
  /** Mô tả dưới tiêu đề. */
  description?: React.ReactNode
  /** default (chấm brand, nối xám) · complete (nối brand) · current (vòng có chấm, giờ brand, aria-current) · incomplete (vòng rỗng xám). */
  status?: Status
  /** Thay điểm đánh dấu mặc định theo status, ví dụ TimelineMarker type icon. */
  marker?: React.ReactNode
  /** Badge cạnh tiêu đề, thường "Current" ở mốc current (Figma showBadge). */
  badge?: React.ReactNode
  /** Cột giờ bên trái kiểu lịch trình (chỉ vertical, Figma showTimeColumn): giờ bắt đầu và thời lượng. */
  start?: React.ReactNode
  duration?: React.ReactNode
  /** Nội dung kèm dưới mô tả (Figma slot content): khung bình luận, tệp, Tag, ảnh. */
  children?: React.ReactNode
}

/** Một mốc của Timeline (li): điểm đánh dấu, đường nối, tiêu đề, thời gian, mô tả, nội dung kèm. */
function TimelineItem({
  title,
  time,
  dateTime,
  description,
  status = "default",
  marker,
  badge,
  start,
  duration,
  children,
  className,
  ...props
}: TimelineItemProps) {
  const { size, orientation } = React.useContext(TimelineCtx)
  const t = TEXT[size]
  const vertical = orientation === "vertical"
  const labels = useLabels("timeline", LABELS)
  const statusText = status === "default" ? undefined : labels[status]

  return (
    <li
      data-slot="timeline-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn("group/tl flex", vertical ? "flex-row gap-xl" : "w-55 shrink-0 flex-col gap-md", className)}
      {...props}
    >
      {vertical && (start !== undefined || duration !== undefined) && (
        <div className={cn("flex w-16 shrink-0 flex-col items-end text-end", t.pad)}>
          {start !== undefined && <span className={cn("font-medium text-secondary tabular-nums", t.title)}>{asWritten(start)}</span>}
          {duration !== undefined && <span className={cn("text-tertiary", t.time)}>{asWritten(duration)}</span>}
        </div>
      )}
      <div aria-hidden className={cn("flex items-center gap-xs", vertical ? "flex-col" : "flex-row")}>
        {marker ?? STATUS_MARKER[status]}
        <span
          data-slot="timeline-connector"
          className={cn(
            "flex-1 group-last/tl:hidden",
            vertical ? "w-0.5" : "h-0.5",
            status === "complete" ? "bg-fg-brand-primary" : "bg-(--color-border-secondary)"
          )}
        />
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-xxs",
          vertical ? cn(t.pad, "pb-3xl group-last/tl:pb-0") : "pe-3xl"
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-md gap-y-xxs">
          <span className={cn("min-w-0 font-semibold text-primary", t.title)}>{asWritten(title)}</span>
          {statusText && !badge && <span className="sr-only">({statusText})</span>}
          {badge}
          {time !== undefined && (
            <time
              dateTime={dateTime}
              className={cn("ms-auto shrink-0", t.time, status === "current" ? "text-brand-secondary" : "text-tertiary")}
            >
              {time}
            </time>
          )}
        </div>
        {description && <p className={cn("text-tertiary", t.desc)}>{asWritten(description)}</p>}
        {children && <div className="pt-md">{children}</div>}
      </div>
    </li>
  )
}

export { Timeline, TimelineItem, TimelineMarker }
export type { TimelineItemProps, TimelineMarkerProps, TimelineProps }
