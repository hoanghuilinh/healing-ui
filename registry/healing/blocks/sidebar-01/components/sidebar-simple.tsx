"use client"

import type { ReactNode } from "react"

import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  FOOTER_ITEMS,
  NAV_ITEMS,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarNav } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import { StorageCard } from "@/registry/healing/blocks/sidebar-card-01/components/storage-card"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

// Thanh bên một cột (Figma Sidebar 18273:24635, type simple). variant="floating" là thẻ nổi, đặt trên nền bg-secondary.
type SidebarSimpleProps = Pick<SidebarProps, "variant"> & {
  /** Phần trên ô tìm. Mặc định là logo và tên sản phẩm. */
  brand?: ReactNode
}

export function SidebarSimple({
  variant,
  brand = <BrandLink />,
}: SidebarSimpleProps) {
  // Ngăn kéo điện thoại thấp: thẻ nổi bật nằm cuối danh sách, cuộn theo, để các mục được nhiều chỗ nhất.
  const { isMobile } = useSidebar()
  return (
    <Sidebar collapsible="none" variant={variant}>
      <SidebarHeader>
        {brand}
        <AppSearchField />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav items={NAV_ITEMS} />
        {isMobile ? <StorageCard /> : null}
      </SidebarContent>
      <SidebarFooter>
        <SidebarNav items={FOOTER_ITEMS} />
        {isMobile ? null : <StorageCard />}
        <AccountCard />
      </SidebarFooter>
    </Sidebar>
  )
}
