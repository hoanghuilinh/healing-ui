"use client"

import { HeaderCount } from "@/registry/healing/blocks/app-header-01/components/header-nav"
import type { SidebarNavItem } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { linkProps } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import { useCurrentPath } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  type NavigationMenuProps,
} from "@/registry/healing/ui/navigation-menu"

// Thanh đầu hai hàng: hàng trên là các mục lớn, mỗi mục dẫn tới trang đầu của nó; hàng dưới là các trang của mục đang mở.

/** Mục lớn chứa trang đang mở. */
export function useCurrentSection(items: readonly SidebarNavItem[]) {
  const path = useCurrentPath()
  return items.find(
    (item) =>
      item.href === path || item.items?.some((link) => link.href === path)
  )
}

/** Hàng trên. */
export function SectionLinks({ items }: { items: readonly SidebarNavItem[] }) {
  const path = useCurrentPath()
  const current = useCurrentSection(items)
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        {items.map((item) => {
          const link = item.items ? item.items[0] : item
          if (!link) return null
          const active = item === current
          // "true": trang đang mở thuộc mục này nhưng không phải trang mà liên kết dẫn tới.
          const here = link.href === path ? "page" : "true"
          return (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink
                {...linkProps(link)}
                active={active}
                aria-current={active ? here : undefined}
              >
                {item.title}
                <HeaderCount item={item} />
              </NavigationMenuLink>
            </NavigationMenuItem>
          )
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

type PageLinksProps = Pick<NavigationMenuProps, "variant"> & {
  /** Kết quả của useCurrentSection. Mục không có trang con thì không vẽ gì. */
  section?: SidebarNavItem
}

/** Hàng dưới. variant="line" thì trông như tab. */
export function PageLinks({ section, variant }: PageLinksProps) {
  const path = useCurrentPath()
  if (!section?.items) return null
  return (
    <NavigationMenu
      key={section.title}
      aria-label={section.title}
      variant={variant}
    >
      <NavigationMenuList
        // Đường kẻ dưới hàng là của HeaderRow.
        className="shadow-none forced-colors:border-b-0"
      >
        {section.items.map((link) => (
          <NavigationMenuItem key={link.href}>
            <NavigationMenuLink
              {...linkProps(link)}
              active={link.href === path}
            >
              {link.title}
              <HeaderCount
                item={link}
                tab={
                  variant === "line"
                    ? link.href === path
                      ? "active"
                      : "idle"
                    : undefined
                }
              />
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
