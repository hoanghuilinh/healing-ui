import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarDualTier } from "@/registry/healing/blocks/sidebar-02/components/sidebar-dual-tier"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh bên hai cột (Figma Sidebar, type dual-tier). Hai cột rộng 536 nên dưới 1024 px đã là ngăn kéo.
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider drawerBelow="desktop">
        <AppSearch>
          <SidebarDualTier />
          <SidebarInset>
            <SidebarMobileBar />
            <SamplePage />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
