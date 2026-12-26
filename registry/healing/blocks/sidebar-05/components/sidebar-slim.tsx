"use client"

import * as React from "react"
import { MagnifierIcon } from "@healing-icons/react"

import {
  AccountCard,
  ACCOUNTS,
} from "@/registry/healing/blocks/sidebar-01/components/account-card"
import {
  AppSearchField,
  useSearchTrigger,
} from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  NAV_ITEMS,
  SHORT_FOOTER_ITEMS,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarNav } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import {
  SectionNav,
  SidebarColumn,
  useSections,
} from "@/registry/healing/blocks/sidebar-02/components/sidebar-column"
import { AccountAvatar } from "@/registry/healing/blocks/sidebar-05/components/account-avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  useSidebar,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

// Cột icon rộng 68, tên mục ở tooltip; bấm một mục thì các trang của nó hiện ở cột bên cạnh (Figma Sidebar, type slim). Trong ngăn kéo
// điện thoại là danh sách đủ chữ, các nhóm mở tại chỗ.
export function SidebarSlim({ variant }: Pick<SidebarProps, "variant">) {
  const sections = useSections(NAV_ITEMS)
  const search = useSearchTrigger()
  const { isMobile } = useSidebar()
  const [account, setAccount] = React.useState(ACCOUNTS[0]?.id ?? "")
  const switcher = { value: account, onValueChange: setAccount }
  return (
    <>
      <Sidebar collapsible="rail" variant={variant}>
        <SidebarHeader>
          <BrandLink compact={!isMobile} />
          {isMobile ? (
            <AppSearchField />
          ) : (
            <SidebarMenuButton {...search}>
              <MagnifierIcon />
              <span>Search</span>
            </SidebarMenuButton>
          )}
        </SidebarHeader>
        <SidebarContent>
          <SectionNav items={NAV_ITEMS} sections={sections} />
        </SidebarContent>
        <SidebarFooter>
          <SidebarNav items={SHORT_FOOTER_ITEMS} />
          {isMobile ? (
            <AccountCard {...switcher} />
          ) : (
            <AccountAvatar {...switcher} />
          )}
        </SidebarFooter>
      </Sidebar>
      <SidebarColumn
        sections={sections}
        variant={variant}
        showTitle
        footer={<AccountCard plain {...switcher} />}
      />
    </>
  )
}
