"use client"

import * as React from "react"
import { ArrowRotateAnticlockwiseIcon, CheckIcon, XmarkIcon } from "@healing-icons/react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Pagination,
  PaginationContent,
  PaginationDetails,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/healing/ui/table"

// Bảng hoá đơn của block dashboard-01 (Figma Table example=sales trong Dashboard page overview): khung bo 12 viền và bóng xs;
// đầu bảng (Text md Semibold, mô tả, nút View all) đệm 20 24, kẻ dưới; cột Invoice có checkbox chọn hàng, Date, Status (Badge
// outline-pill sm có icon), Customer (Avatar lg và email), Amount canh phải, nút View; chân là Pagination kiểu thẻ.

type Status = "paid" | "refunded" | "cancelled"

const STATUS: Record<Status, { label: string; color: "success" | "gray" | "error"; icon: React.ReactNode }> = {
  paid: { label: "Paid", color: "success", icon: <CheckIcon /> },
  refunded: { label: "Refunded", color: "gray", icon: <ArrowRotateAnticlockwiseIcon /> },
  cancelled: { label: "Cancelled", color: "error", icon: <XmarkIcon /> },
}

const INVOICES: { id: string; date: string; status: Status; name: string; email: string; amount: string }[] = [
  { id: "3066", date: "Jan 6, 2026", status: "paid", name: "Phoenix Baker", email: "phoenix@example.com", amount: "$1,240.00" },
  { id: "3065", date: "Jan 6, 2026", status: "paid", name: "Lana Steiner", email: "lana@example.com", amount: "$320.50" },
  { id: "3064", date: "Jan 5, 2026", status: "paid", name: "Demi Wilkinson", email: "demi@example.com", amount: "$89.99" },
  { id: "3063", date: "Jan 5, 2026", status: "paid", name: "Candice Wu", email: "candice@example.com", amount: "$2,410.00" },
  { id: "3062", date: "Jan 4, 2026", status: "refunded", name: "Natali Craig", email: "natali@example.com", amount: "$45.00" },
  { id: "3061", date: "Jan 4, 2026", status: "paid", name: "Drew Cano", email: "drew@example.com", amount: "$760.25" },
  { id: "3060", date: "Jan 3, 2026", status: "cancelled", name: "Orlando Diggs", email: "orlando@example.com", amount: "$128.00" },
  { id: "3059", date: "Jan 3, 2026", status: "paid", name: "Andi Lane", email: "andi@example.com", amount: "$310.40" },
]

const TOTAL = 10

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
}

export function RecentInvoices() {
  const [selected, setSelected] = React.useState<string[]>([])
  const [page, setPage] = React.useState(1)
  const all = selected.length === INVOICES.length
  const some = selected.length > 0 && !all
  const pages: (number | null)[] = page <= 3 || page >= TOTAL - 2 ? [1, 2, 3, null, 8, 9, 10] : [1, null, page - 1, page, page + 1, null, TOTAL]

  return (
    <section aria-labelledby="invoices-title" className="overflow-hidden rounded-xl bg-primary shadow-xs inset-ring inset-ring-(--color-border-secondary)">
      <div className="flex flex-wrap items-start gap-2xl border-b border-secondary px-2xl py-3xl tablet:px-4xl">
        <div className="flex min-w-0 flex-1 flex-col gap-xxs">
          <h2 id="invoices-title" className="text-md font-semibold text-primary">
            Recent invoices
          </h2>
          <p className="text-sm text-tertiary">Invoices issued in the last 7 days.</p>
        </div>
        <Button hierarchy="secondary" size="sm" render={<a href="#invoices" />}>
          View all
        </Button>
      </div>
      <Table framed={false} aria-labelledby="invoices-title">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Select all invoices"
                checked={all}
                indeterminate={some}
                onCheckedChange={(v) => setSelected(v ? INVOICES.map((i) => i.id) : [])}
              />
            </TableHead>
            <TableHead className="w-35">Invoice</TableHead>
            <TableHead className="w-44">Date</TableHead>
            <TableHead className="w-44">Status</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead className="w-55 text-right">Amount</TableHead>
            <TableHead className="w-20">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.map((inv) => {
            const on = selected.includes(inv.id)
            const s = STATUS[inv.status]
            return (
              <TableRow key={inv.id} selected={on}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select invoice #${inv.id}`}
                    checked={on}
                    onCheckedChange={(v) => setSelected((cur) => (v ? [...cur, inv.id] : cur.filter((x) => x !== inv.id)))}
                  />
                </TableCell>
                <TableCell className="font-medium">#{inv.id}</TableCell>
                <TableCell className="whitespace-nowrap text-tertiary">{inv.date}</TableCell>
                <TableCell>
                  <Badge type="outline-pill" size="sm" color={s.color} iconLeading={s.icon}>
                    {s.label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="flex items-center gap-xl">
                    <Avatar size="lg">
                      <AvatarFallback>{initials(inv.name)}</AvatarFallback>
                    </Avatar>
                    <span className="flex flex-col">
                      <span className="font-medium text-primary">{inv.name}</span>
                      <span className="text-tertiary">{inv.email}</span>
                    </span>
                  </span>
                </TableCell>
                <TableCell className="text-right text-tertiary tabular-nums">{inv.amount}</TableCell>
                <TableCell>
                  <Button hierarchy="tertiary" size="2xs" aria-label={`View invoice #${inv.id}`}>
                    View
                  </Button>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <Pagination aria-label="Invoices pages" className="w-full justify-between border-t border-secondary px-2xl pt-xl pb-2xl tablet:px-4xl">
        <PaginationPrevious className="hidden tablet:inline-flex" variant="button" disabled={page === 1} onClick={() => setPage(page - 1)} />
        <PaginationPrevious className="tablet:hidden" size="sm" variant="icon" disabled={page === 1} onClick={() => setPage(page - 1)} />
        <PaginationContent className="hidden tablet:flex">
          {pages.map((p, i) => (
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
        <PaginationDetails className="tablet:hidden">
          Page {page} of {TOTAL}
        </PaginationDetails>
        <PaginationNext className="hidden tablet:inline-flex" variant="button" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
        <PaginationNext className="tablet:hidden" size="sm" variant="icon" disabled={page === TOTAL} onClick={() => setPage(page + 1)} />
      </Pagination>
    </section>
  )
}
