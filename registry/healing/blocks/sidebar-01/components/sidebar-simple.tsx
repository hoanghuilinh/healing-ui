"use client"

import type { ReactNode } from "react"

import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  FOOTER_ITEMS,
  NAV_ITEMS,
  type SidebarNavItem,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import {
  SidebarNav,
  type SidebarNavProps,
} from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

type SidebarSimpleProps = Pick<SidebarProps, "variant"> &
  Pick<SidebarNavProps, "current"> & {
    /** Phần trên ô tìm. Mặc định là logo và tên sản phẩm. */
    brand?: ReactNode
    /** Mặc định là dữ liệu mẫu. */
    items?: readonly SidebarNavItem[]
    footerItems?: readonly SidebarNavItem[]
    /** Thẻ nổi bật (các block sidebar-card): trên thẻ tài khoản; trong ngăn kéo điện thoại thì cuối danh sách, cuộn theo. */
    featured?: ReactNode
  }

// Thanh bên một cột (Figma Sidebar 18273:24635, type simple). variant="floating" là thẻ nổi, đặt trên nền bg-secondary.
export function SidebarSimple({
  variant,
  current,
  brand = <BrandLink />,
  items = NAV_ITEMS,
  footerItems = FOOTER_ITEMS,
  featured,
}: SidebarSimpleProps) {
  const { isMobile } = useSidebar()
  return (
    <Sidebar collapsible="none" variant={variant} className="print:hidden">
      <SidebarHeader>
        {brand}
        <AppSearchField />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav items={items} current={current} />
        {isMobile ? featured : null}
      </SidebarContent>
      <SidebarFooter>
        <SidebarNav items={footerItems} current={current} />
        {isMobile ? null : featured}
        <AccountCard />
      </SidebarFooter>
    </Sidebar>
  )
}
