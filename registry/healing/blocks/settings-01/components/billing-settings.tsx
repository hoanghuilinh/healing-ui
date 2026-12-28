"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowRotateAnticlockwiseIcon from "@healing-icons/react/outline/arrow-rotate-anticlockwise"
import CheckIcon from "@healing-icons/react/outline/check"
import LayoutTopIcon from "@healing-icons/react/outline/layout-top"
import UsersIcon from "@healing-icons/react/outline/users"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { SettingsRow as Row } from "@/registry/healing/blocks/settings-01/components/settings-row"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"
import { SectionHeader } from "@/registry/healing/ui/page-header"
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
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/healing/ui/table"
import { PaymentMethodIcon } from "@/registry/healing/ui/payment-method-icon"

// Nội dung tab Billing của block settings-01 (Figma Settings page type billing): Section header có Upgrade plan; hàng Current
// plan là hai ChoiceCard stacked (Figma Radio card icon-card: giá Display md, Badge Current plan); hàng Payment method là hai
// ChoiceCard có logo thẻ (Figma payment-icon) và hàng link Default, Edit; Billing history là bảng hoá đơn có Pagination.

const PLANS = [
  { value: "basic", title: "Basic plan", price: "$10", hint: "Up to 10 users, 20 GB storage and basic reporting.", Icon: LayoutTopIcon },
  { value: "business", title: "Business plan", price: "$20", hint: "Up to 50 users, 100 GB storage and advanced reporting.", Icon: UsersIcon },
]

const CARDS = [
  { value: "card", title: "Card ending in 1234", hint: "Expires 06/2028" },
  { value: "card-dark", title: "Card ending in 8899", hint: "Expires 11/2027" },
] as const

type Status = "paid" | "refunded" | "failed"

const STATUS: Record<Status, { label: string; color: "success" | "gray" | "error"; icon: React.ReactNode }> = {
  paid: { label: "Paid", color: "success", icon: <CheckIcon /> },
  refunded: { label: "Refunded", color: "gray", icon: <ArrowRotateAnticlockwiseIcon /> },
  failed: { label: "Failed", color: "error", icon: <XmarkIcon /> },
}

/** Dữ liệu mẫu: một hoá đơn đã hoàn tiền, một hoá đơn lỗi. */
const statusAt = (i: number): Status => (i === 4 ? "refunded" : i === 6 ? "failed" : "paid")
const MONTHS = ["Nov", "Oct", "Sep", "Aug", "Jul", "Jun", "May", "Apr", "Mar", "Feb"]
const INVOICES = MONTHS.map((m, i) => ({
  id: `INV-2026-${String(11 - i).padStart(2, "0")}`,
  date: `${m} 1, 2026`,
  status: statusAt(i),
  amount: "$10.00",
}))

const TOTAL = 10

export function BillingSettings() {
  const [card, setCard] = React.useState<string>("card")
  const [selected, setSelected] = React.useState<string[]>([])
  const [page, setPage] = React.useState(1)
  const all = selected.length === INVOICES.length
  const pages: (number | null)[] = page <= 3 || page >= TOTAL - 2 ? [1, 2, 3, null, 8, 9, 10] : [1, null, page - 1, page, page + 1, null, TOTAL]

  return (
    <div className="flex flex-col gap-4xl">
      <SectionHeader
        size="md"
        title="Billing"
        description="Manage your plan, payment method and invoices."
        divider
        actions={<Button size="sm">Upgrade plan</Button>}
      />
      <Row id="plan" title="Current plan" description="You can upgrade or downgrade at any time.">
        <RadioGroup aria-labelledby="plan-title" defaultValue="basic" className="grid grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] gap-2xl">
          {PLANS.map((p) => (
            <ChoiceCard
              key={p.value}
              layout="stacked"
              control={<RadioGroupItem value={p.value} />}
              icon={
                <FeaturedIcon size="md" type="modern" color="gray">
                  <p.Icon />
                </FeaturedIcon>
              }
              title={p.title}
              badge={
                p.value === "basic" ? (
                  <Badge type="modern" size="md" color="success" dot>
                    Current plan
                  </Badge>
                ) : undefined
              }
              description={
                <span className="flex flex-col gap-md">
                  <span className="flex items-end gap-xs">
                    <span className="text-display-md font-semibold text-primary">{p.price}</span>
                    <span className="pb-xs whitespace-nowrap">per month</span>
                  </span>
                  <span>{p.hint}</span>
                </span>
              }
            />
          ))}
        </RadioGroup>
      </Row>
      <hr className="border-secondary" />
      <Row id="payment" title="Payment method" description="Charges go to the default card.">
        <RadioGroup aria-labelledby="payment-title" value={card} onValueChange={(v) => setCard(String(v))} className="gap-xl">
          {CARDS.map((c) => (
            <ChoiceCard
              key={c.value}
              control={<RadioGroupItem value={c.value} />}
              controlPosition="end"
              icon={<PaymentMethodIcon method={c.value} size="md" />}
              title={c.title}
              description={c.hint}
            >
              <span className="flex gap-xl">
                {card === c.value ? (
                  <Link hierarchy="gray">Default</Link>
                ) : (
                  <Link hierarchy="gray" onClick={() => setCard(c.value)}>
                    Set as default
                  </Link>
                )}
                <Link aria-label={`Edit ${c.title}`}>Edit</Link>
              </span>
            </ChoiceCard>
          ))}
        </RadioGroup>
      </Row>
      <hr className="border-secondary" />
      <section aria-labelledby="history-title" className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-xxs">
          <h3 id="history-title" className="text-md font-semibold text-primary">
            Billing history
          </h3>
          <p className="text-sm text-tertiary">Download invoices for your records.</p>
        </div>
        <div className="overflow-hidden rounded-xl bg-primary shadow-xs inset-ring inset-ring-(--color-border-secondary) print:w-fit print:min-w-full print:overflow-visible">
          <Table framed={false} aria-labelledby="history-title">
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Checkbox
                    aria-label="Select all invoices"
                    checked={all}
                    indeterminate={selected.length > 0 && !all}
                    onCheckedChange={(v) => setSelected(v ? INVOICES.map((i) => i.id) : [])}
                  />
                </TableHead>
                <TableHead className="w-40" aria-sort="descending">
                  <span className="inline-flex items-center gap-xs">
                    Invoice
                    <ArrowDownIcon aria-hidden="true" className="size-3" />
                  </span>
                </TableHead>
                <TableHead className="w-44">Billing date</TableHead>
                <TableHead className="w-44">Status</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="w-24">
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
                        aria-label={`Select ${inv.id}`}
                        checked={on}
                        onCheckedChange={(v) => setSelected((cur) => (v ? [...cur, inv.id] : cur.filter((x) => x !== inv.id)))}
                      />
                    </TableCell>
                    <TableCell rowHeader className="font-medium whitespace-nowrap">{inv.id}</TableCell>
                    <TableCell className="whitespace-nowrap text-tertiary">{inv.date}</TableCell>
                    <TableCell>
                      <Badge type="outline-pill" size="sm" color={s.color} iconLeading={s.icon}>
                        {s.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-tertiary tabular-nums">{inv.amount}</TableCell>
                    <TableCell className="text-end">
                      <Button hierarchy="tertiary" size="2xs" aria-label={`Delete ${inv.id}`}>
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
          <Pagination aria-label="Billing history pages" className="w-full justify-between border-t border-secondary px-2xl pt-xl pb-2xl tablet:px-4xl">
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
        </div>
      </section>
    </div>
  )
}
