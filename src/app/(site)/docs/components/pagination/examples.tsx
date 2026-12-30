"use client"

import * as React from "react"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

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
import { cn } from "@/registry/healing/lib/utils"
import { Input } from "@/registry/healing/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"
import { Separator } from "@/registry/healing/ui/separator"

const TOTAL = 10

/** Trang hiển thị: đầu, cuối, trang hiện tại và hai bên; chỗ lược là null (dấu …). */
function pagesFor(current: number, total = TOTAL): (number | null)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, null, total - 2, total - 1, total]
  if (current >= total - 2) return [1, 2, 3, null, total - 2, total - 1, total]
  return [1, null, current - 1, current, current + 1, null, total]
}

function Pages({ page, setPage, className }: { page: number; setPage: (p: number) => void; className?: string }) {
  return (
    <PaginationContent className={className}>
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

/** Figma type card-default: chân thẻ, bảng; Button secondary. Dưới 768 px: nút icon sm và "Page 1 of 10" như Figma mobile. */
export function CardExample() {
  const [page, setPage] = React.useState(4)
  return (
    <Pagination aria-label="Pagination (thẻ)" className="w-full justify-between">
      <PaginationPrevious className="hidden tablet:inline-flex" variant="button" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <PaginationPrevious className="tablet:hidden" size="sm" variant="icon" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <div className="hidden tablet:block">
        <Pages page={page} setPage={setPage} />
      </div>
      <PaginationDetails className="tablet:hidden">
        Page {page} of {TOTAL}
      </PaginationDetails>
      <PaginationNext className="hidden tablet:inline-flex" variant="button" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
      <PaginationNext className="tablet:hidden" size="sm" variant="icon" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
    </Pagination>
  )
}

/** Figma type card-minimal-right-aligned: chữ vị trí trái, hai nút phải. Dưới 768 px: nút icon hai bên như Figma mobile. */
export function MinimalExample() {
  const [page, setPage] = React.useState(1)
  return (
    <Pagination aria-label="Pagination (gọn trong thẻ)" className="w-full justify-between">
      <PaginationPrevious className="tablet:hidden" size="sm" variant="icon" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <PaginationDetails>
        Page {page} of {TOTAL}
      </PaginationDetails>
      <PaginationNext className="tablet:hidden" size="sm" variant="icon" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
      <div className="hidden gap-xl tablet:flex">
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
        <PaginationPrevious variant="icon" icon={<ChevronLeftIcon className="rtl:-scale-x-100" />} disabled={page === 1} onClick={() => setPage(page - 1)} />
        <PaginationDetails className="tablet:hidden">
          Page {page} of {TOTAL}
        </PaginationDetails>
        <Pages className="hidden tablet:flex" page={page} setPage={setPage} />
        <PaginationNext variant="icon" icon={<ChevronRightIcon className="rtl:-scale-x-100" />} disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
        <PaginationLast disabled={page === TOTAL} onClick={() => setPage(TOTAL)} />
      </Pagination>
      <Pagination size="2xs" aria-label="Pagination (gọn, phạm vi)" className="gap-md">
        <PaginationDetails kind="range">
          {start + 1}–{start + 50} of 100
        </PaginationDetails>
        <PaginationPrevious variant="icon" icon={<ChevronLeftIcon className="rtl:-scale-x-100" />} disabled={start === 0} onClick={() => setStart(start - 50)} />
        <PaginationNext variant="icon" icon={<ChevronRightIcon className="rtl:-scale-x-100" />} disabled={start === 50} onClick={() => setStart(start + 50)} />
      </Pagination>
    </div>
  )
}

const ROWS = { "10": "10", "20": "20", "50": "50" }

/** Figma type card-advanced: ô nhập trang, chọn số dòng; First, Previous, số, Next, Last. Ô số xs (32), nút icon sm (36). Dưới 768 px chỉ còn bốn nút và "Page 1 of 10" như Figma mobile. */
export function AdvancedExample() {
  const [page, setPage] = React.useState(1)
  const [draft, setDraft] = React.useState("1")
  const go = (p: number) => {
    const n = Math.min(TOTAL, Math.max(1, p))
    setPage(n)
    setDraft(String(n))
  }
  return (
    <Pagination aria-label="Pagination (nâng cao)" className="w-full flex-wrap justify-between gap-y-xl">
      <div className="hidden items-center gap-2xl text-sm text-secondary tablet:flex">
        <label className="flex items-center gap-md">
          Page
          <Input
            size="sm"
            inputMode="numeric"
            aria-label="Page number"
            value={draft}
            onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, ""))}
            onBlur={() => go(Number(draft) || page)}
            onKeyDown={(e) => {
              if (e.key === "Enter") go(Number(draft) || page)
            }}
            className="w-9 px-0 text-center"
          />
          of {TOTAL}
        </label>
        <Separator orientation="vertical" className="-me-px h-4 self-center" />
        <div className="flex items-center gap-md">
          <span id="rows-label">Rows per page</span>
          <Select size="sm" items={ROWS} defaultValue="10">
            <SelectTrigger aria-labelledby="rows-label" className="w-17">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(ROWS).map((v) => (
                <SelectItem key={v} value={v}>
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-2xl tablet:w-auto">
        <div className="flex gap-md">
          <PaginationFirst size="sm" disabled={page === 1} onClick={() => go(1)} />
          <PaginationPrevious size="sm" variant="icon" icon={<ChevronLeftIcon className="rtl:-scale-x-100" />} disabled={page === 1} onClick={() => go(page - 1)} />
        </div>
        <PaginationDetails className="tablet:hidden">
          Page {page} of {TOTAL}
        </PaginationDetails>
        <div className="hidden tablet:block">
          <Pages page={page} setPage={go} />
        </div>
        <div className="flex gap-md">
          <PaginationNext size="sm" variant="icon" icon={<ChevronRightIcon className="rtl:-scale-x-100" />} disabled={page === TOTAL} onClick={() => go(page + 1)} />
          <PaginationLast size="sm" disabled={page === TOTAL} onClick={() => go(TOTAL)} />
        </div>
      </div>
    </Pagination>
  )
}

/** Figma type card-button-group: mọi ô liền nhau trong một khung viền (PaginationContent variant="group"). Dưới 768 px: icon và "Page 1 of 10". */
export function GroupExample({ align = "end" }: { align?: "start" | "end" }) {
  const [page, setPage] = React.useState(1)
  return (
    <Pagination aria-label={align === "end" ? "Pagination (nhóm nút)" : "Pagination (nhóm nút, canh trái)"} className={cn("w-full max-tablet:justify-between", align === "end" && "justify-end")}>
      <PaginationPrevious className="tablet:hidden" size="sm" variant="icon" disabled={page === 1} onClick={() => setPage(page - 1)} />
      <PaginationDetails className="tablet:hidden">
        Page {page} of {TOTAL}
      </PaginationDetails>
      <PaginationNext className="tablet:hidden" size="sm" variant="icon" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
      <PaginationContent variant="group" className="hidden tablet:flex">
        <PaginationItem>
          <PaginationPrevious variant="group" disabled={page === 1} onClick={() => setPage(page - 1)} />
        </PaginationItem>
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
        <PaginationItem>
          <PaginationNext variant="group" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
