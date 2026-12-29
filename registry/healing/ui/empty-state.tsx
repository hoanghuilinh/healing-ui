"use client"

import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Empty state theo Figma Empty state 1182:317 (icon, size, align, tone; showMedia, showActions) và .Empty state actions
// (docs/mapping/empty-state.md).
// Khung shadcn Empty: Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent; tên Empty state
// như Atlassian, Polaris, Carbon. Khác shadcn: size, align theo Figma; khoảng cách đo từ Figma; hàng nút xếp dọc trên mobile.

type EmptyStateSize = "xs" | "sm" | "md" | "lg"
type EmptyStateAlign = "center" | "left"

const EmptyStateContext = React.createContext<{ size: EmptyStateSize; align: EmptyStateAlign }>({ size: "sm", align: "center" })

// Khối ngoài: phần đầu cách hàng nút 12 (xs), 24 (sm) hoặc 32 (md, lg).
const ROOT: Record<EmptyStateSize, string> = { xs: "gap-xl", sm: "gap-4xl", md: "gap-5xl", lg: "gap-5xl" }

type EmptyStateProps = React.ComponentProps<"div"> & {
  /**
   * xs (trong menu, popover: tiêu đề Text sm, Featured icon sm; Figma Multi-select no-results) · sm (mặc định) · md · lg:
   * chữ tiêu đề 14, 16, 18, 20; khoảng cách lớn dần; nút dùng Button cùng size.
   */
  size?: EmptyStateSize
  /** center (mặc định) · left (trong thẻ, bảng, panel dashboard). */
  align?: EmptyStateAlign
}

/** Trạng thái trống: chưa có dữ liệu, không có kết quả, lỗi tải, không có quyền. Rộng theo khung chứa (Figma 512). */
function EmptyState({ size = "sm", align = "center", className, ...props }: EmptyStateProps) {
  const ctx = React.useMemo(() => ({ size, align }), [size, align])
  return (
    <EmptyStateContext.Provider value={ctx}>
      <div
        data-slot="empty-state"
        data-size={size}
        data-align={align}
        className={cn(
          "flex w-full min-w-0 flex-col print:break-inside-avoid",
          align === "center" ? "items-center text-center" : "items-start text-start",
          ROOT[size],
          className
        )}
        {...props}
      />
    </EmptyStateContext.Provider>
  )
}

/** Phần đầu: media, tiêu đề, mô tả. Chữ rộng tối đa 352 như Figma. */
function EmptyStateHeader({ className, ...props }: React.ComponentProps<"div">) {
  const { size, align } = React.useContext(EmptyStateContext)
  return (
    <div
      data-slot="empty-state-header"
      className={cn(
        "flex w-full max-w-88 flex-col",
        align === "center" ? "items-center" : "items-start",
        size === "xs" ? "gap-xxs" : size === "sm" ? "gap-xs" : "gap-md",
        className
      )}
      {...props}
    />
  )
}

/**
 * Hình đầu: Featured icon (Figma icon=featured-icon: lg ở sm, md; xl ở lg; gray modern, lỗi thì error soft), EmptyStatePattern, ảnh
 * minh hoạ, nhóm avatar.
 * Cách chữ 12 (xs), 16 (sm) hoặc 20 (md, lg). Trang trí: aria-hidden.
 */
function EmptyStateMedia({ className, ...props }: React.ComponentProps<"div">) {
  const { size } = React.useContext(EmptyStateContext)
  return (
    <div
      data-slot="empty-state-media"
      aria-hidden="true"
      className={cn("flex max-w-full shrink-0 items-center justify-center", size === "xs" ? "mb-lg" : "mb-xl", className)}
      {...props}
    />
  )
}

// Figma .Empty state pattern (18134:5174): khung vuông, vòng giữa, đĩa quanh icon. Vòng ngoài cách mép 4. xs không có trong
// Figma (menu, popover quá hẹp cho hoa văn): dùng số đo của sm.
const PATTERN: Record<EmptyStateSize, { box: string; frame: number; ring: number; disc: number }> = {
  xs: { box: "size-40", frame: 160, ring: 109, disc: 70 },
  sm: { box: "size-40", frame: 160, ring: 109, disc: 70 },
  md: { box: "size-44", frame: 176, ring: 120, disc: 77 },
  lg: { box: "size-52", frame: 208, ring: 141, disc: 92 },
}

/**
 * Nền hoa văn quanh icon (Figma icon=pattern): bốn đường kẻ, vòng nét đứt, hai vòng đồng tâm; vuông 160 (sm), 176 (md),
 * 208 (lg). Đặt trong EmptyStateMedia, bọc Featured icon; dùng cho cả trang hoặc panel lớn còn trống.
 */
function EmptyStatePattern({ className, children, ...props }: React.ComponentProps<"div">) {
  const { size } = React.useContext(EmptyStateContext)
  const { box, frame, ring, disc } = PATTERN[size]
  const center = frame / 2
  const outer = (frame - 9) / 2
  const near = frame / 4 + 0.5
  const far = (frame * 3) / 4 + 0.5
  return (
    <div data-slot="empty-state-pattern" className={cn("relative flex shrink-0 items-center justify-center", box, className)} {...props}>
      <svg viewBox={`0 0 ${frame} ${frame}`} className="absolute inset-0 size-full fill-none stroke-(--color-border-secondary)">
        <path opacity={0.6} d={`M${near} 0V${frame}M${far} 0V${frame}M0 ${near}H${frame}M0 ${far}H${frame}`} />
        {/* pathLength là bội của 8 nên nét đứt 4 · 4 khép kín, không có chỗ nối lệch. */}
        <circle cx={center} cy={center} r={outer} pathLength={Math.round((Math.PI * outer) / 4) * 8} strokeDasharray="4 4" />
        <circle cx={center} cy={center} r={(ring - 1) / 2} />
        <circle cx={center} cy={center} r={(disc - 1) / 2} className="fill-(--color-bg-primary) forced-colors:fill-[Canvas]" />
      </svg>
      <div className="relative flex">{children}</div>
    </div>
  )
}

const TITLE: Record<EmptyStateSize, string> = { xs: "text-sm", sm: "text-md", md: "text-lg", lg: "text-xl" }

type EmptyStateTitleProps = React.ComponentProps<"h3"> & {
  /** Thẻ tiêu đề theo cấp của trang (mặc định h3). */
  as?: "h2" | "h3" | "h4" | "p"
}

/** Tiêu đề: Semibold text-primary, 14 · 16 · 18 · 20. */
function EmptyStateTitle({ as: Tag = "h3", className, children, ...props }: EmptyStateTitleProps) {
  const { size } = React.useContext(EmptyStateContext)
  return (
    <Tag
      data-slot="empty-state-title"
      className={cn("max-w-full font-semibold text-balance text-primary", TITLE[size], className)}
      {...props}
    >
      {asWritten(children)}
    </Tag>
  )
}

/** Mô tả: text-tertiary, 14 (xs, sm, md) hoặc 16 (lg); link bên trong gạch chân. Chứa được vài đoạn văn, danh sách. */
function EmptyStateDescription({ className, children, ...props }: React.ComponentProps<"div">) {
  const { size } = React.useContext(EmptyStateContext)
  return (
    <div
      data-slot="empty-state-description"
      className={cn(
        "max-w-full text-pretty text-tertiary [&_a]:rounded-xs [&_a]:box-decoration-clone [&_a]:underline [&_a]:underline-offset-4 [&_a]:outline-none [&_a:focus-visible]:shadow-focus-ring [&_a:hover]:text-secondary",
        size === "lg" ? "text-md" : "text-sm",
        className
      )}
      {...props}
    >
      {asWritten(children)}
    </div>
  )
}

/**
 * Hàng nút (.Empty state actions): nút phụ trước, nút chính sau, khe 12. Dưới 768 px xếp dọc, trải ngang, nút chính trên
 * (Figma layout vertical trên mobile). Nút dùng Button cùng size với EmptyState. Size xs nằm trong menu, popover hẹp nên
 * luôn là một hàng, không trải ngang.
 */
function EmptyStateContent({ className, ...props }: React.ComponentProps<"div">) {
  const { size, align } = React.useContext(EmptyStateContext)
  return (
    <div
      data-slot="empty-state-content"
      className={cn(
        "flex max-w-full gap-xl",
        size === "xs"
          ? "flex-row flex-wrap items-center"
          : "w-full flex-col-reverse tablet:w-auto tablet:flex-row tablet:flex-wrap tablet:items-center [&>[data-slot=link]]:self-center",
        align === "center" ? (size === "xs" ? "justify-center" : "tablet:justify-center") : "[&>[data-slot=link]]:self-start",
        className
      )}
      {...props}
    />
  )
}

export {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStatePattern,
  EmptyStateTitle,
}
export type { EmptyStateAlign, EmptyStateProps, EmptyStateSize, EmptyStateTitleProps }
