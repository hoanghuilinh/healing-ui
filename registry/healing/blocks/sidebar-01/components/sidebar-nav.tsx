"use client"

import * as React from "react"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"

import type {
  SidebarNavItem,
  SidebarNavLink,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { useCurrentPath } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/healing/ui/collapsible"
import {
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
  type SidebarMenuProps,
} from "@/registry/healing/ui/sidebar"

// Danh sách mục của thanh bên, vẽ từ dữ liệu: mục có href là liên kết, mục có items là nhóm bấm để mở (Figma Nav item, Nav item dropdown,
// Nav sub item). Mục của trang đang mở tự sáng theo địa chỉ.

export type SidebarNavProps = Pick<
  SidebarMenuProps,
  // aria-labelledby: id của tên nhóm (SidebarGroupLabel) đứng trên danh sách.
  "surface" | "aria-labelledby"
> & {
  items: readonly SidebarNavItem[]
  /** Trang đang mở, là href của một mục. Mặc định đọc từ địa chỉ. */
  current?: string
}

export function SidebarNav({ items, current, ...props }: SidebarNavProps) {
  const address = useCurrentPath()
  const path = current ?? address
  return (
    <SidebarMenu {...props}>
      {items.map((item) =>
        item.items ? (
          <NavGroup key={item.title} item={item} path={path} />
        ) : (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              render={<a {...linkProps(item)} />}
              isActive={item.href === path}
              tooltip={item.title}
            >
              <NavLabel item={item} />
              {item.external ? <NewTabMark /> : null}
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      )}
    </SidebarMenu>
  )
}

type NavGroupProps = {
  item: Extract<SidebarNavItem, { items: SidebarNavLink[] }>
  path: string
}

function NavGroup({ item, path }: NavGroupProps) {
  const holdsPage = item.items.some((link) => link.href === path)
  const { isMobile } = useSidebar()
  const [open, setOpen] = React.useState(
    holdsPage || (item.defaultOpen === true && !isMobile)
  )
  // Sang một trang trong nhóm bằng đường khác (ô tìm, nút Back) thì nhóm tự mở để thấy mục đang sáng.
  const [seen, setSeen] = React.useState(path)
  if (seen !== path) {
    setSeen(path)
    if (holdsPage) setOpen(true)
  }
  // Nhóm đang đóng mà chứa trang hiện tại: cả nhóm sáng thay cho mục con.
  const isActive = holdsPage && !open
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      render={<SidebarMenuItem />}
    >
      <CollapsibleTrigger
        render={
          <SidebarMenuButton
            isActive={isActive}
            aria-current={isActive ? "true" : undefined}
            tooltip={item.title}
          />
        }
      >
        <NavLabel item={item} />
        <ChevronDownIcon className="size-4! transition-transform duration-200 group-data-panel-open/menu-button:rotate-180 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenuSub>
          {item.items.map((link) => (
            <SidebarMenuSubItem key={link.href}>
              <SidebarMenuSubButton
                {...linkProps(link)}
                isActive={link.href === path}
              >
                <NavText item={link} />
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function linkProps({ href, external }: SidebarNavLink) {
  return external ? { href, target: "_blank", rel: "noreferrer" } : { href }
}

type NavLabelItem = Pick<
  SidebarNavLink,
  "title" | "icon" | "count" | "countLabel" | "badge"
>

/** Phần trong của một mục: icon, tên, số đếm hoặc nhãn. */
export function NavLabel({ item }: { item: NavLabelItem }) {
  return (
    <>
      {item.icon}
      <NavText item={item} />
    </>
  )
}

function NavText({ item }: { item: NavLabelItem }) {
  return (
    <>
      <span className="min-w-0 flex-1">{item.title}</span>
      {item.count ? (
        <SidebarMenuBadge>
          {item.count}
          <span className="sr-only"> {item.countLabel}</span>
        </SidebarMenuBadge>
      ) : null}
      {item.badge}
    </>
  )
}

function NewTabMark() {
  return (
    <>
      <ShareUpRightIcon className="size-4! rtl:-scale-x-100" />
      <span className="sr-only">(opens in a new tab)</span>
    </>
  )
}
