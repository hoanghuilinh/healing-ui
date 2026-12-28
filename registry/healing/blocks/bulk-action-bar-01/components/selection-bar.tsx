"use client"

import * as React from "react"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/registry/healing/ui/toolbar"

// Thanh thao tác hàng loạt (Figma Bulk action bar 13834:2304): Toolbar nổi ở đáy vùng đang xem khi có mục được chọn, cao 48, bo 16, đệm 8,
// các phần cách 8 (màn hẹp 4). Ô đầu ghi số đã chọn, bấm để bỏ chọn. Nút là ToolbarButton (đi bằng phím mũi tên theo APG Toolbar), tên đọc
// kèm số lượng ("Delete 3 files"), màn hẹp chỉ còn icon. Thanh hiện ra không cướp focus; Esc trong thanh bỏ chọn.

const LabelContext = React.createContext("")

type SelectionBarProps = {
  /** Số mục đang chọn; 0 thì thanh ẩn. */
  count: number
  /** Số lượng kèm tên mục: "1 file", "3 files". */
  label: string
  onClear: () => void
  /** Có hàm là hiện nút "Select all 48": dùng khi cả trang đã chọn mà các trang khác còn hàng. */
  onSelectAll?: () => void
  /** Tổng số mục cho nút Select all. */
  total?: number
  /** Vùng chứa bảng: nhận focus khi thanh biến mất lúc focus đang ở trong thanh. */
  tableRef: React.RefObject<HTMLElement | null>
  /** Các SelectionAction. */
  children: React.ReactNode
}

export function SelectionBar({
  count,
  label,
  onClear,
  onSelectAll,
  total,
  tableRef,
  children,
}: SelectionBarProps) {
  const barRef = React.useRef<HTMLDivElement>(null)
  const focused = React.useRef(false)
  const open = count > 0

  // Thông báo (Toaster) cũng hiện ở đáy màn hình: báo phần thanh đang chiếm (cao 48, cách đáy 24) để thông báo nằm phía trên.
  React.useEffect(() => {
    if (!open) return
    const { style } = document.documentElement
    style.setProperty("--toast-inset-bottom", "72px")
    return () => {
      style.removeProperty("--toast-inset-bottom")
    }
  }, [open])

  // Nút vừa bấm (Clear, Select all, Delete) biến mất: focus về nút đầu của thanh, thanh cũng mất thì về ô chọn đầu bảng.
  React.useLayoutEffect(() => {
    if (!focused.current || document.activeElement !== document.body) return
    focused.current = false
    const table = tableRef.current
    const target =
      barRef.current?.querySelector("button") ??
      table?.querySelector<HTMLElement>(
        "[role=checkbox]:not([aria-disabled=true]), button"
      ) ??
      table
    target?.focus()
  })

  return (
    <LabelContext value={label}>
      <p aria-live="polite" className="sr-only">
        {open ? `${label} selected.` : ""}
      </p>
      {open ? (
        <div
          ref={barRef}
          onFocus={() => (focused.current = true)}
          // React không gọi onBlur cho nút nó tự gỡ, nên chỉ lần rời đi thật mới xoá dấu.
          onBlur={() => (focused.current = false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") onClear()
          }}
          className="sticky bottom-4xl z-10 flex justify-center print:hidden"
        >
          <Toolbar
            variant="floating"
            aria-label={`Actions for ${label}`}
            data-slot="bulk-action-bar"
            className="flex-nowrap gap-md overflow-x-auto rounded-2xl p-md max-tablet:gap-xs"
          >
            <ToolbarButton
              aria-label={`Clear selection, ${label} selected`}
              onClick={onClear}
              className="shrink-0 gap-xs ps-sm pe-lg inset-ring-1 inset-ring-(--color-border-primary)"
            >
              <span className="inline-flex items-center gap-xs">
                <Badge type="outline-pill" size="sm" color="brand">
                  {count}
                </Badge>
                {/* Màn hẹp nhường chỗ cho nút Select all; tên đọc của nút vẫn đủ chữ. */}
                <span className={cn(onSelectAll && "max-tablet:hidden")}>
                  selected
                </span>
                <XmarkIcon aria-hidden className="size-4 text-fg-quaternary" />
              </span>
            </ToolbarButton>
            {onSelectAll ? (
              <ToolbarButton onClick={onSelectAll} className="shrink-0">
                Select all {total}
              </ToolbarButton>
            ) : null}
            <ToolbarSeparator />
            {children}
          </Toolbar>
        </div>
      ) : null}
    </LabelContext>
  )
}

type SelectionActionProps = {
  icon: React.ReactNode
  onClick: () => void
  /** Động từ: "Delete". */
  children: string
}

/** Một thao tác trên mọi mục đang chọn. */
export function SelectionAction({
  icon,
  onClick,
  children,
}: SelectionActionProps) {
  const label = React.useContext(LabelContext)
  return (
    <ToolbarButton
      icon={icon}
      tooltip={false}
      aria-label={`${children} ${label}`}
      onClick={onClick}
      className="shrink-0 max-tablet:w-(--control-height-xs) max-tablet:px-0 max-tablet:[&>span:last-child]:hidden"
    >
      <span className="hidden tablet:inline">{children}</span>
    </ToolbarButton>
  )
}
