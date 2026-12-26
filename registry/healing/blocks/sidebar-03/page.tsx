import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import {
  DIVIDED_ITEMS,
  SidebarDividers,
} from "@/registry/healing/blocks/sidebar-03/components/sidebar-dividers"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh bên một cột chia nhóm bằng vạch ngăn (Figma Sidebar, type sections-dividers).
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider>
        <AppSearch items={DIVIDED_ITEMS}>
          <SidebarDividers />
          <SidebarInset>
            <SidebarMobileBar />
            <SamplePage items={DIVIDED_ITEMS} />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
