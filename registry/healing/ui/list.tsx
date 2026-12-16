"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/registry/healing/lib/utils"

// Figma: List item (15672:121). Bảng ánh xạ: docs/mapping/list.md. shadcn gọi Item; Healing gọi List (luật tên 2).
// List là <ul role="list">, mỗi ListItem là <li>; dòng bấm được thì truyền render={<a href />} hoặc render={<button />}.

type ListSize = "sm" | "md"

const ListContext = React.createContext<{ size: ListSize }>({ size: "sm" })

type ListProps = React.ComponentProps<"ul"> & {
  /** sm (dòng 40, chữ sm, icon 16, mặc định) · md (dòng 48, chữ md, icon 20). */
  size?: ListSize
}

/** Danh sách các đối tượng: mỗi dòng có tiêu đề, mô tả, phần đầu, giá trị, hành động. Đặt trong Card khi cần khung. */
function List({ size = "sm", className, ...props }: ListProps) {
  const ctx = React.useMemo(() => ({ size }), [size])
  return (
    <ListContext.Provider value={ctx}>
      <ul data-slot="list" data-size={size} role="list" className={cn("flex w-full flex-col", className)} {...props} />
    </ListContext.Provider>
  )
}

const ROW: Record<ListSize, string> = {
  sm: "min-h-10 gap-lg px-lg py-sm",
  md: "min-h-12 gap-lg px-lg py-md",
}

type ListItemProps = useRender.ComponentProps<"div"> & {
  /** Mục đang chọn: nền bg-selected, tiêu đề đậm màu brand; đặt aria-current. */
  selected?: boolean
  /** Khoá dòng: chữ và icon màu disabled; dòng bấm được thì không bấm được. */
  disabled?: boolean
  /** Thuộc tính cho thẻ <li> bao ngoài. */
  itemProps?: React.ComponentProps<"li">
}

/**
 * Một dòng. Mặc định là div (không bấm). Bấm được: render={<a href="…" />} (mở trang) hoặc render={<button />}.
 * Dòng có ListItemActions (nút sửa, xoá) thì không bấm cả dòng: không lồng hai điều khiển.
 */
function ListItem({ selected = false, disabled = false, itemProps, className, render, ...props }: ListItemProps) {
  const { size } = React.useContext(ListContext)
  const interactive = render !== undefined
  const row = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        ...({
          "data-slot": "list-item-row",
          "data-selected": selected ? "true" : undefined,
          "data-disabled": disabled ? "true" : undefined,
          "aria-current": selected ? "true" : undefined,
          "aria-disabled": interactive && disabled ? true : undefined,
        } as object),
        className: cn(
          "group/list-item flex w-full items-center rounded-md text-left outline-none",
          ROW[size],
          interactive && "cursor-pointer focus-visible:shadow-focus-ring",
          interactive && !selected && !disabled && "hover:bg-primary-hover active:bg-(--color-bg-primary-pressed)",
          selected && "bg-(--color-bg-selected)",
          disabled && "pointer-events-none",
          className,
        ),
      },
      props,
    ),
  })
  return (
    <li data-slot="list-item" {...itemProps}>
      {row}
    </li>
  )
}

/** Phần đầu: icon (16 ở sm, 20 ở md), Avatar, Featured icon, Checkbox, Radio. Một danh sách dùng một cỡ phần đầu. */
function ListItemMedia({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-media"
      className={cn(
        "flex shrink-0 items-center text-fg-quaternary group-data-selected/list-item:text-fg-tertiary group-data-disabled/list-item:text-fg-disabled",
        size === "sm" ? "[&>svg]:size-4" : "[&>svg]:size-5",
        className,
      )}
      {...props}
    />
  )
}

/** Cột chữ: ListItemTitle và ListItemDescription, giãn hết chỗ còn lại. */
function ListItemContent({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="list-item-content" className={cn("flex min-w-0 flex-1 flex-col gap-xxs", className)} {...props} />
}

function ListItemTitle({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-title"
      className={cn(
        "font-medium text-primary group-data-selected/list-item:font-semibold group-data-selected/list-item:text-(--color-text-brand-secondary) group-data-disabled/list-item:text-disabled",
        size === "sm" ? "text-sm" : "text-md",
        className,
      )}
      {...props}
    />
  )
}

function ListItemDescription({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-description"
      className={cn("text-tertiary group-data-disabled/list-item:text-disabled", size === "sm" ? "text-xs" : "text-sm", className)}
      {...props}
    />
  )
}

/** Giá trị hiện tại cạnh chevron, ví dụ "Tiếng Việt" ở dòng Ngôn ngữ. */
function ListItemValue({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-value"
      className={cn("shrink-0 text-tertiary group-data-disabled/list-item:text-disabled", size === "sm" ? "text-sm" : "text-md", className)}
      {...props}
    />
  )
}

/**
 * Phần cuối: chevron (báo mở chi tiết, icon 20), Icon button tertiary (2xs ở sm, xs ở md), Switch, Badge, Checkbox.
 * Icon trực tiếp bên trong tự có cỡ 20 và màu fg-quaternary.
 */
function ListItemActions({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="list-item-actions"
      className={cn(
        "flex shrink-0 items-center gap-xs text-fg-quaternary group-data-selected/list-item:text-fg-tertiary group-data-disabled/list-item:text-fg-disabled [&>svg]:size-5",
        className,
      )}
      {...props}
    />
  )
}

export { List, ListItem, ListItemMedia, ListItemContent, ListItemTitle, ListItemDescription, ListItemValue, ListItemActions }
export type { ListProps, ListItemProps, ListSize }
