import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSlim } from "@/registry/healing/blocks/sidebar-05/components/sidebar-slim"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Cột icon và cột trang con (Figma Sidebar, type slim).
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider>
        <AppSearch>
          <SidebarSlim />
          <SidebarInset>
            <SidebarMobileBar />
            <SamplePage />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
