"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Empty state theo Figma Empty state 1182:317 (icon, size, align, tone; showMedia, showActions) và .Empty state actions
// (docs/mapping/empty-state.md, Claude tự duyệt theo CLAUDE.md A13 ngày 17/12/2026).
// Khung shadcn Empty: Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent; tên theo bảng mapping
// (Empty state). Khác shadcn: size, align theo Figma; khoảng cách đo từ Figma; hàng nút xếp dọc trên mobile.

type EmptyStateSize = "sm" | "md" | "lg"
type EmptyStateAlign = "center" | "left"

const EmptyStateContext = React.createContext<{ size: EmptyStateSize; align: EmptyStateAlign }>({ size: "sm", align: "center" })

// Khối ngoài: phần đầu cách hàng nút 24 (sm) hoặc 32 (md, lg).
const ROOT: Record<EmptyStateSize, string> = { sm: "gap-4xl", md: "gap-5xl", lg: "gap-5xl" }

type EmptyStateProps = React.ComponentProps<"div"> & {
  /** sm (mặc định) · md · lg: chữ tiêu đề 16, 18, 20; khoảng cách lớn dần; nút dùng Button cùng size. */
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
          "flex w-full min-w-0 flex-col",
          align === "center" ? "items-center text-center" : "items-start text-left",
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
        size === "sm" ? "gap-xs" : "gap-md",
        className
      )}
      {...props}
    />
  )
}

/**
 * Hình đầu: Featured icon (Figma icon=featured-icon: lg ở sm, md; xl ở lg; gray modern, lỗi thì error soft), ảnh minh hoạ, nhóm avatar.
 * Cách chữ 16 (sm) hoặc 20 (md, lg). Trang trí: aria-hidden.
 */
function EmptyStateMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-state-media"
      aria-hidden="true"
      className={cn("mb-xl flex shrink-0 items-center justify-center", className)}
      {...props}
    />
  )
}

const TITLE: Record<EmptyStateSize, string> = { sm: "text-md", md: "text-lg", lg: "text-xl" }

type EmptyStateTitleProps = React.ComponentProps<"h3"> & {
  /** Thẻ tiêu đề theo cấp của trang (mặc định h3). */
  as?: "h2" | "h3" | "h4" | "p"
}

/** Tiêu đề: Semibold text-primary, 16 · 18 · 20. */
function EmptyStateTitle({ as: Tag = "h3", className, ...props }: EmptyStateTitleProps) {
  const { size } = React.useContext(EmptyStateContext)
  return (
    <Tag
      data-slot="empty-state-title"
      className={cn("font-semibold text-balance text-primary", TITLE[size], className)}
      {...props}
    />
  )
}

/** Mô tả: text-tertiary, 14 (sm, md) hoặc 16 (lg); link bên trong gạch chân. */
function EmptyStateDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { size } = React.useContext(EmptyStateContext)
  return (
    <p
      data-slot="empty-state-description"
      className={cn(
        "text-pretty text-tertiary [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-secondary",
        size === "lg" ? "text-md" : "text-sm",
        className
      )}
      {...props}
    />
  )
}

/**
 * Hàng nút (.Empty state actions): nút phụ trước, nút chính sau, khe 12. Dưới 768 px xếp dọc, trải ngang, nút chính trên
 * (Figma layout vertical trên mobile). Nút dùng Button cùng size với EmptyState.
 */
function EmptyStateContent({ className, ...props }: React.ComponentProps<"div">) {
  const { align } = React.useContext(EmptyStateContext)
  return (
    <div
      data-slot="empty-state-content"
      className={cn(
        "flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row tablet:items-center",
        align === "center" && "tablet:justify-center",
        className
      )}
      {...props}
    />
  )
}

export { EmptyState, EmptyStateContent, EmptyStateDescription, EmptyStateHeader, EmptyStateMedia, EmptyStateTitle }
export type { EmptyStateAlign, EmptyStateProps, EmptyStateSize, EmptyStateTitleProps }
