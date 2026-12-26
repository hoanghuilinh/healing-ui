import { HEADER_CONTAINER } from "@/registry/healing/blocks/app-header-01/components/header-row"
import { AppHeaderCentered } from "@/registry/healing/blocks/app-header-03/components/app-header-centered"
import { VISITOR_ITEMS } from "@/registry/healing/blocks/app-header-03/components/visitor-items"
import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SamplePage } from "@/registry/healing/blocks/sidebar-01/components/sample-page"
import { SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Thanh đầu canh giữa, có Log in và Sign up, cho các trang xem được khi chưa đăng nhập (Figma Header navigation, type centered).
export default function Page() {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider
        drawerBelow="desktop"
        keyboardShortcut={false}
        className="flex-col"
      >
        <AppSearch items={VISITOR_ITEMS}>
          <AppHeaderCentered />
          <SamplePage items={VISITOR_ITEMS} className={HEADER_CONTAINER} />
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
