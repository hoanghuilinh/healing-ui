"use client"

import * as React from "react"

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
  type PaginationProps,
} from "@/registry/healing/ui/pagination"

const TOTAL = 10

/** Trang hiển thị: đầu, cuối, trang hiện tại và hai bên; chỗ lược là null (dấu …). */
function pagesFor(current: number, total = TOTAL): (number | null)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, null, total - 2, total - 1, total]
  if (current >= total - 2) return [1, 2, 3, null, total - 2, total - 1, total]
  return [1, null, current - 1, current, current + 1, null, total]
}

function Pages({ page, setPage }: { page: number; setPage: (p: number) => void }) {
  return (
    <PaginationContent>
      {pagesFor(page).map((p, i) => (
        <PaginationItem key={p ?? `gap-${i}`}>
          {p == null ? (
            <PaginationEllipsis />
          ) : (
            <PaginationLink render={<button type="button" />} isActive={p === page} onClick={() => setPage(p)} aria-label={`Page ${p}`}>
              {p}
            </PaginationLink>
          )}
        </PaginationItem>
      ))}
    </PaginationContent>
  )
}

/** Figma type page-default: cuối trang, kẻ trên; Previous trái, số giữa, Next phải. Dưới 768 px: icon và "Page 1 of 10". */
export function PageExample(props: Pick<PaginationProps, "itemStyle" | "shape" | "aria-label">) {
  const [page, setPage] = React.useState(1)
  return (
    <Pagination {...props} className="w-full justify-between border-t border-(--color-border-secondary) pt-3xl">
      <PaginationPrevious className="hidden tablet:inline-flex" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <PaginationPrevious className="tablet:hidden" variant="icon" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <div className="hidden tablet:block">
        <Pages page={page} setPage={setPage} />
      </div>
      <PaginationDetails className="tablet:hidden">
        Page {page} of {TOTAL}
      </PaginationDetails>
      <PaginationNext className="hidden tablet:inline-flex" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
      <PaginationNext className="tablet:hidden" variant="icon" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
    </Pagination>
  )
}

/** Figma type card-default: chân thẻ, bảng; Button secondary. */
export function CardExample() {
  const [page, setPage] = React.useState(4)
  return (
    <Pagination size="sm" aria-label="Pagination (thẻ)" className="w-full justify-between">
      <PaginationPrevious variant="button" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <div className="hidden tablet:block">
        <Pages page={page} setPage={setPage} />
      </div>
      <PaginationDetails className="tablet:hidden">
        Page {page} of {TOTAL}
      </PaginationDetails>
      <PaginationNext variant="button" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
    </Pagination>
  )
}

/** Figma type card-minimal-right-aligned: chữ vị trí trái, hai nút phải. */
export function MinimalExample() {
  const [page, setPage] = React.useState(1)
  return (
    <Pagination aria-label="Pagination (gọn trong thẻ)" className="w-full justify-between">
      <PaginationDetails>
        Page {page} of {TOTAL}
      </PaginationDetails>
      <div className="flex gap-xl">
        <PaginationPrevious variant="button" disabled={page === 1} onClick={() => setPage(page - 1)} />
        <PaginationNext variant="button" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
      </div>
    </Pagination>
  )
}

/** Pagination compact: numbers (có First, Last) và range. */
export function CompactExample() {
  const [page, setPage] = React.useState(1)
  const [start, setStart] = React.useState(0)
  return (
    <div className="flex flex-col items-start gap-3xl">
      <Pagination size="2xs" aria-label="Pagination (gọn, số trang)" className="gap-md">
        <PaginationFirst disabled={page === 1} onClick={() => setPage(1)} />
        <PaginationPrevious variant="icon" disabled={page === 1} onClick={() => setPage(page - 1)} />
        <Pages page={page} setPage={setPage} />
        <PaginationNext variant="icon" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
        <PaginationLast disabled={page === TOTAL} onClick={() => setPage(TOTAL)} />
      </Pagination>
      <Pagination size="2xs" aria-label="Pagination (gọn, phạm vi)" className="gap-md">
        <PaginationDetails>
          {start + 1}–{start + 50} of 100
        </PaginationDetails>
        <PaginationPrevious variant="icon" disabled={start === 0} onClick={() => setStart(start - 50)} />
        <PaginationNext variant="icon" disabled={start === 50} onClick={() => setStart(start + 50)} />
      </Pagination>
    </div>
  )
}
