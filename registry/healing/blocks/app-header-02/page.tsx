import { HEADER_CONTAINER } from "@/registry/healing/blocks/app-header-01/components/header-row"
import { AppHeaderDualTier } from "@/registry/healing/blocks/app-header-02/components/app-header-dual-tier"
import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh đầu ứng dụng hai hàng: mục lớn ở trên, các trang của mục đang mở và ô tìm ở dưới (Figma Header navigation, type dual-tier).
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
          <AppHeaderDualTier />
          <SamplePage className={HEADER_CONTAINER} />
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
