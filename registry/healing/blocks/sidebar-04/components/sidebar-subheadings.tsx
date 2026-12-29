import * as React from "react"

import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { AppSearchButton } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import type { SidebarNavLink } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarNav } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

export type NavSection = { title: string; items: SidebarNavLink[] }

type SidebarSubheadingsProps = Pick<SidebarProps, "variant"> & {
  sections: readonly NavSection[]
}

// Một cột, mỗi nhóm có tên ở trên (Figma Sidebar, type sections-subheadings).
export function SidebarSubheadings({
  sections,
  variant,
}: SidebarSubheadingsProps) {
  const id = React.useId()
  return (
    <Sidebar collapsible="none" variant={variant} className="print:hidden">
      <SidebarHeader className="flex-row items-center justify-between">
        <BrandLink />
        <AppSearchButton className="-my-xxs -me-xs" />
      </SidebarHeader>
      <SidebarContent>
        {sections.map(({ title, items }) => (
          <SidebarGroup key={title}>
            <SidebarGroupLabel id={`${id}-${title}`}>{title}</SidebarGroupLabel>
            <SidebarNav items={items} aria-labelledby={`${id}-${title}`} />
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <AccountCard />
      </SidebarFooter>
    </Sidebar>
  )
}
