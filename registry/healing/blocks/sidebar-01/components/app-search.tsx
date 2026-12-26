"use client"

import * as React from "react"
import { MagnifierIcon } from "@healing-icons/react"

import { NAV_ITEMS } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { goTo } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  CommandMenu,
  CommandMenuCollection,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import { Kbd } from "@/registry/healing/ui/kbd"
import { useSidebar } from "@/registry/healing/ui/sidebar"

// Tìm và mở nhanh một trang: một bảng lệnh cho cả ứng dụng, mở bằng ⌘K (Ctrl K) ở bất cứ đâu, bằng AppSearchField hoặc
// AppSearchButton. Đặt AppSearch trong SidebarProvider, bọc thanh bên và nội dung.

type Page = {
  label: string
  href: string
  group: string
  icon?: React.ReactNode
}

const GROUPS = NAV_ITEMS.map((item) => ({
  label: item.title,
  items: (item.items ?? [item]).map((link): Page => ({
    label: link.title,
    href: link.href,
    group: item.title,
    icon: link.icon,
  })),
}))

/** Gõ tên nhóm cũng ra các trang trong nhóm. */
function matches(page: Page, query: string) {
  return `${page.group} ${page.label}`
    .toLowerCase()
    .includes(query.trim().toLowerCase())
}

const OpenSearchContext = React.createContext<() => void>(() => {})

export function AppSearch({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const { setOpenMobile } = useSidebar()

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") return
      if (!event.metaKey && !event.ctrlKey) return
      if (event.shiftKey || event.altKey) return
      event.preventDefault()
      setOpenMobile(false)
      setOpen((value) => !value)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [setOpenMobile])

  const openSearch = React.useCallback(() => {
    // Mở từ ngăn kéo trên điện thoại thì bảng thay chỗ ngăn kéo.
    setOpenMobile(false)
    setOpen(true)
  }, [setOpenMobile])

  return (
    <OpenSearchContext.Provider value={openSearch}>
      {children}
      <CommandMenuDialog open={open} onOpenChange={setOpen} label="Search">
        <CommandMenu items={GROUPS} filter={matches}>
          <CommandMenuInput
            aria-label="Search pages"
            placeholder="Search pages"
          />
          <CommandMenuEmpty>No pages found.</CommandMenuEmpty>
          <CommandMenuList>
            {(group: (typeof GROUPS)[number]) => (
              <CommandMenuGroup
                key={group.label}
                items={group.items}
                heading={group.label}
              >
                <CommandMenuCollection>
                  {(page: Page) => (
                    <CommandMenuItem
                      key={page.href}
                      value={page}
                      icon={page.icon}
                      onClick={() => {
                        goTo(page.href)
                        setOpen(false)
                      }}
                    >
                      {page.label}
                    </CommandMenuItem>
                  )}
                </CommandMenuCollection>
              </CommandMenuGroup>
            )}
          </CommandMenuList>
        </CommandMenu>
      </CommandMenuDialog>
    </OpenSearchContext.Provider>
  )
}

const TRIGGER = {
  "aria-haspopup": "dialog",
  "aria-keyshortcuts": "Meta+K Control+K",
} as const

/** Nút trông như ô tìm (Figma Input search trong Sidebar: sm; ngăn kéo điện thoại: md, không có phím tắt): bấm là mở bảng lệnh, gõ ở đó. */
export function AppSearchField({ className }: { className?: string }) {
  return (
    <ButtonRoot
      {...TRIGGER}
      onClick={React.useContext(OpenSearchContext)}
      className={cn(
        "flex w-full min-w-0 cursor-pointer items-center gap-md rounded-md bg-primary px-xl text-start text-sm text-placeholder shadow-xs inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100 outline-none hover:inset-ring-(--color-border-control-hover) focus-visible:shadow-focus-ring-shadow-xs focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-border-brand) motion-reduce:transition-none",
        "h-9 group-data-mobile/sidebar:h-10 group-data-mobile/sidebar:text-md",
        className
      )}
    >
      <MagnifierIcon
        aria-hidden
        className="size-4 shrink-0 text-fg-quaternary group-data-mobile/sidebar:size-5"
      />
      <span className="min-w-0 flex-1 truncate">Search</span>
      <Kbd mod aria-hidden="true" className="group-data-mobile/sidebar:hidden">
        K
      </Kbd>
    </ButtonRoot>
  )
}

/** Nút chỉ có kính lúp, khi đầu thanh không đủ chỗ cho cả ô. */
export function AppSearchButton({ className }: { className?: string }) {
  return (
    <ButtonUtility
      {...TRIGGER}
      size="2xs"
      hierarchy="tertiary"
      icon={<MagnifierIcon />}
      accessibleLabel="Search"
      onClick={React.useContext(OpenSearchContext)}
      className={className}
    />
  )
}
