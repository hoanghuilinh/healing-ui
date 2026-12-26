import { HEADER_CONTAINER } from "@/registry/healing/blocks/app-header-01/components/header-row"
import { AppHeaderTabs } from "@/registry/healing/blocks/app-header-04/components/app-header-tabs"
import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh đầu ứng dụng, các trang của mục đang mở là một hàng tab (Figma Header navigation, type tabs).
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider
        drawerBelow="desktop"
        keyboardShortcut={false}
        className="flex-col"
      >
        <AppSearch>
          <AppHeaderTabs />
          <SamplePage className={HEADER_CONTAINER} />
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
