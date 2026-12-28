"use client"

import * as React from "react"

import type { DataTableState } from "@/registry/healing/blocks/data-table-01/components/use-data-table"
import { cn } from "@/registry/healing/lib/utils"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Skeleton, SkeletonText } from "@/registry/healing/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableRowStyle,
} from "@/registry/healing/ui/table"

// Hàng tiêu đề và các hàng của bảng dữ liệu (Figma Table 1227:110587): ô chọn, cột sắp xếp được, nút cuối hàng, khung chờ khi đang tải.
// Khung hẹp thì các cột sau cuộn ngang trong thẻ, trang không cuộn.

type DataTableProps<Row> = {
  /** Vùng chứa bảng: gọi focus() khi nút vừa bấm biến mất (bỏ lọc, bỏ chọn). */
  ref?: React.Ref<HTMLDivElement>
  table: DataTableState<Row>
  /** id của tiêu đề thẻ. */
  "aria-labelledby": string
  /** Tên của hàng cho ô chọn, ví dụ "Phoenix Baker". Không có thì bảng không chọn được. */
  rowLabel?: (row: Row) => string
  /** Các nút ở cuối hàng. */
  actions?: (row: Row) => React.ReactNode
  rowStyle?: TableRowStyle
  loading?: boolean
  /** Thay cho bảng khi không có hàng nào. */
  empty: React.ReactNode
}

// Máy tính bảng dọc (thẻ rộng 672 đến 800 px): thu đệm giữa các cột để thấy nhiều cột hơn, bớt phải cuộn ngang.
const TABLET_PADDING =
  "@2xl:@max-[800px]:[&_:is(th,td)]:px-sm @2xl:@max-[800px]:[&_:is(th,td):first-child]:ps-xl @2xl:@max-[800px]:[&_:is(th,td):last-child]:pe-xl"

export function DataTable<Row>({
  ref,
  table,
  "aria-labelledby": titleId,
  rowLabel,
  actions,
  rowStyle,
  loading = false,
  empty,
}: DataTableProps<Row>) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => rootRef.current!, [])
  const rowFocus = useKeepFocus(rootRef)
  const { rows, visibleColumns, sort } = table
  const onPage = rows.filter(table.isSelected).length

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      onKeyDown={(event) => {
        // Esc của menu, hộp thoại mở từ hàng cũng nổi lên đây theo cây React: chỉ nhận phím bấm ngay trong bảng.
        if (event.key !== "Escape" || table.selected.length === 0) return
        if (event.currentTarget.contains(event.target as Node))
          table.clearSelection()
      }}
      className="outline-none"
    >
      {rows.length === 0 && !loading ? (
        empty
      ) : (
        <Table
          framed={false}
          rowStyle={rowStyle}
          aria-labelledby={titleId}
          aria-busy={loading}
          className={TABLET_PADDING}
        >
          <TableHeader>
            <TableRow>
              {rowLabel ? (
                <TableHead>
                  <Checkbox
                    aria-label="Select all rows on this page"
                    checked={rows.length > 0 && onPage === rows.length}
                    indeterminate={onPage > 0 && onPage < rows.length}
                    disabled={loading}
                    onCheckedChange={(on) => table.select(rows, on)}
                  />
                </TableHead>
              ) : null}
              {visibleColumns.map((column) => (
                <TableHead
                  key={column.id}
                  sort={
                    column.sortBy
                      ? sort.id === column.id
                        ? sort.direction
                        : "none"
                      : undefined
                  }
                  onSort={() => table.sortColumn(column.id)}
                  className={column.className}
                >
                  {column.header}
                </TableHead>
              ))}
              {actions ? (
                <TableHead className="w-0">
                  <span className="sr-only">Actions</span>
                </TableHead>
              ) : null}
            </TableRow>
          </TableHeader>
          <TableBody {...rowFocus}>
            {loading
              ? // Số hàng giữ nguyên nên thẻ không co lại rồi giãn ra.
                Array.from(
                  { length: rows.length || table.pageSize },
                  (_, n) => (
                    <TableRow key={n} aria-hidden="true">
                      {rowLabel ? (
                        <TableCell className="w-0 pe-0">
                          <Skeleton
                            shape="square"
                            className="size-5 rounded-sm"
                          />
                        </TableCell>
                      ) : null}
                      {visibleColumns.map((column, i) => (
                        <TableCell
                          key={column.id}
                          className={cn(
                            column.className,
                            i === 0 && rowLabel && "ps-xl"
                          )}
                        >
                          {column.skeleton ?? (
                            <SkeletonText size="sm" className="w-16" />
                          )}
                        </TableCell>
                      ))}
                      {actions ? <TableCell /> : null}
                    </TableRow>
                  )
                )
              : rows.map((row) => {
                  const on = table.isSelected(row)
                  return (
                    <TableRow
                      key={table.getId(row)}
                      selected={rowLabel ? on : undefined}
                    >
                      {rowLabel ? (
                        <TableCell>
                          <Checkbox
                            aria-label={`Select ${rowLabel(row)}`}
                            checked={on}
                            // Shift và bấm chọn cả khoảng: chặn trình duyệt bôi đen chữ giữa hai lần bấm, vẫn đưa focus tới ô.
                            onMouseDown={(event) => {
                              if (!event.shiftKey) return
                              event.preventDefault()
                              event.currentTarget.focus()
                            }}
                            onCheckedChange={(next, { event }) =>
                              table.toggle(
                                row,
                                next,
                                event instanceof MouseEvent && event.shiftKey
                              )
                            }
                          />
                        </TableCell>
                      ) : null}
                      {visibleColumns.map((column, i) => (
                        <TableCell
                          key={column.id}
                          rowHeader={i === 0}
                          className={column.className}
                        >
                          {column.cell(row)}
                        </TableCell>
                      ))}
                      {actions ? (
                        <TableCell>
                          <div className="flex items-center justify-end gap-xxs">
                            {actions(row)}
                          </div>
                        </TableCell>
                      ) : null}
                    </TableRow>
                  )
                })}
          </TableBody>
        </Table>
      )}
    </div>
  )
}

/**
 * Nút đang focus mất theo hàng (xoá, lọc): đưa focus sang đúng nút đó ở hàng thế chỗ. Hết hàng, hoặc nơi dùng đưa focus về vùng bảng, thì
 * vào khung cuộn của bảng: chỗ có tên đọc và thấy được viền focus.
 */
function useKeepFocus(rootRef: React.RefObject<HTMLDivElement | null>) {
  const last = React.useRef<{ row: number; cell: number; control: number }>(
    null
  )

  React.useLayoutEffect(() => {
    const root = rootRef.current
    const active = document.activeElement
    const lost = active === document.body ? last.current : null
    if (!root || (active !== root && !lost)) return
    last.current = null
    if (lost) {
      const rows = root.querySelector("tbody")?.rows ?? []
      const row = rows[Math.min(lost.row, rows.length - 1)]
      const cell = row?.cells[lost.cell]
      const control = cell && controlsOf(cell)[lost.control]
      if (control) return control.focus()
    }
    const region = root.querySelector<HTMLElement>("[role=region]") ?? root
    region.focus({ preventScroll: true })
  })

  return {
    onFocus(event: React.FocusEvent<HTMLTableSectionElement>) {
      const cell = event.target.closest<HTMLTableCellElement>("td, th")
      if (!cell || !event.currentTarget.contains(cell)) return
      last.current = {
        row: (cell.parentElement as HTMLTableRowElement).sectionRowIndex,
        cell: cell.cellIndex,
        control: controlsOf(cell).indexOf(event.target),
      }
    },
    // React không gọi onBlur cho phần tử nó tự gỡ, nên vị trí chỉ còn nhớ khi nút mất theo hàng. Menu của hàng vẫn tính là ở trong hàng.
    onBlur(event: React.FocusEvent<HTMLTableSectionElement>) {
      if (!event.relatedTarget?.closest("[role=menu]")) last.current = null
    },
  }
}

function controlsOf(cell: Element) {
  return [
    ...cell.querySelectorAll<HTMLElement>(
      "a[href], button, input:not([type=hidden]), [role=checkbox], [tabindex='0']:not([data-base-ui-focus-guard])"
    ),
  ].filter((control) => control.tabIndex === 0)
}
