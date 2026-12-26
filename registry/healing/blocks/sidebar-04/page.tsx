import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import {
  SECTIONS,
  SidebarSubheadings,
} from "@/registry/healing/blocks/sidebar-04/components/sidebar-subheadings"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh bên một cột, các nhóm có tên (Figma Sidebar, type sections-subheadings).
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider>
        <AppSearch items={SECTIONS}>
          <SidebarSubheadings />
          <SidebarInset>
            <SidebarMobileBar />
            <SamplePage items={SECTIONS} />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
