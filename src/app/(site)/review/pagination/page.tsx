"use client"

import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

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
  type PaginationItemStyle,
  type PaginationShape,
  type PaginationSize,
} from "@/registry/healing/ui/pagination"
import { Select, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"
import { Separator } from "@/registry/healing/ui/separator"
import { cn } from "@/registry/healing/lib/utils"

import spec from "../../../../../scripts/review/pagination.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/pagination.json.
type V = Record<string, string>
const PAGES: (number | null)[] = [1, 2, 3, null, 8, 9, 10]
const noop = () => {}

// Ép trạng thái để chụp (hover, focus không ép được bằng chuột trong ảnh tĩnh).
const STATE: Record<string, string> = {
  hover: "bg-primary-hover text-secondary",
  focused: "shadow-focus-ring",
}

// Nền hover của ô hiện tại (code dùng aria-[current=page]:hover:…), ép bằng class để chụp.
const CURRENT_HOVER: Record<string, string> = {
  subtle: "",
  brand: "aria-[current=page]:bg-brand-solid-hover",
  neutral: "aria-[current=page]:bg-inverse-solid-hover",
}

function Pages() {
  return (
    <>
      {PAGES.map((p, i) => (
        <PaginationItem key={i}>
          {p == null ? (
            <PaginationEllipsis />
          ) : (
            <PaginationLink render={<button type="button" />} isActive={p === 1}>
              {p}
            </PaginationLink>
          )}
        </PaginationItem>
      ))}
    </>
  )
}

function Item({ v }: { v: V }) {
  return (
    <Pagination size={v.size as PaginationSize} itemStyle={v.style as PaginationItemStyle} shape={v.shape as PaginationShape} aria-label="Pagination item">
      <PaginationLink
        render={<button type="button" />}
        isActive={v.current === "true"}
        aria-disabled={v.state === "disabled" || undefined}
        className={v.state === "hover" && v.current === "true" ? CURRENT_HOVER[v.style] : STATE[v.state]}
      >
        1
      </PaginationLink>
    </Pagination>
  )
}

function Compact({ v }: { v: V }) {
  const size = v.size as PaginationSize
  return v.type === "numbers" ? (
    <Pagination size={size} aria-label="Compact" className="gap-md">
      <PaginationPrevious variant="icon" icon={<ChevronLeftIcon />} disabled />
      <PaginationContent>
        <Pages />
      </PaginationContent>
      <PaginationNext variant="icon" icon={<ChevronRightIcon />} onClick={noop} />
    </Pagination>
  ) : (
    <Pagination size={size} aria-label="Compact" className="gap-md">
      <PaginationDetails kind="range">1–50 of 100</PaginationDetails>
      <PaginationPrevious variant="icon" icon={<ChevronLeftIcon />} disabled />
      <PaginationNext variant="icon" icon={<ChevronRightIcon />} onClick={noop} />
    </Pagination>
  )
}

function ValueSelect({ value, className }: { value: string; className: string }) {
  return (
    <Select size="sm" items={{ [value]: value }} defaultValue={value}>
      <SelectTrigger aria-label="Rows per page" className={className}>
        <SelectValue />
      </SelectTrigger>
    </Select>
  )
}

function PageInput() {
  return <Input size="sm" aria-label="Page number" defaultValue="1" className="w-9 px-0 text-center" />
}

const PAGE = "w-[1216px] shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t pt-3xl"
const CARD = "w-[1216px] shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t pt-xl pr-4xl pb-2xl pl-4xl"

function Desktop({ type }: { type: string }) {
  const details = <PaginationDetails>Page 1 of 10</PaginationDetails>
  const numbers = (
    <PaginationContent>
      <Pages />
    </PaginationContent>
  )
  switch (type) {
    case "page-default":
      return (
        <Pagination className={PAGE}>
          <div className="flex flex-1">
            <PaginationPrevious onClick={noop} />
          </div>
          {numbers}
          <div className="flex flex-1 justify-end">
            <PaginationNext onClick={noop} />
          </div>
        </Pagination>
      )
    case "page-minimal-center-aligned":
    case "card-default":
      return (
        <Pagination className={type === "card-default" ? CARD : PAGE}>
          <div className="flex flex-1">
            <PaginationPrevious variant="button" disabled />
          </div>
          {numbers}
          <div className="flex flex-1 justify-end">
            <PaginationNext variant="button" onClick={noop} />
          </div>
        </Pagination>
      )
    case "card-minimal-left-aligned":
      return (
        <Pagination className={CARD}>
          <div className="flex flex-1 gap-xl">
            <PaginationPrevious variant="button" showIcon={false} disabled />
            <PaginationNext variant="button" showIcon={false} onClick={noop} />
          </div>
          <div className="flex items-center gap-xl">
            <ValueSelect value="Value" className="w-32" />
            {details}
          </div>
        </Pagination>
      )
    case "card-minimal-center-aligned":
      return (
        <Pagination className={CARD}>
          <div className="flex flex-1">
            <PaginationPrevious variant="button" showIcon={false} disabled />
          </div>
          <div className="flex items-center gap-xl">
            {details}
            <ValueSelect value="Value" className="w-32" />
          </div>
          <div className="flex flex-1 justify-end">
            <PaginationNext variant="button" showIcon={false} onClick={noop} />
          </div>
        </Pagination>
      )
    case "card-minimal-right-aligned":
      return (
        <Pagination className={CARD}>
          <div className="flex items-center gap-xl">
            {details}
            <ValueSelect value="Value" className="w-32" />
          </div>
          <div className="flex flex-1 justify-end gap-xl">
            <PaginationPrevious variant="button" showIcon={false} disabled />
            <PaginationNext variant="button" showIcon={false} onClick={noop} />
          </div>
        </Pagination>
      )
    case "card-advanced":
    case "card-advanced-center-aligned": {
      const center = type === "card-advanced-center-aligned"
      const nav = (
        <div className={cn("flex flex-1 items-center gap-2xl", center ? "justify-center" : "justify-end")}>
          <div className="flex gap-md">
            <PaginationFirst size="sm" disabled />
            <PaginationPrevious size="sm" variant="icon" icon={<ChevronLeftIcon />} disabled />
          </div>
          {numbers}
          <div className="flex gap-md">
            <PaginationNext size="sm" variant="icon" icon={<ChevronRightIcon />} onClick={noop} />
            <PaginationLast size="sm" onClick={noop} />
          </div>
        </div>
      )
      const page = (
        <div className={cn("flex items-center gap-md text-sm text-secondary", center && "flex-1")}>
          {center ? "Showing page" : "Page"}
          <PageInput />
          of 10
        </div>
      )
      const rows = (
        <div className={cn("flex items-center gap-md text-sm text-secondary", center && "flex-1 justify-end")}>
          Rows per page
          <ValueSelect value="10" className="w-16" />
        </div>
      )
      return center ? (
        <Pagination className={CARD}>
          {page}
          {nav}
          {rows}
        </Pagination>
      ) : (
        <Pagination className={CARD}>
          <div className="flex items-center gap-2xl">
            {page}
            <Separator orientation="vertical" className="-me-px h-4 self-center" />
            {rows}
          </div>
          {nav}
        </Pagination>
      )
    }
    default: {
      const right = type === "card-button-group-right-aligned"
      return (
        <Pagination className={cn(CARD, right && "justify-end")}>
          <PaginationContent variant="group">
            <PaginationItem>
              <PaginationPrevious variant="group" disabled />
            </PaginationItem>
            <Pages />
            <PaginationItem>
              <PaginationNext variant="group" onClick={noop} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )
    }
  }
}

function Mobile({ type }: { type: string }) {
  return (
    <Pagination
      className={cn(
        "justify-between shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t",
        type === "card-default" ? "w-[393px] px-2xl py-xl" : "w-[361px] pt-2xl"
      )}
    >
      <PaginationPrevious size="sm" variant="icon" icon={<ChevronLeftIcon />} disabled />
      <PaginationDetails>Page 1 of 10</PaginationDetails>
      <PaginationNext size="sm" variant="icon" onClick={noop} />
    </Pagination>
  )
}

export default function PaginationReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const vv = v as V
            if (r.id.startsWith("item")) return <Item key={i} v={vv} />
            if (r.id === "compact") return <Compact key={i} v={vv} />
            if (r.id === "mobile") return <Mobile key={i} type={vv.type} />
            return <Desktop key={i} type={vv.type} />
          })}
        </div>
      ))}
    </div>
  )
}
