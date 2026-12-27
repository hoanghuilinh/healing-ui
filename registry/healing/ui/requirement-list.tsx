"use client"

import * as React from "react"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import MinusIcon from "@healing-icons/react/outline/minus"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Requirement list 18559:306159 (size 2, slot items), .Requirement item 18559:306156 (size 2 × status 3).
// Bảng ánh xạ: docs/mapping/requirement-list.md.

const LABELS = { pending: "not met yet", met: "met", failed: "not met" }

type RequirementSize = "sm" | "md"
type RequirementStatus = "pending" | "met" | "failed"

const SizeContext = React.createContext<RequirementSize>("sm")

const STATUS: Record<RequirementStatus, { icon: React.ReactNode; icolor: string; text: string }> = {
  pending: { icon: <MinusIcon />, icolor: "text-fg-quaternary", text: "text-tertiary" },
  met: { icon: <CircleCheckIcon />, icolor: "text-fg-success-primary", text: "text-success-primary" },
  failed: { icon: <XmarkIcon />, icolor: "text-fg-error-secondary", text: "text-error-primary" },
}

type RequirementListProps = React.ComponentProps<"ul"> & {
  /** sm (mặc định, Text xs, cách dòng 4) đi với ô xs, sm; md (Text sm, cách dòng 6) đi với ô md, lg. */
  size?: RequirementSize
}

/**
 * Danh sách điều kiện dưới ô nhập (mật khẩu, tên người dùng, mã). Nối với ô bằng aria-describedby (đặt id cho danh sách).
 * aria-live polite: trình đọc báo khi một dòng đổi trạng thái.
 */
function RequirementList({ size = "sm", className, ...props }: RequirementListProps) {
  return (
    <SizeContext.Provider value={size}>
      <ul
        data-slot="requirement-list"
        data-size={size}
        aria-live="polite"
        className={cn("flex w-full flex-col", size === "sm" ? "gap-xs" : "gap-sm", className)}
        {...props}
      />
    </SizeContext.Provider>
  )
}

type RequirementItemProps = React.ComponentProps<"li"> & {
  /** pending (mặc định, chưa xét), met (đạt), failed (sai, chỉ hiện sau khi rời ô hoặc gửi). */
  status?: RequirementStatus
  /** Chữ đọc kèm trạng thái cho trình đọc màn hình (mặc định "not met yet", "met", "not met"). */
  statusLabel?: string
}

/** Một điều kiện: icon 16 theo trạng thái (hình khác nhau, không chỉ màu) và chữ tự xuống dòng. */
function RequirementItem({ status = "pending", statusLabel, className, children, ...props }: RequirementItemProps) {
  const labels = useLabels("requirement-list", LABELS)
  const size = React.useContext(SizeContext)
  const s = STATUS[status]
  return (
    <li
      data-slot="requirement-item"
      data-status={status}
      className={cn("flex items-start", size === "sm" ? "gap-xs text-xs" : "gap-sm text-sm", s.text, className)}
      {...props}
    >
      <span aria-hidden className={cn("flex shrink-0 items-center [&_svg]:size-4", size === "sm" ? "h-4" : "h-5", s.icolor)}>
        {s.icon}
      </span>
      <span className="min-w-0">
        {asWritten(children)}
        <span className="sr-only">, {statusLabel ?? labels[status]}</span>
      </span>
    </li>
  )
}

export { RequirementItem, RequirementList }
export type { RequirementItemProps, RequirementListProps, RequirementSize, RequirementStatus }
