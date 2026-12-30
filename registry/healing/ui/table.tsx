"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"

import { CheckboxSizeContext, RadioSizeContext } from "@/registry/healing/lib/choice-size"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

const LABELS = { table: "Table" }

type TableSize = "xs" | "sm" | "md"
type TableRowStyle = "divider" | "striped"
type TableSort = "ascending" | "descending" | "none"

const TableContext = React.createContext<{ size: TableSize }>({ size: "md" })

// Kẻ dưới vẽ phía trong (bóng inset 1 px) như stroke inside của Figma: không cộng thêm chiều cao.
// Cao ô theo Figma: header xs 32, sm 40, md 44; ô dữ liệu xs 48, sm 64, md 72, đủ chỗ cho hai dòng Text sm. Lề ngang 16.
const HEAD_HEIGHT: Record<TableSize, string> = {
  xs: "h-8 py-xs",
  sm: "h-10 py-md",
  md: "h-11 py-xl",
}
const CELL_HEIGHT: Record<TableSize, string> = {
  xs: "h-12 py-xs",
  sm: "h-16 py-xl",
  md: "h-18 py-2xl",
}

type TableProps = React.ComponentProps<"table"> & {
  /** xs (bảng gọn), sm, md (mặc định): cao ô 48, 64, 72; tiêu đề 32, 40, 44. */
  size?: TableSize
  /** divider (mặc định): kẻ dưới mỗi hàng, tiêu đề nền bg-secondary. striped: hàng lẻ nền bg-secondary (chỉ trang trí). */
  rowStyle?: TableRowStyle
  /** Khung thẻ bo 12, viền, đổ bóng như Figma (mặc định true). false: chỉ vùng cuộn ngang. */
  framed?: boolean
  /** Class của khung bọc (vùng cuộn ngang). */
  containerClassName?: string
}

/**
 * Bảng tĩnh dùng thẻ table thật. Khung cuộn ngang khi hẹp (vùng cuộn có tabIndex, cùng tên với bảng: aria-label hoặc aria-labelledby).
 * Bảng sửa tại ô, đi bằng phím mũi tên: TableGrid (table-cell-editor).
 */
function Table({
  size = "md",
  rowStyle = "divider",
  framed = true,
  className,
  containerClassName,
  ...props
}: TableProps) {
  const labels = useLabels("table", LABELS)
  const labelledBy = props["aria-labelledby"]
  // Bảng role grid có focus trong từng ô nên tự cuộn theo, vùng cuộn không cần là một điểm dừng riêng.
  const grid = props.role === "grid" || props.role === "treegrid"
  return (
    <TableContext.Provider value={{ size }}>
      {/* Checkbox, Radio trong bảng (Table cell lead action) cỡ md 20 như Figma; prop size của từng ô vẫn ưu tiên. Switch giữ sm. */}
      <CheckboxSizeContext.Provider value="md">
      <RadioSizeContext.Provider value="md">
        <div
          data-slot="table-container"
          className={cn(
            "relative w-full",
            // Trên giấy không cuộn ngang được: khung rộng ra cho đủ cột, trình duyệt tự thu trang cho vừa.
            "print:w-fit print:min-w-full print:overflow-visible",
            // Viền vẽ ở lớp ::after trên cùng: nền hàng (chọn, sọc, chân bảng) không che viền khung.
            framed &&
              "overflow-hidden rounded-xl bg-primary shadow-xs after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:inset-ring after:inset-ring-(--color-border-secondary)",
            // Bảng dài sang tờ sau: Firefox vẽ lớp ::after hụt đúng bằng hàng tên cột lặp lại, nên trên giấy dùng viền thường.
            framed && "print:border print:border-secondary print:after:hidden",
            // Viền focus của vùng cuộn cũng vẽ ở lớp trên cùng, nếu không viền khung 1 px đè mất nửa ngoài.
            framed &&
              "has-[>[data-slot=table-scroll]:focus-visible]:after:inset-ring-2 has-[>[data-slot=table-scroll]:focus-visible]:after:inset-ring-(--color-focus-ring)",
            containerClassName
          )}
        >
          <div
            data-slot="table-scroll"
            className="w-full overflow-x-auto rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid print:overflow-visible"
            tabIndex={grid ? undefined : 0}
            role={grid ? undefined : "region"}
            aria-labelledby={grid ? undefined : labelledBy}
            aria-label={grid || labelledBy ? undefined : (props["aria-label"] ?? labels.table)}
          >
            <table
              data-slot="table"
              data-size={size}
              data-row-style={rowStyle}
              className={cn(
                "w-full caption-bottom border-separate border-spacing-0 text-sm",
                // Hàng đang chọn giữ nền bg-selected; rê chuột lên hàng đã tô thì đậm thêm một nấc để vẫn thấy.
                rowStyle === "striped" &&
                  "[&_tbody_tr:nth-child(odd):not([data-selected])]:bg-secondary [&_tbody_tr:nth-child(odd):not([data-selected]):hover]:bg-(--color-bg-secondary-hover)",
                // Figma: kiểu divider tô hàng tiêu đề bg-secondary; striped để tiêu đề nền trắng (hàng lẻ đã tô).
                rowStyle === "divider" && "[&_thead_th]:bg-secondary",
                // Hàng cuối không kẻ dưới để không chồng viền khung.
                framed &&
                  "[&_tbody_tr:last-child>*]:shadow-none [&_tfoot_tr:last-child>*]:shadow-none",
                className
              )}
              {...props}
            />
          </div>
        </div>
      </RadioSizeContext.Provider>
      </CheckboxSizeContext.Provider>
    </TableContext.Provider>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn(className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn(className)} {...props} />
}

/** Chân bảng, thường là hàng tổng. In ra giấy chỉ có một lần ở cuối bảng: để mặc định thì trình duyệt lặp hàng tổng ở mọi tờ. */
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("bg-secondary font-medium print:table-row-group", className)}
      {...props}
    />
  )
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
      data-selected={selected ? true : undefined}
      aria-selected={selected}
      className={cn(
        "transition-colors data-selected:bg-selected print:break-inside-avoid [tbody_&]:hover:bg-secondary [tbody_&]:data-selected:hover:bg-selected",
        "forced-colors:data-selected:outline-2 forced-colors:data-selected:-outline-offset-2 forced-colors:data-selected:outline-[Highlight] forced-colors:data-selected:outline-solid",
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

/** Ô tiêu đề cột (th scope=col): Text xs Semibold text-quaternary. Cột số: className="text-end". */
function TableHead({
  className,
  sort,
  onSort,
  icon,
  children,
  scope = "col",
  ...props
}: TableHeadProps) {
  const { size } = React.useContext(TableContext)
  const SortIcon =
    sort === "ascending"
      ? ArrowUpIcon
      : sort === "descending"
        ? ArrowDownIcon
        : ChevronExpandYIcon
  const content = (
    <>
      {icon && (
        <span className="flex shrink-0 text-fg-quaternary group-hover/sort:text-fg-quaternary-hover [&_svg]:size-4">
          {icon}
        </span>
      )}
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
        "px-2xl text-start align-middle text-xs font-semibold whitespace-nowrap text-quaternary shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
        // Ô checkbox co hẹp, ô kế sau cách checkbox 12 như Figma (lead action cách chữ 12).
        "[&:has([role=checkbox])]:w-0 [&:has([role=checkbox])]:pe-0 [&:has([role=checkbox])]:leading-[0] [th:has([role=checkbox])+&]:ps-xl",
        className
      )}
      {...props}
    >
      {sort ? (
        <button
          type="button"
          onClick={onSort}
          // align-top: ở cột canh phải (row-reverse) chân chữ tính theo icon, tên cột sẽ cao hơn các cột khác 2 px.
          // print:contents: Chrome lặp đầu bảng ở mỗi tờ giấy nhưng bỏ mọi nút, tên cột sẽ mất từ tờ thứ hai.
          className="group/sort inline-flex cursor-pointer items-center gap-xs rounded-xs align-top outline-none hover:text-tertiary focus-visible:shadow-focus-ring print:contents [th:is(.text-end,.text-right)_&]:flex-row-reverse"
        >
          {content}
          <SortIcon aria-hidden="true" className="size-4 shrink-0 text-fg-quaternary group-hover/sort:text-fg-quaternary-hover print:ms-xs print:inline" />
        </button>
      ) : icon ? (
        <span className="inline-flex items-center gap-xs">{content}</span>
      ) : (
        children
      )}
    </th>
  )
}

type TableCellProps = React.ComponentProps<"td"> & {
  /** Ô tên của hàng: thẻ th scope=row, trình đọc đọc tên hàng khi đi dọc theo cột. Hình không đổi. */
  rowHeader?: boolean
}

/** Ô dữ liệu: Text sm text-primary, lề ngang 16, kẻ dưới border-secondary. Cột số: className="text-end tabular-nums". */
function TableCell({ className, rowHeader = false, children, ...props }: TableCellProps) {
  const { size } = React.useContext(TableContext)
  const Cell = rowHeader ? "th" : "td"
  return (
    <Cell
      data-slot="table-cell"
      scope={rowHeader ? "row" : undefined}
      className={cn(
        rowHeader && "text-start font-normal",
        CELL_HEIGHT[size],
        "px-2xl align-middle whitespace-nowrap text-primary shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
        "[&:has([role=checkbox])]:w-0 [&:has([role=checkbox])]:pe-0 [&:has([role=checkbox])]:leading-[0] [td:has([role=checkbox])+&]:ps-xl",
        // Badge đứng một mình canh theo chân chữ thì lệch xuống 1 px so với chữ ở các ô khác.
        "[&>[data-slot=badge]]:align-top",
        className
      )}
      {...props}
    >
      {asWritten(children)}
    </Cell>
  )
}

/** Chú thích bảng, nằm dưới bảng (caption-bottom): Text sm text-tertiary. Canh trái: `className="text-left"`. */
function TableCaption({
  className,
  children,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "group/caption py-xl text-center text-sm text-tertiary",
        className
      )}
      {...props}
    >
      {/* Bảng rộng hơn khung: chú thích đứng yên trong phần đang thấy, không trôi theo bảng khi cuộn ngang. Canh giữa: neo
          đầu dòng vào giữa khung cuộn rồi lùi nửa bề rộng; lề âm để không bị chặn ở mép cuối của bảng (float vì Firefox bỏ qua
          lề âm của block thường khi tính chỗ dính). Trên giấy không có cuộn: trả về dòng chữ thường. */}
      <span className="sticky inset-x-md inline-block max-w-[calc(100cqi-4rem)] group-[.text-center]/caption:start-1/2 group-[.text-center]/caption:float-start group-[.text-center]/caption:-me-[100%] group-[.text-center]/caption:-translate-x-1/2 rtl:group-[.text-center]/caption:translate-x-1/2 print:static print:float-none! print:me-0! print:max-w-full print:translate-none!">
        {asWritten(children)}
      </span>
    </caption>
  )
}

export {
  TableContext,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
}
export type {
  TableCellProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
  TableRowStyle,
  TableSize,
  TableSort,
}
