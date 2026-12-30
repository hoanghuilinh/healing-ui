"use client"

import * as React from "react"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { pageLinks } from "@/registry/healing/blocks/data-table-01/components/page-links"
import type { DataTableState } from "@/registry/healing/blocks/data-table-01/components/use-data-table"
import { plainDigits } from "@/registry/healing/lib/digits"
import { Input } from "@/registry/healing/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationDetails,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Separator } from "@/registry/healing/ui/separator"

// Chân bảng (Figma Pagination card-default, card-advanced). Màn hẹp: hai bên là nút icon, giữa là "Page 1 of 5"; số hàng mỗi trang chuyển
// vào menu ba chấm (TableMenu).

export const PAGE_SIZES = [10, 20, 50]

const onlyDigits = (typed: string) => plainDigits(typed).replace(/\D/g, "")

type TablePaginationProps<Row> = {
  table: DataTableState<Row>
  /** Thêm ô nhập số trang, số hàng mỗi trang, nút về trang đầu và trang cuối. */
  advanced?: boolean
}

export function TablePagination<Row>({
  table,
  advanced = false,
}: TablePaginationProps<Row>) {
  const { page, pages, setPage } = table
  if (table.total === 0) return null

  const first = page === 1
  const last = page === pages
  const back = () => setPage(page - 1)
  const next = () => setPage(page + 1)

  // Màn hẹp thì chữ này hiện ở giữa; rộng hơn vẫn còn cho trình đọc màn hình, đọc lại mỗi lần đổi trang.
  const details = (
    <PaginationDetails className="tablet:sr-only">
      Page {page} of {pages}
    </PaginationDetails>
  )

  if (!advanced)
    return (
      <Pagination
        size="sm"
        className="justify-between px-4xl pt-xl pb-2xl max-tablet:px-2xl"
      >
        <PaginationPrevious
          variant="icon"
          disabled={first}
          onClick={back}
          className="tablet:hidden"
        />
        <PaginationPrevious
          variant="button"
          disabled={first}
          onClick={back}
          className="max-tablet:hidden"
        />
        {details}
        <PageNumbers table={table} className="max-tablet:hidden" />
        <PaginationNext
          variant="button"
          disabled={last}
          onClick={next}
          className="max-tablet:hidden"
        />
        <PaginationNext
          variant="icon"
          disabled={last}
          onClick={next}
          className="tablet:hidden"
        />
      </Pagination>
    )

  return (
    <Pagination
      size="sm"
      className="justify-between px-4xl pt-xl pb-2xl max-tablet:px-2xl"
    >
      <div className="flex items-center gap-2xl text-sm text-secondary max-tablet:hidden">
        <label className="flex items-center gap-md whitespace-nowrap">
          Page
          <PageInput page={page} pages={pages} onPageChange={setPage} />
          of {pages}
        </label>
        <Separator orientation="vertical" className="-me-px h-4 self-center" />
        <RowsPerPage table={table} />
      </div>
      <div className="flex gap-md tablet:ms-auto">
        <PaginationFirst disabled={first} onClick={() => setPage(1)} />
        <PaginationPrevious
          variant="icon"
          icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
          disabled={first}
          onClick={back}
        />
      </div>
      {details}
      {/* Thẻ hẹp hơn 896 px thì ô nhập số trang thay cho dãy số. */}
      <PageNumbers table={table} className="hidden @4xl:flex" />
      <div className="flex gap-md">
        <PaginationNext
          variant="icon"
          icon={<ChevronRightIcon className="rtl:-scale-x-100" />}
          disabled={last}
          onClick={next}
        />
        <PaginationLast disabled={last} onClick={() => setPage(pages)} />
      </div>
    </Pagination>
  )
}

function PageNumbers<Row>({
  table: { page, pages, setPage },
  className,
}: {
  table: DataTableState<Row>
  className?: string
}) {
  return (
    <PaginationContent className={className}>
      {pageLinks(page, pages).map((number, i) => (
        <PaginationItem key={number ?? `gap-${i}`}>
          {number === null ? (
            <PaginationEllipsis />
          ) : (
            <PaginationLink
              render={<button type="button" />}
              isActive={number === page}
              aria-label={`Page ${number}`}
              onClick={() => setPage(number)}
            >
              {number}
            </PaginationLink>
          )}
        </PaginationItem>
      ))}
    </PaginationContent>
  )
}

/** Gõ số trang: Enter hoặc rời ô mới chuyển; gõ quá số trang thì về trang cuối, xoá trống thì giữ trang cũ. */
function PageInput({
  page,
  pages,
  onPageChange,
}: {
  page: number
  pages: number
  onPageChange: (page: number) => void
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  function commit() {
    const typed = onlyDigits(draft ?? "")
    if (typed) onPageChange(Math.min(pages, Math.max(1, Number(typed))))
    setDraft(null)
  }
  return (
    <Input
      size="sm"
      inputMode="numeric"
      autoComplete="off"
      aria-label="Page number"
      value={draft ?? page}
      onValueChange={(value, { event }) => {
        // Bộ gõ (tiếng Nhật) đang ghép chữ thì để nguyên, rời ô mới lọc.
        const composing = "isComposing" in event && event.isComposing
        setDraft(composing ? value : onlyDigits(value))
      }}
      onFocus={(event) => event.target.select()}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit()
      }}
      className="w-9 px-0 text-center tabular-nums"
    />
  )
}

function RowsPerPage<Row>({ table }: { table: DataTableState<Row> }) {
  const id = React.useId()
  return (
    <div className="flex items-center gap-md whitespace-nowrap">
      <span id={id}>Rows per page</span>
      <Select
        size="sm"
        value={table.pageSize}
        onValueChange={(size) => {
          if (size !== null) table.setPageSize(size)
        }}
      >
        <SelectTrigger aria-labelledby={id} className="w-17 tabular-nums">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PAGE_SIZES.map((size) => (
            <SelectItem key={size} value={size}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
