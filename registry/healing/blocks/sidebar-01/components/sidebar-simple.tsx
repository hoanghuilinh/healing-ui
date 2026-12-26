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
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

// Thanh bên một cột (Figma Sidebar 18273:24635, type simple). variant="floating" là thẻ nổi, đặt trên nền bg-secondary.
export function SidebarSimple({ variant }: Pick<SidebarProps, "variant">) {
  return (
    <Sidebar collapsible="none" variant={variant}>
      <SidebarHeader>
        <BrandLink />
        <AppSearchField />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav items={NAV_ITEMS} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarNav items={FOOTER_ITEMS} />
        <StorageCard />
        <AccountCard />
      </SidebarFooter>
    </Sidebar>
  )
}
