import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh bên một cột, các nhóm mở tại chỗ (Figma Sidebar, type simple); dưới 768 px là ngăn kéo mở từ đầu trang.
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider>
        <AppSearch>
          <SidebarSimple />
          <SidebarInset>
            <SidebarMobileBar />
            <SamplePage />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
