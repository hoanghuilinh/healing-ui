"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon, ChevronExpandYIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"

type TableSize = "xs" | "sm" | "md"
type TableRowStyle = "divider" | "striped"
type TableSort = "ascending" | "descending" | "none"

const TableContext = React.createContext<{ size: TableSize }>({ size: "md" })

// Cao ô theo Figma: header xs 32, sm 40, md 44; ô dữ liệu xs 48, sm 64, md 72. Lề ngang 16 mọi cỡ.
const HEAD_HEIGHT: Record<TableSize, string> = { xs: "h-8", sm: "h-10", md: "h-11" }
const CELL_HEIGHT: Record<TableSize, string> = { xs: "h-12 py-xs", sm: "h-16 py-2xl", md: "h-18 py-2xl" }

type TableProps = React.ComponentProps<"table"> & {
  /** xs (bảng gọn), sm, md (mặc định): cao ô 48, 64, 72; tiêu đề 32, 40, 44. */
  size?: TableSize
  /** divider (mặc định): kẻ dưới mỗi hàng. striped: hàng lẻ nền bg-secondary (chỉ trang trí). */
  rowStyle?: TableRowStyle
  /** Khung thẻ bo 12, viền, đổ bóng như Figma (mặc định true). false: chỉ vùng cuộn ngang. */
  framed?: boolean
  /** Class của khung bọc (vùng cuộn ngang). */
  containerClassName?: string
}

/**
 * Bảng tĩnh dùng thẻ table thật. Khung cuộn ngang khi hẹp (vùng cuộn có tabIndex và tên theo caption hoặc aria-label).
 * Bảng sửa tại ô, di chuyển bằng mũi tên là Data table (Blocks), không phải component này.
 */
function Table({
  size = "md",
  rowStyle = "divider",
  framed = true,
  className,
  containerClassName,
  ...props
}: TableProps) {
  const label = props["aria-label"]
  return (
    <TableContext.Provider value={{ size }}>
      <div
        data-slot="table-container"
        className={cn(
          "relative w-full",
          // Viền vẽ ở lớp ::after trên cùng: nền hàng (chọn, sọc, chân bảng) không che viền khung.
          framed &&
            "overflow-hidden rounded-xl bg-primary shadow-xs after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:inset-ring after:inset-ring-(--color-border-secondary)",
          containerClassName
        )}
      >
        <div
          data-slot="table-scroll"
          className="w-full overflow-x-auto rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring)"
          tabIndex={0}
          role="region"
          aria-label={label ?? "Bảng"}
        >
          <table
            data-slot="table"
            data-size={size}
            data-row-style={rowStyle}
            className={cn(
              "w-full caption-bottom border-separate border-spacing-0 text-sm",
              rowStyle === "striped" && "[&_tbody_tr:nth-child(odd)]:bg-secondary",
              // Hàng cuối không kẻ dưới để không chồng viền khung.
              framed && "[&_tbody_tr:last-child_td]:border-b-0 [&_tfoot_tr:last-child_td]:border-b-0",
              className
            )}
            {...props}
          />
        </div>
      </div>
    </TableContext.Provider>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn(className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn(className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return <tfoot data-slot="table-footer" className={cn("bg-secondary font-medium", className)} {...props} />
}

type TableRowProps = React.ComponentProps<"tr"> & {
  /** Hàng đang chọn: nền bg-selected, aria-selected (đặt khi bảng cho chọn hàng). */
  selected?: boolean
}

/** Một hàng. Rê chuột nền bg-secondary; selected nền bg-selected. */
function TableRow({ className, selected, ...props }: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      data-selected={selected || undefined}
      aria-selected={selected}
      className={cn(
        "transition-colors [tbody_&]:hover:bg-secondary data-selected:bg-selected [tbody_&]:data-selected:hover:bg-selected",
        className
      )}
      {...props}
    />
  )
}

type TableHeadProps = React.ComponentProps<"th"> & {
  /** Cột sắp xếp được: aria-sort trên th, chữ thành nút có mũi tên. none: sắp được nhưng chưa sắp. */
  sort?: TableSort
  /** Bấm nút sắp xếp. */
  onSort?: () => void
  /** Icon trước tên cột (16 px). */
  icon?: React.ReactNode
}

/** Ô tiêu đề cột (th scope=col): Text xs Semibold text-quaternary. Cột số: className="text-right". */
function TableHead({ className, sort, onSort, icon, children, scope = "col", ...props }: TableHeadProps) {
  const { size } = React.useContext(TableContext)
  const SortIcon = sort === "ascending" ? ArrowUpIcon : sort === "descending" ? ArrowDownIcon : ChevronExpandYIcon
  const content = (
    <>
      {icon && <span className="flex shrink-0 text-fg-quaternary [&_svg]:size-4">{icon}</span>}
      {children}
    </>
  )
  return (
    <th
      data-slot="table-head"
      scope={scope}
      aria-sort={sort}
      className={cn(
        HEAD_HEIGHT[size],
        "border-b border-secondary px-2xl py-xs text-left align-middle text-xs font-semibold whitespace-nowrap text-quaternary",
        "[&:has([role=checkbox])]:w-0 [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    >
      {sort ? (
        <button
          type="button"
          onClick={onSort}
          className="group/sort inline-flex cursor-pointer items-center gap-xs rounded-xs outline-none hover:text-tertiary focus-visible:shadow-focus-ring [th.text-right_&]:flex-row-reverse"
        >
          {content}
          <SortIcon aria-hidden="true" className="size-4 shrink-0" />
        </button>
      ) : icon ? (
        <span className="inline-flex items-center gap-xs">{content}</span>
      ) : (
        children
      )}
    </th>
  )
}

/** Ô dữ liệu: Text sm text-primary, lề ngang 16, kẻ dưới border-secondary. Cột số: className="text-right tabular-nums". */
function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  const { size } = React.useContext(TableContext)
  return (
    <td
      data-slot="table-cell"
      className={cn(
        CELL_HEIGHT[size],
        "border-b border-secondary px-2xl align-middle whitespace-nowrap text-primary",
        "[&:has([role=checkbox])]:w-0 [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  )
}

/** Chú thích bảng, nằm dưới bảng (caption-bottom): Text sm text-tertiary. */
function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("py-xl text-sm text-tertiary", className)} {...props} />
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow }
export type { TableHeadProps, TableProps, TableRowProps, TableRowStyle, TableSize, TableSort }
