"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import DotsIcon from "@healing-icons/react/outline/dots"

import { InlineText, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Breadcrumb theo Figma Breadcrumb 18272:392 (type text · text-with-line · button · account-dropdowns, breakpoint) và
// Breadcrumb item 18272:898 (type, kind page · ellipsis, separator chevron · slash · none), .Breadcrumb button base
// (current, icon, state). docs/mapping/breadcrumb.md.
// Khung shadcn: Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator,
// BreadcrumbEllipsis. Thêm BreadcrumbBack (Figma breakpoint=mobile: một liên kết về trang cha).

const LABELS = { nav: "Breadcrumb", more: "Show hidden pages" }

type BreadcrumbType = "text" | "text-with-line" | "button"
type BreadcrumbSeparatorKind = "chevron" | "slash"

const BreadcrumbContext = React.createContext<{ type: BreadcrumbType; separator: BreadcrumbSeparatorKind }>({
  type: "text",
  separator: "chevron",
})

type BreadcrumbProps = React.ComponentProps<"nav"> & {
  /** text (mặc định) · text-with-line (kẻ trên dưới, đầu trang) · button (mục có nền khi rê chuột, trang hiện tại có nền). */
  type?: BreadcrumbType
  /** Dấu phân cách mặc định của BreadcrumbSeparator: chevron (mặc định) · slash. */
  separator?: BreadcrumbSeparatorKind
}

/** Đường dẫn phân cấp: nav có tên "Breadcrumb". Trang nằm sâu từ 3 cấp; trên mobile dùng BreadcrumbBack. */
function Breadcrumb({ type = "text", separator = "chevron", className, ...props }: BreadcrumbProps) {
  const labels = useLabels("breadcrumb", LABELS)
  const ctx = React.useMemo(() => ({ type, separator }), [type, separator])
  return (
    <BreadcrumbContext.Provider value={ctx}>
      <nav
        aria-label={labels.nav}
        data-slot="breadcrumb"
        data-type={type}
        className={cn(type === "text-with-line" &&
            // Kẻ vẽ phía trong như stroke inside của Figma: cao 36 = 8 + 20 + 8, viền không cộng thêm.
            "py-md shadow-[inset_0_1px_0_var(--color-border-secondary),inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-y", className)}
        {...props}
      />
    </BreadcrumbContext.Provider>
  )
}

/** Danh sách có thứ tự các cấp, cha trước con. Khe 8 (text) hoặc 4 (button); quá rộng thì xuống dòng. */
function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  const { type } = React.useContext(BreadcrumbContext)
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn("flex flex-wrap items-center text-sm break-words", type === "button" ? "gap-xs" : "gap-md", className)}
      {...props}
    />
  )
}

/** Một cấp: BreadcrumbLink (trang cha) hoặc BreadcrumbPage (trang hiện tại), hoặc BreadcrumbEllipsis. */
function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex min-w-0 items-center", className)} {...props} />
}

// Chữ Text sm Medium text-quaternary, rê chuột text-tertiary_hover; icon 16 fg-quaternary (--crumb-icon). button: padding 4/8 (có icon 4), bo 6.
// Icon có class màu riêng, icon của component khác (Badge, Avatar) giữ nguyên.
const LINK_BASE =
  "inline-flex min-w-0 items-center gap-xs rounded-xs font-medium outline-none transition-colors duration-100 motion-reduce:transition-none focus-visible:shadow-focus-ring " +
  "[&_svg]:shrink-0 [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-4 [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=spinner],&)_svg))]:text-(--crumb-icon)"

function itemClass(type: BreadcrumbType) {
  return type === "button" ? "h-7 rounded-sm px-md py-xs has-[>svg:only-child]:px-xs" : ""
}

type BreadcrumbLinkProps = useRender.ComponentProps<"a">

// Tên trang dài: loại text xuống dòng, loại button (cao cố định) có dấu ba chấm.
function itemText(type: BreadcrumbType, children: React.ReactNode) {
  return <InlineText className={type === "button" ? ONE_LINE : undefined} onPointerEnter={titleWhenCut}>{children}</InlineText>
}

/** Liên kết tới trang cha. Đổi thẻ bằng render (ví dụ Link của Next). Mục chỉ có icon (Home) cần aria-label. */
function BreadcrumbLink({ className, render, children, ...props }: BreadcrumbLinkProps) {
  const { type } = React.useContext(BreadcrumbContext)
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...({ "data-slot": "breadcrumb-link" } as object),
        className: cn(
          LINK_BASE,
          itemClass(type),
          "text-quaternary hover:text-tertiary-hover [--crumb-icon:var(--color-fg-quaternary)] hover:[--crumb-icon:var(--color-fg-quaternary-hover)]",
          type === "button" && "hover:bg-primary-hover",
          className
        ),
        children: itemText(type, children),
      },
      props
    ),
  })
}

/** Trang hiện tại: không phải liên kết, aria-current="page"; Semibold text-primary (button: nền bg-quaternary). */
function BreadcrumbPage({ className, children, ...props }: React.ComponentProps<"span">) {
  const { type } = React.useContext(BreadcrumbContext)
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn(
        LINK_BASE,
        itemClass(type),
        "font-semibold text-primary [--crumb-icon:var(--color-fg-primary)]",
        type === "button" && "bg-quaternary forced-edge",
        className
      )}
      {...props}
    >
      {itemText(type, children)}
    </span>
  )
}

type BreadcrumbSeparatorProps = React.ComponentProps<"li"> & {
  /** chevron · slash; mặc định theo Breadcrumb. children để đặt dấu riêng. */
  kind?: BreadcrumbSeparatorKind
}

/** Dấu phân cách giữa hai cấp (aria-hidden): chevron-right 16 hoặc "/" màu fg-quaternary. */
function BreadcrumbSeparator({ kind, children, className, ...props }: BreadcrumbSeparatorProps) {
  const ctx = React.useContext(BreadcrumbContext)
  const k = kind ?? ctx.separator
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-4 shrink-0 items-center justify-center text-fg-quaternary [&>svg]:size-4", className)}
      {...props}
    >
      {children ?? (k === "slash" ? <span className="text-md leading-none font-normal">/</span> : <ChevronRightIcon className="rtl:-scale-x-100" />)}
    </li>
  )
}

type BreadcrumbEllipsisProps = React.ComponentProps<"button"> & {
  /** Tên đọc của nút. Mặc định "Show hidden pages". */
  label?: string
}

/**
 * Các cấp giữa bị ẩn khi đường dẫn dài hơn 5 cấp (giữ mục đầu và 2 mục cuối). Là nút: gắn vào MenuTrigger để mở Menu các cấp ẩn.
 * Cỡ 20 (text) hoặc 28 (button), icon dots 16.
 */
function BreadcrumbEllipsis({ label, className, ...props }: BreadcrumbEllipsisProps) {
  const labels = useLabels("breadcrumb", LABELS)
  const { type } = React.useContext(BreadcrumbContext)
  return (
    <button
      type="button"
      data-slot="breadcrumb-ellipsis"
      aria-label={label ?? labels.more}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-fg-quaternary outline-none",
        "hover:bg-primary-hover hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring data-popup-open:bg-primary-hover",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover-off disabled:hover:bg-transparent [&_svg]:size-4",
        type === "button" ? "size-7" : "size-5 before:absolute before:-inset-0.5",
        className
      )}
      {...props}
    >
      <DotsIcon aria-hidden />
    </button>
  )
}

type BreadcrumbDropdownProps = useRender.ComponentProps<"button">

/**
 * Mục chọn (Figma type=account-dropdowns, Menu type=account-breadcrumb): nút mở Menu đổi tài khoản, workspace, dự án ngay
 * trong đường dẫn. Children thường là Avatar sm rounded (aria-hidden, để tên nút đúng bằng chữ) và tên; tự thêm
 * chevron-expand-y 12. Gắn vào MenuTrigger (tự có aria-haspopup).
 */
function BreadcrumbDropdown({ className, render, children, ...props }: BreadcrumbDropdownProps) {
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        ...({ "data-slot": "breadcrumb-dropdown", type: "button" } as object),
        className: cn(
          "inline-flex h-6 min-w-0 cursor-pointer items-center gap-sm rounded-sm text-sm font-semibold text-primary outline-none",
          "focus-visible:shadow-focus-ring [&>svg:last-child]:size-3 [&>svg:last-child]:shrink-0 [&>svg:last-child]:text-fg-quaternary",
          "hover:[&>svg:last-child]:text-fg-quaternary-hover data-popup-open:[&>svg:last-child]:text-fg-quaternary-hover",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover-off",
          className
        ),
        children: (
          <>
            <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
            <ChevronExpandYIcon aria-hidden />
          </>
        ),
      },
      props
    ),
  })
}

type BreadcrumbBackProps = useRender.ComponentProps<"a">

/**
 * Bản mobile (Figma breakpoint=mobile): một liên kết về trang cha "← Tên trang cha". Đặt trong Breadcrumb thay cho BreadcrumbList
 * (ví dụ BreadcrumbList ẩn dưới 768 px, BreadcrumbBack chỉ hiện dưới 768 px).
 */
function BreadcrumbBack({ className, render, children, ...props }: BreadcrumbBackProps) {
  const { type } = React.useContext(BreadcrumbContext)
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...({ "data-slot": "breadcrumb-back" } as object),
        className: cn(
          LINK_BASE,
          // flex (không inline-flex): nằm riêng trong nav, không bị dòng chữ 24 của nav kéo cao thành 24.
          "flex w-fit max-w-full text-sm text-quaternary hover:text-tertiary-hover [--crumb-icon:var(--color-fg-quaternary)]",
          type === "button" && "h-7 rounded-sm px-md py-xs hover:bg-primary-hover",
          className
        ),
        children: (
          <>
            <ChevronLeftIcon aria-hidden className="rtl:-scale-x-100" />
            {itemText(type, children)}
          </>
        ),
      },
      props
    ),
  })
}

export {
  Breadcrumb,
  BreadcrumbBack,
  BreadcrumbDropdown,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
}
export type { BreadcrumbDropdownProps, BreadcrumbEllipsisProps, BreadcrumbProps, BreadcrumbSeparatorKind, BreadcrumbSeparatorProps, BreadcrumbType }
