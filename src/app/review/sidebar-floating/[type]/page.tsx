import { notFound } from "next/navigation"

import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { SidebarDualTier } from "@/registry/healing/blocks/sidebar-02/components/sidebar-dual-tier"
import { SidebarDividers } from "@/registry/healing/blocks/sidebar-03/components/sidebar-dividers"
import { SECTIONS } from "@/registry/healing/blocks/sidebar-04/components/nav-sections"
import { SidebarSubheadings } from "@/registry/healing/blocks/sidebar-04/components/sidebar-subheadings"
import { SidebarSlim } from "@/registry/healing/blocks/sidebar-05/components/sidebar-slim"
import { SidebarWorkspace } from "@/registry/healing/blocks/sidebar-06/components/sidebar-workspace"
import { StorageCard } from "@/registry/healing/blocks/sidebar-card-01/components/storage-card"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"

/**
 * Sáu thanh bên của block sidebar-01 đến 06 ở style floating (Figma Sidebar, style floating): thẻ nổi trên nền xám.
 * Dùng cho tests/blocks-sidebar.spec.ts.
 */
const TYPES = {
  simple: <SidebarSimple variant="floating" featured={<StorageCard />} />,
  "dual-tier": <SidebarDualTier variant="floating" />,
  dividers: <SidebarDividers variant="floating" />,
  subheadings: <SidebarSubheadings variant="floating" sections={SECTIONS} />,
  slim: <SidebarSlim variant="floating" />,
  workspace: <SidebarWorkspace variant="floating" />,
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(TYPES).map((type) => ({ type }))
}

export default async function Page({
  params,
}: PageProps<"/review/sidebar-floating/[type]">) {
  const { type } = await params
  const bar = TYPES[type as keyof typeof TYPES]
  if (!bar) notFound()
  return (
    <SidebarProvider className="bg-secondary">
      <AppSearch>
        {bar}
        <SidebarInset className="bg-transparent">
          <SidebarMobileBar />
          <h1 className="p-5xl text-xl font-semibold">{type}</h1>
        </SidebarInset>
      </AppSearch>
    </SidebarProvider>
  )
}
