"use client"

import type {
  SidebarNavItem,
  SidebarNavLink,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { linkProps } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import { useCurrentPath } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

// Hàng mục của thanh đầu, vẽ từ cùng dữ liệu với thanh bên: mục có href là liên kết, mục có items mở khung chứa các trang của nó.
export function HeaderNav({ items }: { items: readonly SidebarNavItem[] }) {
  const path = useCurrentPath()
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        {items.map((item) => {
          if (!item.items) {
            return (
              <NavigationMenuItem key={item.title}>
                <NavigationMenuLink
                  {...linkProps(item)}
                  active={item.href === path}
                >
                  {item.title}
                  <HeaderCount item={item} />
                </NavigationMenuLink>
              </NavigationMenuItem>
            )
          }
          const holdsPage = item.items.some((link) => link.href === path)
          return (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuTrigger
                data-active={holdsPage ? "" : undefined}
                aria-current={holdsPage ? "true" : undefined}
              >
                {item.title}
                <HeaderCount item={item} />
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                {item.items.map((link) => (
                  <NavigationMenuLink
                    key={link.href}
                    {...linkProps(link)}
                    active={link.href === path}
                    closeOnClick
                    icon={link.icon}
                    className="w-64 px-lg py-md"
                  >
                    <span className="flex items-center gap-md">
                      {link.title}
                      <HeaderCount item={link} />
                    </span>
                  </NavigationMenuLink>
                ))}
              </NavigationMenuContent>
            </NavigationMenuItem>
          )
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

type HeaderCountProps = { item: Pick<SidebarNavLink, "count" | "countLabel"> }

/** Số đếm sau tên mục, đọc kèm đơn vị: "Tasks 8 open". */
export function HeaderCount({ item: { count, countLabel } }: HeaderCountProps) {
  if (!count) return null
  return (
    <>
      <CountBadge count={count} size="md" color="gray" type="soft" />
      <span className="sr-only">{countLabel}</span>
    </>
  )
}
