"use client"

import * as React from "react"

// Trạng thái của bảng dữ liệu: sắp xếp, chia trang, chọn hàng, ẩn hiện cột; không có giao diện. DataTable, TablePagination, TableMenu và
// thanh chọn hàng đều đọc từ một object này. Dữ liệu phân trang ở máy chủ: thay hàm bằng hook của bạn trả về cùng các trường (rows là
// trang vừa tải, total là tổng số hàng), giao diện giữ nguyên.

export type SortValue = string | number | Date
export type SortState = { id: string; direction: "ascending" | "descending" }

export type DataTableColumn<Row> = {
  id: string
  /** Tên cột, hiện ở hàng tiêu đề và trong menu Columns. */
  header: string
  cell: (row: Row) => React.ReactNode
  /** Giá trị để so khi sắp xếp. Không có thì cột không sắp được. */
  sortBy?: (row: Row) => SortValue
  /** Lớp cho cả ô tiêu đề lẫn ô dữ liệu: bề rộng, canh phải. */
  className?: string
  /** Khung chờ khi đang tải. Mặc định một thanh chữ. */
  skeleton?: React.ReactNode
}

type DataTableOptions<Row> = {
  /** Các hàng còn lại sau khi lọc. */
  rows: readonly Row[]
  /** Cột đầu là tên của hàng, luôn hiện. */
  columns: readonly DataTableColumn<Row>[]
  getId: (row: Row) => string
  defaultSort: SortState
  defaultPageSize?: number
}

const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" })

function compare(a: SortValue, b: SortValue) {
  return typeof a === "string" && typeof b === "string"
    ? collator.compare(a, b)
    : Number(a) - Number(b)
}

export function useDataTable<Row>({
  rows,
  columns,
  getId,
  defaultSort,
  defaultPageSize = 10,
}: DataTableOptions<Row>) {
  const [sort, setSort] = React.useState(defaultSort)
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(defaultPageSize)
  const [hiddenColumns, setHiddenColumns] = React.useState<readonly string[]>(
    []
  )
  const [selectedIds, setSelectedIds] = React.useState<ReadonlySet<string>>(
    new Set()
  )
  const [anchor, setAnchor] = React.useState<string>()

  const sorted = React.useMemo(() => {
    const sortBy = columns.find((column) => column.id === sort.id)?.sortBy
    if (!sortBy) return [...rows]
    const sign = sort.direction === "ascending" ? 1 : -1
    return [...rows].sort((a, b) => sign * compare(sortBy(a), sortBy(b)))
  }, [rows, columns, sort])

  // Lọc hay xoá làm bớt trang thì lùi về trang cuối còn dữ liệu.
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pages)
  const start = (current - 1) * pageSize
  const pageRows = sorted.slice(start, start + pageSize)

  function changeSort(next: SortState) {
    setSort(next)
    setPage(1)
  }

  function select(target: readonly Row[], on: boolean) {
    const ids = new Set(selectedIds)
    for (const row of target) {
      if (on) ids.add(getId(row))
      else ids.delete(getId(row))
    }
    setSelectedIds(ids)
  }

  return {
    columns,
    visibleColumns: columns.filter(({ id }) => !hiddenColumns.includes(id)),
    setColumnVisible: (id: string, visible: boolean) => {
      setHiddenColumns((hidden) =>
        visible ? hidden.filter((other) => other !== id) : [...hidden, id]
      )
    },

    sort,
    setSort: changeSort,
    /** Bấm tên cột: sắp tăng dần, bấm lần nữa thì đảo chiều. */
    sortColumn: (id: string) => {
      const flip = sort.id === id && sort.direction === "ascending"
      changeSort({ id, direction: flip ? "descending" : "ascending" })
    },

    /** Các hàng của trang đang xem. */
    rows: pageRows,
    /** Mọi hàng khớp bộ lọc, theo thứ tự đang sắp: để xuất tệp, chọn tất cả. */
    allRows: sorted,
    total: rows.length,
    page: current,
    pages,
    setPage,
    pageSize,
    setPageSize: (size: number) => {
      setPageSize(size)
      // Giữ hàng đầu của trang đang xem trong tầm mắt.
      setPage(Math.floor(start / size) + 1)
    },

    getId,
    // Chỉ tính hàng khớp bộ lọc hiện tại: thao tác hàng loạt không đụng tới hàng đang bị lọc khuất.
    selected: sorted.filter((row) => selectedIds.has(getId(row))),
    isSelected: (row: Row) => selectedIds.has(getId(row)),
    select,
    /** Đổi một hàng; range (giữ Shift): đổi mọi hàng từ hàng vừa đổi trước đó tới hàng này. */
    toggle: (row: Row, on: boolean, range = false) => {
      const to = pageRows.indexOf(row)
      const from = range
        ? pageRows.findIndex((other) => getId(other) === anchor)
        : -1
      select(
        from < 0
          ? [row]
          : pageRows.slice(Math.min(from, to), Math.max(from, to) + 1),
        on
      )
      setAnchor(getId(row))
    },
    clearSelection: () => setSelectedIds(new Set()),
  }
}

export type DataTableState<Row> = ReturnType<typeof useDataTable<Row>>
