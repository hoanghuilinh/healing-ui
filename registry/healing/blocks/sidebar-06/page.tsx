import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarWorkspace } from "@/registry/healing/blocks/sidebar-06/components/sidebar-workspace"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh bên có cột đổi không gian làm việc (Figma Sidebar, type workspace).
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider>
        <AppSearch>
          <SidebarWorkspace />
          <SidebarInset>
            <SidebarMobileBar />
            <SamplePage />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
