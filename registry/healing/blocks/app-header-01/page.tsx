import { AppHeaderSimple } from "@/registry/healing/blocks/app-header-01/components/app-header-simple"
import { HEADER_CONTAINER } from "@/registry/healing/blocks/app-header-01/components/header-row"
import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh đầu ứng dụng một hàng, mỗi mục mở khung chứa các trang của nó (Figma Header navigation, type simple). SidebarProvider giữ ngăn
// kéo dùng dưới 1024 px.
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
          <AppHeaderSimple />
          <SamplePage className={HEADER_CONTAINER} />
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
