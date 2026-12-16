"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ArrowLeftIcon, ArrowRightIcon, ChevronLeftToLineIcon, ChevronRightToLineIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Link } from "@/registry/healing/ui/link"

// Pagination theo Figma Pagination 1115:68622 (type page-*, card-*; shape; breakpoint; size), Pagination compact 18798:1694
// (numbers · range, size 2xs · xs · sm, showFirstLast) và Pagination item 18798:1320 (size, style, shape, current, state).
// docs/mapping/pagination.md, Claude tự duyệt theo CLAUDE.md A13 ngày 17/12/2026.
// Khung shadcn: Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext,
// PaginationEllipsis. Thêm PaginationFirst, PaginationLast, PaginationDetails; các type của Figma là cách ghép (docs).

type PaginationSize = "2xs" | "xs" | "sm"
type PaginationItemStyle = "subtle" | "brand" | "neutral"
type PaginationShape = "square" | "circle"

type Ctx = { size: PaginationSize; itemStyle: PaginationItemStyle; shape: PaginationShape }
const PaginationContext = React.createContext<Ctx>({ size: "xs", itemStyle: "subtle", shape: "square" })

type PaginationProps = React.ComponentProps<"nav"> & {
  /** Cỡ ô số và nút icon: 2xs (28) · xs (32, mặc định) · sm (36). Figma Pagination size sm dùng ô xs, md dùng ô sm. */
  size?: PaginationSize
  /** Màu ô trang hiện tại: subtle (bg-quaternary, mặc định) · brand (nền brand) · neutral (nền đen). */
  itemStyle?: PaginationItemStyle
  /** square (bo 8, mặc định) · circle. */
  shape?: PaginationShape
}

/** Phân trang: nav có tên "Pagination". Ghép thành thanh cuối trang, chân thẻ, bảng, hoặc bản gọn (xem docs). */
function Pagination({ size = "xs", itemStyle = "subtle", shape = "square", className, ...props }: PaginationProps) {
  const ctx = React.useMemo(() => ({ size, itemStyle, shape }), [size, itemStyle, shape])
  return (
    <PaginationContext.Provider value={ctx}>
      <nav aria-label="Pagination" data-slot="pagination" className={cn("flex items-center gap-xl", className)} {...props} />
    </PaginationContext.Provider>
  )
}

/** Danh sách ô số trang, khe 2. */
function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex items-center gap-xxs", className)} {...props} />
}

/** Một ô trong danh sách (li). */
function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

// Ô số: vuông theo chiều cao, rộng tối thiểu bằng cao (ôm 3 chữ số), padding ngang 4; chữ Medium text-quaternary.
const ITEM_SIZE: Record<PaginationSize, string> = {
  "2xs": "h-7 min-w-7 text-xs",
  xs: "h-8 min-w-8 text-sm",
  sm: "h-9 min-w-9 text-sm",
}
const CURRENT: Record<PaginationItemStyle, string> = {
  subtle: "aria-[current=page]:bg-quaternary aria-[current=page]:text-primary",
  brand:
    "aria-[current=page]:bg-brand-solid aria-[current=page]:text-on-brand-solid aria-[current=page]:shadow-xs",
  neutral: "aria-[current=page]:bg-inverse-solid aria-[current=page]:text-primary-on-inverse",
}

type PaginationLinkProps = useRender.ComponentProps<"a"> & {
  /** Trang đang xem: aria-current="page", nền theo itemStyle, chữ Semibold. */
  isActive?: boolean
}

/** Ô số trang: liên kết (href) hoặc nút qua render. Tên đọc là số; thêm aria-label "Page N" nếu cần rõ hơn. */
function PaginationLink({ isActive = false, className, render, ...props }: PaginationLinkProps) {
  const { size, itemStyle, shape } = React.useContext(PaginationContext)
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...({ "data-slot": "pagination-link", "data-active": isActive ? "true" : undefined } as object),
        "aria-current": isActive ? "page" : undefined,
        className: cn(
          "inline-flex cursor-pointer items-center justify-center px-xs font-medium text-quaternary tabular-nums outline-none select-none",
          "transition-colors duration-100 motion-reduce:transition-none",
          "hover:bg-primary-hover hover:text-secondary focus-visible:shadow-focus-ring",
          "aria-[current=page]:font-semibold",
          "aria-disabled:pointer-events-none aria-disabled:text-disabled",
          shape === "circle" ? "rounded-full" : "rounded-md",
          ITEM_SIZE[size],
          CURRENT[itemStyle],
          className
        ),
      },
      props
    ),
  })
}

/** Dấu … thay các trang bị lược: chữ thường, aria-hidden; trình đọc nghe "More pages". */
function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(PaginationContext)
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn("inline-flex items-center justify-center font-medium text-quaternary", ITEM_SIZE[size], className)}
      {...props}
    >
      <span aria-hidden="true">…</span>
      <span className="sr-only">More pages</span>
    </span>
  )
}

type PaginationStepProps = {
  /** link: Link gray có mũi tên (thanh cuối trang) · button: Button secondary sm (chân thẻ, bảng) · icon: Icon button secondary (mobile, bản gọn). */
  variant?: "link" | "button" | "icon"
  /** Có href là liên kết; không có là nút (dùng onClick). */
  href?: string
  onClick?: React.MouseEventHandler<HTMLElement>
  /** Khoá ở trang đầu (Previous, First) hoặc trang cuối (Next, Last). */
  disabled?: boolean
  /** Chữ hiện (link, button). Mặc định Previous, Next. */
  children?: React.ReactNode
  /** Tên đọc của nút icon. */
  label?: string
  className?: string
}

function Step({
  dir,
  variant = "link",
  href,
  onClick,
  disabled,
  children,
  label,
  className,
  slot,
  icon,
  defaultText,
  defaultLabel,
}: PaginationStepProps & { dir: "prev" | "next"; slot: string; icon: React.ReactNode; defaultText: string; defaultLabel: string }) {
  const { size } = React.useContext(PaginationContext)
  const anchor = href != null && !disabled ? <a href={href} /> : undefined
  if (variant === "icon") {
    return (
      <IconButton
        data-slot={slot}
        hierarchy="secondary"
        size={size}
        icon={icon}
        accessibleLabel={label ?? defaultLabel}
        render={anchor}
        nativeButton={anchor == null}
        disabled={disabled}
        onClick={onClick}
        className={className}
      />
    )
  }
  if (variant === "button") {
    return (
      <Button
        data-slot={slot}
        hierarchy="secondary"
        size="sm"
        iconLeading={dir === "prev" ? icon : undefined}
        iconTrailing={dir === "next" ? icon : undefined}
        render={anchor}
        nativeButton={anchor == null}
        disabled={disabled}
        onClick={onClick}
        className={className}
      >
        {children ?? defaultText}
      </Button>
    )
  }
  return (
    <Link
      data-slot={slot}
      hierarchy="gray"
      size="sm"
      href={href}
      disabled={disabled}
      onClick={onClick}
      iconLeading={dir === "prev" ? icon : undefined}
      iconTrailing={dir === "next" ? icon : undefined}
      className={cn("no-underline hover:underline", className)}
    >
      {children ?? defaultText}
    </Link>
  )
}

/** Về trang trước. Ở trang đầu đặt disabled. */
function PaginationPrevious(props: PaginationStepProps) {
  return (
    <Step dir="prev" slot="pagination-previous" icon={<ArrowLeftIcon />} defaultText="Previous" defaultLabel="Previous page" {...props} />
  )
}

/** Sang trang sau. Ở trang cuối đặt disabled. */
function PaginationNext(props: PaginationStepProps) {
  return <Step dir="next" slot="pagination-next" icon={<ArrowRightIcon />} defaultText="Next" defaultLabel="Next page" {...props} />
}

type PaginationEdgeProps = Omit<PaginationStepProps, "variant" | "children">

/** Về trang đầu (Figma showFirstLast): Icon button. */
function PaginationFirst(props: PaginationEdgeProps) {
  return (
    <Step dir="prev" variant="icon" slot="pagination-first" icon={<ChevronLeftToLineIcon />} defaultText="" defaultLabel="First page" {...props} />
  )
}

/** Tới trang cuối (Figma showFirstLast): Icon button. */
function PaginationLast(props: PaginationEdgeProps) {
  return (
    <Step dir="next" variant="icon" slot="pagination-last" icon={<ChevronRightToLineIcon />} defaultText="" defaultLabel="Last page" {...props} />
  )
}

/**
 * Chữ vị trí: "Page 1 of 10" (Text sm Medium) hoặc phạm vi "1–50 of 100" của bản gọn (Text xs, size 2xs).
 * aria-live polite để đọc lại khi đổi trang.
 */
function PaginationDetails({ className, ...props }: React.ComponentProps<"p">) {
  const { size } = React.useContext(PaginationContext)
  return (
    <p
      data-slot="pagination-details"
      aria-live="polite"
      className={cn("text-secondary tabular-nums", size === "2xs" ? "text-xs" : "text-sm font-medium", className)}
      {...props}
    />
  )
}

export {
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
}
export type { PaginationItemStyle, PaginationLinkProps, PaginationProps, PaginationShape, PaginationSize, PaginationStepProps }
