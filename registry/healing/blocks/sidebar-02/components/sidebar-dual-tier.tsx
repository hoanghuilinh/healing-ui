"use client"

import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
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
import { SeatsCard } from "@/registry/healing/blocks/sidebar-card-03/components/seats-card"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

// Hai cột (Figma Sidebar, type dual-tier): cột đầu là các mục lớn, cột sau là các trang của mục đang mở. variant="floating" thì cột
// đầu là thẻ nổi, đặt trên nền bg-secondary.
export function SidebarDualTier({ variant }: Pick<SidebarProps, "variant">) {
  const sections = useSections(NAV_ITEMS)
  const { isMobile } = useSidebar()
  return (
    <>
      <Sidebar collapsible="none" variant={variant} className="print:hidden">
        <SidebarHeader>
          <BrandLink />
          <AppSearchField />
        </SidebarHeader>
        <SidebarContent>
          <SectionNav items={NAV_ITEMS} sections={sections} />
          {isMobile ? <SeatsCard /> : null}
        </SidebarContent>
        <SidebarFooter>
          <SidebarNav items={SHORT_FOOTER_ITEMS} />
          {isMobile ? null : <SeatsCard />}
          <AccountCard />
        </SidebarFooter>
      </Sidebar>
      <SidebarColumn sections={sections} variant={variant} />
    </>
  )
}
