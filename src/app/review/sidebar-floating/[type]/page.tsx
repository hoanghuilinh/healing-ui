import { notFound } from "next/navigation"

import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { SidebarDualTier } from "@/registry/healing/blocks/sidebar-02/components/sidebar-dual-tier"
import { SidebarDividers } from "@/registry/healing/blocks/sidebar-03/components/sidebar-dividers"
import { SidebarSubheadings } from "@/registry/healing/blocks/sidebar-04/components/sidebar-subheadings"
import { SidebarSlim } from "@/registry/healing/blocks/sidebar-05/components/sidebar-slim"
import { SidebarWorkspace } from "@/registry/healing/blocks/sidebar-06/components/sidebar-workspace"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"

/**
 * Sáu thanh bên của block sidebar-01 đến 06 ở style floating (Figma Sidebar, style floating): thẻ nổi trên nền xám.
 * Dùng cho tests/blocks-sidebar.spec.ts.
 */
const TYPES = {
  simple: SidebarSimple,
  "dual-tier": SidebarDualTier,
  dividers: SidebarDividers,
  subheadings: SidebarSubheadings,
  slim: SidebarSlim,
  workspace: SidebarWorkspace,
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(TYPES).map((type) => ({ type }))
}

export default async function Page({
  params,
}: PageProps<"/review/sidebar-floating/[type]">) {
  const { type } = await params
  const Bar = TYPES[type as keyof typeof TYPES]
  if (!Bar) notFound()
  return (
    <SidebarProvider className="bg-secondary">
      <AppSearch>
        <Bar variant="floating" />
        <SidebarInset className="bg-transparent">
          <SidebarMobileBar />
          <h1 className="p-5xl text-xl font-semibold">{type}</h1>
        </SidebarInset>
      </AppSearch>
    </SidebarProvider>
  )
}
