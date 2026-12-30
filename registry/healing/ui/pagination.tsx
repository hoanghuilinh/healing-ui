"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import DoubleChevronLeftIcon from "@healing-icons/react/outline/double-chevron-left"
import DoubleChevronRightIcon from "@healing-icons/react/outline/double-chevron-right"

import {
  asWritten,
  ONE_LINE,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Link } from "@/registry/healing/ui/link"

// Pagination theo Figma Pagination 1115:68622 (type page-*, card-*; shape; breakpoint; size), Pagination compact 18798:1694
// (numbers · range, size 2xs · xs · sm, showFirstLast) và Pagination item 18798:1320 (size, style, shape, current, state).
// docs/mapping/pagination.md.
// Khung shadcn: Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext,
// PaginationEllipsis. Thêm PaginationFirst, PaginationLast, PaginationDetails; các type của Figma là cách ghép (docs).

const LABELS = {
  nav: "Pagination",
  more: "More pages",
  previous: "Previous",
  next: "Next",
  previousPage: "Previous page",
  nextPage: "Next page",
  firstPage: "First page",
  lastPage: "Last page",
}

type PaginationSize = "2xs" | "xs" | "sm"
type PaginationItemStyle = "subtle" | "brand" | "neutral"
type PaginationShape = "square" | "circle"

type Ctx = { size: PaginationSize; itemStyle: PaginationItemStyle; shape: PaginationShape }
const PaginationContext = React.createContext<Ctx>({ size: "xs", itemStyle: "subtle", shape: "square" })
// PaginationContent variant="group" (Figma card-button-group): ô liền nhau trong một khung viền, kẻ dọc giữa các ô.
const GroupContext = React.createContext(false)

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
  const labels = useLabels("pagination", LABELS)
  const ctx = React.useMemo(() => ({ size, itemStyle, shape }), [size, itemStyle, shape])
  return (
    <PaginationContext.Provider value={ctx}>
      <nav aria-label={labels.nav} data-slot="pagination" className={cn("flex items-center gap-xl", className)} {...props} />
    </PaginationContext.Provider>
  )
}

type PaginationContentProps = React.ComponentProps<"ul"> & {
  /**
   * default: ô số rời, khe 2 · group: Figma card-button-group, mọi ô (cả Previous, Next) liền nhau trong khung viền bo 8,
   * cao 36, kẻ dọc giữa các ô; đặt Previous, Next trong PaginationItem với variant="group".
   */
  variant?: "default" | "group"
}

/** Danh sách ô số trang, khe 2 (hoặc liền nhau khi variant="group"). */
function PaginationContent({ variant = "default", className, ...props }: PaginationContentProps) {
  const group = variant === "group"
  return (
    <GroupContext.Provider value={group}>
      <ul
        data-slot="pagination-content"
        data-variant={variant}
        className={cn(
          "flex items-center",
          group
            ? [
                // Viền khung vẽ phía trong, đè lên nền các ô (Figma stroke inside); ô đầu, ô cuối bo theo khung.
                "relative max-w-full rounded-md after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-md after:inset-ring after:inset-ring-(--color-border-primary) [&>li:first-child>*]:rounded-s-md [&>li:last-child>*]:rounded-e-md",
                // Khung hẹp (như SHARE_ROW): ô Previous, Next nào chữ dài thì hẹp lại, ô số giữ nguyên.
                "[&>li:has(>[data-slot=pagination-previous],>[data-slot=pagination-next])]:max-w-max [&>li:has(>[data-slot=pagination-previous],>[data-slot=pagination-next])]:min-w-0 [&>li:has(>[data-slot=pagination-previous],>[data-slot=pagination-next])]:flex-1",
              ]
            : "gap-xxs",
          className
        )}
        {...props}
      />
    </GroupContext.Provider>
  )
}

// Ô trong khung group: cao 36, kẻ phải 1 (vẽ phía trong), nền bg-primary, hover bg-primary-hover; focus nổi lên trên các ô bên cạnh.
const GROUP_CELL =
  "relative h-9 bg-primary shadow-[inset_-1px_0_0_var(--color-border-primary)] rtl:shadow-[inset_1px_0_0_var(--color-border-primary)] forced-colors:border-e outline-none hover:bg-primary-hover focus-visible:z-10 focus-visible:shadow-focus-ring"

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
// Ô trang hiện tại.
const CURRENT: Record<PaginationItemStyle, string> = {
  subtle: "bg-quaternary text-primary hover:bg-quaternary hover:text-primary forced-highlight",
  // Nền brand như Button primary: viền gradient vẽ bằng ::before, bóng skeuomorphic.
  brand: cn(
    "relative isolate bg-brand-solid text-on-brand-solid hover:bg-brand-solid-hover hover:text-on-brand-solid forced-highlight",
    "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
    "before:bg-(image:--gradient-skeuomorphic-border) before:p-xxs",
    RIM,
    RIM_GRADIENT
  ),
  neutral: "bg-inverse-solid text-primary-on-inverse hover:bg-inverse-solid-hover hover:text-primary-on-inverse forced-highlight",
}

type PaginationLinkProps = useRender.ComponentProps<"a"> & {
  /** Trang đang xem: aria-current="page", nền theo itemStyle, chữ Semibold. */
  isActive?: boolean
}

/** Ô số trang: liên kết (href) hoặc nút qua render. Tên đọc là số; thêm aria-label "Page N" nếu cần rõ hơn. */
function PaginationLink({ isActive = false, className, render, ...props }: PaginationLinkProps) {
  const { size, itemStyle, shape } = React.useContext(PaginationContext)
  const group = React.useContext(GroupContext)
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...({ "data-slot": "pagination-link", "data-active": isActive ? "true" : undefined } as object),
        "aria-current": isActive ? "page" : undefined,
        className: group
          ? cn(
              GROUP_CELL,
              "inline-flex min-w-9 cursor-pointer items-center justify-center px-md text-sm font-medium text-quaternary tabular-nums select-none",
              "transition-colors duration-100 motion-reduce:transition-none hover:text-secondary-hover",
              "aria-[current=page]:bg-quaternary aria-[current=page]:font-semibold aria-[current=page]:text-primary aria-[current=page]:forced-highlight",
              "aria-disabled:pointer-events-none aria-disabled:text-disabled",
              className
            )
          : cn(
          "inline-flex cursor-pointer items-center justify-center px-xs font-medium text-quaternary tabular-nums outline-none select-none",
          "transition-colors duration-100 motion-reduce:transition-none",
          "hover:bg-primary-hover hover:text-secondary focus-visible:shadow-focus-ring",
          "aria-disabled:pointer-events-none aria-disabled:text-disabled",
          shape === "circle" ? "rounded-full" : "rounded-(--button-radius-md)",
          ITEM_SIZE[size],
          isActive && ["font-semibold", CURRENT[itemStyle]],
          className
        ),
      },
      props
    ),
  })
}

/** Dấu … thay các trang bị lược: chữ thường, aria-hidden; trình đọc nghe "More pages". */
function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  const labels = useLabels("pagination", LABELS)
  const { size } = React.useContext(PaginationContext)
  const group = React.useContext(GroupContext)
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        "inline-flex items-center justify-center font-medium text-quaternary",
        group ? cn(GROUP_CELL, "min-w-9 px-md text-sm hover:bg-primary") : ITEM_SIZE[size],
        className
      )}
      {...props}
    >
      <span aria-hidden="true">…</span>
      <span className="sr-only">{labels.more}</span>
    </span>
  )
}

type PaginationStepProps = {
  /** link: Link gray có mũi tên (thanh cuối trang) · button: Button secondary sm (chân thẻ, bảng) · icon: Icon button secondary (mobile, bản gọn). */
  variant?: "link" | "button" | "icon" | "group"
  /** Có href là liên kết; không có là nút (dùng onClick). */
  href?: string
  onClick?: React.MouseEventHandler<HTMLElement>
  /** Khoá ở trang đầu (Previous, First) hoặc trang cuối (Next, Last). */
  disabled?: boolean
  /** Chữ hiện (link, button). Mặc định Previous, Next. */
  children?: React.ReactNode
  /** Tên đọc của nút icon. */
  label?: string
  /** Thay icon mặc định (mũi tên), ví dụ ChevronLeftIcon cho bản gọn, bảng nâng cao như Figma. */
  icon?: React.ReactNode
  /** false: chỉ chữ, không mũi tên (Figma card-minimal: Previous, Next không icon). Mặc định true. */
  showIcon?: boolean
  /** Cỡ nút icon khác cỡ ô số, ví dụ Figma card-advanced: ô số xs (32), nút icon sm (36). Mặc định theo Pagination. */
  size?: PaginationSize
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
  size: sizeProp,
  showIcon = true,
  className,
  slot,
  icon: iconOverride,
  defaultIcon,
  defaultText,
  defaultLabel,
}: PaginationStepProps & { dir: "prev" | "next"; slot: string; defaultIcon: React.ReactNode; defaultText: string; defaultLabel: string }) {
  const ctx = React.useContext(PaginationContext)
  const size = sizeProp ?? ctx.size
  const icon = showIcon || variant === "icon" ? (iconOverride ?? defaultIcon) : undefined
  // Có href thì trước sau vẫn là thẻ a: tới trang cuối mà đổi sang thẻ button thì trình duyệt bỏ focus.
  const anchor = href != null ? <a href={disabled ? undefined : href} /> : undefined
  if (variant === "group") {
    // Figma .Pagination button group base type leading-icon, trailing-icon: padding 12, khe 4, icon 20, chữ sm Semibold.
    const cls = cn(
      GROUP_CELL,
      "inline-flex max-w-full cursor-pointer items-center gap-xs px-xl text-sm font-semibold text-secondary hover:text-secondary-hover",
      "[&>svg]:size-5 [&>svg]:shrink-0 [&>:where(svg:not([class*='text-']))]:text-fg-quaternary",
      // Figma state=disabled: cả ô mờ 50%.
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      className
    )
    const content = (
      <>
        {dir === "prev" ? icon : null}
        {/* Chữ có lề 2 mỗi bên như Button (Figma text padding). */}
        <span className={cn(ONE_LINE, "px-xxs")} onPointerEnter={titleWhenCut}>{asWritten(children) ?? defaultText}</span>
        {dir === "next" ? icon : null}
      </>
    )
    return (
      <ButtonRoot data-slot={slot} render={anchor} disabled={disabled} onClick={onClick} className={cls}>
        {content}
      </ButtonRoot>
    )
  }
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
        className={cn(SHARE_ROW, className)}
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
      className={cn(SHARE_ROW, className)}
    >
      {children ?? defaultText}
    </Link>
  )
}

/** Về trang trước. Ở trang đầu đặt disabled. */
function PaginationPrevious(props: PaginationStepProps) {
  const labels = useLabels("pagination", LABELS)
  return (
    <Step dir="prev" slot="pagination-previous" defaultIcon={<ArrowLeftIcon className="rtl:-scale-x-100" />} defaultText={labels.previous} defaultLabel={labels.previousPage} {...props} />
  )
}

/** Sang trang sau. Ở trang cuối đặt disabled. */
function PaginationNext(props: PaginationStepProps) {
  const labels = useLabels("pagination", LABELS)
  return <Step dir="next" slot="pagination-next" defaultIcon={<ArrowRightIcon className="rtl:-scale-x-100" />} defaultText={labels.next} defaultLabel={labels.nextPage} {...props} />
}

type PaginationEdgeProps = Omit<PaginationStepProps, "variant" | "children">

/** Về trang đầu (Figma showFirstLast): Icon button, icon chevron đôi. */
function PaginationFirst(props: PaginationEdgeProps) {
  const labels = useLabels("pagination", LABELS)
  return (
    <Step dir="prev" variant="icon" slot="pagination-first" defaultIcon={<DoubleChevronLeftIcon className="rtl:-scale-x-100" />} defaultText="" defaultLabel={labels.firstPage} {...props} />
  )
}

/** Tới trang cuối (Figma showFirstLast): Icon button. */
function PaginationLast(props: PaginationEdgeProps) {
  const labels = useLabels("pagination", LABELS)
  return (
    <Step dir="next" variant="icon" slot="pagination-last" defaultIcon={<DoubleChevronRightIcon className="rtl:-scale-x-100" />} defaultText="" defaultLabel={labels.lastPage} {...props} />
  )
}

type PaginationDetailsProps = React.ComponentProps<"p"> & {
  /** page: "Page 1 of 10", chữ sm Medium · range: "1–50 of 100" của bản gọn, chữ Regular (xs ở size 2xs, sm ở xs, sm). */
  kind?: "page" | "range"
}

/**
 * Chữ vị trí: "Page 1 of 10" (Text sm Medium) hoặc phạm vi "1–50 of 100" của bản gọn (kind="range", Regular).
 * aria-live polite để đọc lại khi đổi trang.
 */
function PaginationDetails({ kind = "page", className, ...props }: PaginationDetailsProps) {
  const { size } = React.useContext(PaginationContext)
  return (
    <p
      data-slot="pagination-details"
      aria-live="polite"
      // Một dòng khi đủ chỗ; khung hẹp thì xuống dòng.
      className={cn("max-w-full min-w-0 text-secondary tabular-nums", size === "2xs" ? "text-xs" : "text-sm", kind === "page" && "font-medium", className)}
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
export type { PaginationContentProps, PaginationDetailsProps, PaginationItemStyle, PaginationLinkProps, PaginationProps, PaginationShape, PaginationSize, PaginationStepProps }
