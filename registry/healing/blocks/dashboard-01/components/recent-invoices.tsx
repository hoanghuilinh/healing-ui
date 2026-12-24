"use client"

import * as React from "react"
import {
  ArrowRotateAnticlockwiseIcon,
  CheckIcon,
  ChevronRightIcon,
  XmarkIcon,
} from "@healing-icons/react"

import {
  INVOICES,
  type Invoice,
  type InvoiceStatus,
} from "@/registry/healing/blocks/dashboard-01/components/invoices"
import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  List,
  ListGroup,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemValue,
} from "@/registry/healing/ui/list"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"

// Hoá đơn gần đây. Từ 768 là bảng (Figma Table example=sales trong Dashboard page): khung bo 12 viền và bóng xs; đầu bảng đệm 20 24;
// cột Invoice có ô chọn hàng và sắp xếp, Date, Status (Badge outline-pill có icon), Customer (Avatar lg, email), Amount canh phải, nút
// View; chân là Pagination kiểu thẻ. Dưới 768 là nhóm Cell năm hoá đơn mới nhất, bấm để mở.

const STATUS: Record<
  InvoiceStatus,
  { color: "success" | "gray" | "error"; icon: React.ReactNode }
> = {
  Paid: { color: "success", icon: <CheckIcon /> },
  Refunded: { color: "gray", icon: <ArrowRotateAnticlockwiseIcon /> },
  Cancelled: { color: "error", icon: <XmarkIcon /> },
}

const PAGE_SIZE = 10
const PAGES = Math.ceil(INVOICES.length / PAGE_SIZE)

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})
const fullDay = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" })

export function RecentInvoices() {
  return (
    <>
      <InvoiceTable className="max-tablet:hidden" />
      <InvoiceList className="tablet:hidden" />
    </>
  )
}

function InvoiceTable({ className }: { className?: string }) {
  const [selected, setSelected] = React.useState<readonly number[]>([])
  const [newestFirst, setNewestFirst] = React.useState(true)
  const [page, setPage] = React.useState(1)

  const sorted = newestFirst ? INVOICES : [...INVOICES].reverse()
  const rows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const ids = rows.map((invoice) => invoice.id)
  const picked = ids.filter((id) => selected.includes(id)).length
  const all = picked === ids.length

  const toggle = (list: readonly number[], on: boolean) =>
    setSelected([
      ...selected.filter((id) => !list.includes(id)),
      ...(on ? list : []),
    ])

  return (
    <section
      aria-labelledby="invoices-title"
      className={cn(
        "@container overflow-hidden rounded-xl bg-primary shadow-xs inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
    >
      <div className="flex items-start gap-2xl border-b border-secondary px-4xl py-3xl">
        <div className="flex min-w-0 flex-1 flex-col gap-xxs">
          <h2
            id="invoices-title"
            className="text-md font-semibold text-primary"
          >
            Recent invoices
          </h2>
          <p className="text-sm text-tertiary">
            Invoices issued in the last 60 days.
          </p>
        </div>
        <Button hierarchy="secondary" size="sm" render={<a href="#invoices" />}>
          View all
        </Button>
      </div>
      {/* Khung hẹp hơn 800 (máy tính bảng): thu đệm ô để đủ bảy cột, không phải cuộn ngang. */}
      <Table
        framed={false}
        aria-labelledby="invoices-title"
        className="@max-[800px]:[&_:is(th,td)]:px-md"
      >
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Select all invoices on this page"
                checked={all}
                indeterminate={picked > 0 && !all}
                onCheckedChange={(on) => toggle(ids, on)}
              />
            </TableHead>
            <TableHead
              className="w-35"
              sort={newestFirst ? "descending" : "ascending"}
              onSort={() => {
                setNewestFirst(!newestFirst)
                setPage(1)
              }}
            >
              Invoice
            </TableHead>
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
          {rows.map((invoice) => {
            const on = selected.includes(invoice.id)
            return (
              <TableRow key={invoice.id} selected={on}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select invoice #${invoice.id}`}
                    checked={on}
                    onCheckedChange={(value) => toggle([invoice.id], value)}
                  />
                </TableCell>
                <TableCell rowHeader className="font-medium">
                  #{invoice.id}
                </TableCell>
                <TableCell className="text-tertiary">
                  {fullDay.format(invoice.date)}
                </TableCell>
                <TableCell>
                  <Badge
                    type="outline-pill"
                    size="sm"
                    color={STATUS[invoice.status].color}
                    iconLeading={STATUS[invoice.status].icon}
                  >
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="flex items-center gap-md @[800px]:gap-xl">
                    <Avatar size="lg">
                      <AvatarFallback>{initials(invoice.name)}</AvatarFallback>
                    </Avatar>
                    <span className="flex flex-col">
                      <span className="font-medium text-primary">
                        {invoice.name}
                      </span>
                      <span className="text-tertiary">{invoice.email}</span>
                    </span>
                  </span>
                </TableCell>
                <TableCell className="text-right text-tertiary tabular-nums">
                  {money.format(invoice.amount)}
                </TableCell>
                <TableCell>
                  <Button
                    hierarchy="tertiary"
                    size="2xs"
                    render={<a href={`#invoice-${invoice.id}`} />}
                    aria-label={`View invoice #${invoice.id}`}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <Pagination
        aria-label="Invoices pages"
        className="w-full justify-between px-4xl pt-xl pb-2xl"
      >
        <PaginationPrevious
          variant="button"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        />
        <PaginationContent>
          {pageLinks(page).map((p, i) => (
            <PaginationItem key={p ?? `gap-${i}`}>
              {p == null ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  render={<button type="button" />}
                  isActive={p === page}
                  onClick={() => setPage(p)}
                  aria-label={`Page ${p}`}
                >
                  {p}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
        </PaginationContent>
        <PaginationNext
          variant="button"
          disabled={page === PAGES}
          onClick={() => setPage(page + 1)}
        />
      </Pagination>
    </section>
  )
}

/** Bảy ô: ba số đầu, ba số cuối; ở giữa thì trang hiện tại nằm giữa hai dấu lược. null là dấu lược. */
function pageLinks(page: number): (number | null)[] {
  return page <= 3 || page >= PAGES - 2
    ? [1, 2, 3, null, PAGES - 2, PAGES - 1, PAGES]
    : [1, null, page - 1, page, page + 1, null, PAGES]
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

/** Trạng thái và ngày nằm dưới tên: số tiền của hoá đơn hoàn hay huỷ không bị đọc nhầm thành đã thu. */
function InvoiceList({ className }: { className?: string }) {
  return (
    <ListGroup
      title={<h2 className="font-medium">Recent invoices</h2>}
      className={className}
    >
      <List size="cell">
        {INVOICES.slice(0, 5).map((invoice: Invoice) => (
          <ListItem
            key={invoice.id}
            render={<a href={`#invoice-${invoice.id}`} />}
          >
            <ListItemContent>
              <ListItemTitle>{invoice.name}</ListItemTitle>
              <ListItemDescription>
                {invoice.status}, {day.format(invoice.date)}
              </ListItemDescription>
            </ListItemContent>
            <ListItemValue>{money.format(invoice.amount)}</ListItemValue>
            <ListItemActions>
              <ChevronRightIcon aria-hidden />
            </ListItemActions>
          </ListItem>
        ))}
        <ListItem render={<a href="#invoices" />}>
          <ListItemContent>
            <ListItemTitle>View all invoices</ListItemTitle>
          </ListItemContent>
          <ListItemActions>
            <ChevronRightIcon aria-hidden />
          </ListItemActions>
        </ListItem>
      </List>
    </ListGroup>
  )
}
