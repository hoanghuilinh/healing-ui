"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import type { SidebarNavItem } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import {
  linkProps,
  NavLabel,
  SidebarNav,
} from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import { useCurrentPath } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import { cn } from "@/registry/healing/lib/utils"
import {
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

// Cột thứ hai cạnh thanh bên (Figma Sidebar, type dual-tier và slim, open): bấm một mục có trang con thì các trang đó hiện ở cột này,
// bấm lần nữa hoặc Ctrl B (⌘B) thì cột đóng. Trong ngăn kéo điện thoại không có cột, các nhóm mở tại chỗ.

/** Nhóm nào đang mở ở cột thứ hai. Dùng một lần trong thanh bên, đưa kết quả cho SectionNav và SidebarColumn. */
export function useSections(items: readonly SidebarNavItem[]) {
  const id = React.useId()
  const path = useCurrentPath()
  const { open, setOpen } = useSidebar()
  const current = items.find((item) =>
    item.items?.some((link) => link.href === path)
  )?.title
  const [title, setTitle] = React.useState(current)
  // Sang trang khác thì cột theo trang đó. Trang không thuộc nhóm nào thì không có cột.
  const [seen, setSeen] = React.useState(path)
  if (seen !== path) {
    setSeen(path)
    setTitle(current)
  }
  // Cột đang trượt vào vẫn vẽ nhóm vừa xem.
  const [shown, setShown] = React.useState(title)
  if (title && title !== shown) setShown(title)
  const openTitle = open ? title : undefined

  const toggle = (next: string, byKeyboard: boolean) => {
    if (next === openTitle) return setOpen(false)
    flushSync(() => {
      setTitle(next)
      setOpen(true)
    })
    // Mở bằng bàn phím thì vào thẳng cột, khỏi đi hết thanh thứ nhất. Esc để quay lại.
    if (byKeyboard) document.getElementById(id)?.querySelector("a")?.focus()
  }

  return {
    id,
    path,
    /** Nhóm chứa trang đang mở. */
    current,
    /** Nhóm đang hiện ở cột; không có nghĩa là cột đóng. */
    openTitle,
    section: items.find((item) => item.title === shown),
    toggle,
  }
}

type Sections = ReturnType<typeof useSections>

type SectionNavProps = {
  items: readonly SidebarNavItem[]
  sections: Sections
}

/** Danh sách của thanh thứ nhất: mục có trang con là nút mở cột. */
export function SectionNav({ items, sections }: SectionNavProps) {
  const { id, path, current, openTitle, toggle } = sections
  const { isMobile } = useSidebar()
  if (isMobile) return <SidebarNav items={items} />
  return (
    <SidebarMenu>
      {items.map((item) => {
        const isCurrent = item.title === current
        const isOpen = item.title === openTitle
        return (
          <SidebarMenuItem key={item.title}>
            {item.items ? (
              <SidebarMenuButton
                isActive={isCurrent}
                aria-current={isCurrent ? "true" : undefined}
                aria-expanded={isOpen}
                aria-controls={id}
                tooltip={item.title}
                className={cn(
                  isOpen &&
                    !isCurrent &&
                    "bg-primary-hover text-secondary-hover"
                )}
                onClick={(event) => toggle(item.title, event.detail === 0)}
              >
                <NavLabel item={item} />
              </SidebarMenuButton>
            ) : (
              <SidebarMenuButton
                render={<a {...linkProps(item)} />}
                isActive={item.href === path}
                tooltip={item.title}
              >
                <NavLabel item={item} />
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

type SidebarColumnProps = Pick<SidebarProps, "variant"> & {
  sections: Sections
  /** Hiện tên nhóm ở đầu cột (Figma type slim). */
  showTitle?: boolean
  footer?: React.ReactNode
}

/** Cột thứ hai, rộng 256, đặt ngay sau Sidebar. */
export function SidebarColumn({
  sections: { id, openTitle, section },
  showTitle = false,
  variant = "flush",
  footer,
}: SidebarColumnProps) {
  const { drawerBelow } = useSidebar()
  return (
    <div
      className={cn(
        "sticky top-0 hidden max-h-svh shrink-0 self-stretch overflow-hidden duration-200 ease-out motion-reduce:transition-none print:hidden",
        drawerBelow === "desktop" ? "desktop:flex" : "tablet:flex",
        // Mở ra là bấm, focus được ngay; đóng thì trượt hết mới ẩn.
        openTitle
          ? "w-64 transition-[width]"
          : "invisible w-0 transition-[width,visibility]"
      )}
    >
      <nav
        id={id}
        aria-label={section?.title}
        onKeyDown={(event) => {
          const closing =
            (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "b"
          if (event.key !== "Escape" && !closing) return
          // Đang ở trong menu mở từ cột (thẻ tài khoản): phím là của menu, cột không đóng kẻo menu mất chỗ đứng.
          if (!event.currentTarget.contains(event.target as Node)) {
            if (closing) event.preventDefault()
            return
          }
          // Esc, hoặc phím tắt đóng cột: về lại nút của nhóm này ở thanh thứ nhất.
          document
            .querySelector<HTMLElement>(
              `[aria-controls="${id}"][aria-expanded="true"]`
            )
            ?.focus()
        }}
        className={cn(
          "flex w-64 shrink-0 [scrollbar-width:thin] flex-col overflow-y-auto border-e border-secondary",
          variant === "flush" ? "bg-primary" : "py-xs"
        )}
      >
        <div
          className={cn(
            "flex flex-1 flex-col gap-md px-2xl pb-2xl",
            showTitle ? "pt-4xl" : "pt-3xl"
          )}
        >
          {showTitle ? (
            <SidebarGroupLabel>{section?.title}</SidebarGroupLabel>
          ) : null}
          <SidebarNav
            items={section?.items ?? []}
            // Cột không có nền riêng: trang đang mở phải thấy được cả trên nền trắng lẫn nền xám.
            surface={variant === "floating" ? "gray" : undefined}
          />
        </div>
        {footer ? <div className="px-2xl pb-3xl">{footer}</div> : null}
      </nav>
    </div>
  )
}
