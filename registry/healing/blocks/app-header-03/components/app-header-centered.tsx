"use client"

import { HeaderSearchButton } from "@/registry/healing/blocks/app-header-01/components/header-actions"
import { HeaderRow } from "@/registry/healing/blocks/app-header-01/components/header-row"
import {
  PageLinks,
  SectionLinks,
  useCurrentSection,
} from "@/registry/healing/blocks/app-header-02/components/header-tiers"
import { VISITOR_ITEMS } from "@/registry/healing/blocks/app-header-03/components/visitor-items"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarNav } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import { Button } from "@/registry/healing/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/registry/healing/ui/sidebar"

// Thanh đầu cho người xem chưa đăng nhập, các mục canh giữa trang (Figma Header navigation 18266:7342, type centered). Mục không có
// trang con thì chỉ còn một hàng. Dưới 1024 px: cao 56, các mục và hai nút nằm trong ngăn kéo.
export function AppHeaderCentered() {
  const { isMobile } = useSidebar()
  const section = useCurrentSection(VISITOR_ITEMS)
  return (
    <>
      {isMobile ? <VisitorDrawer /> : null}
      <SidebarMobileBar brand={<BrandLink />} />
      <header className="bg-primary max-desktop:hidden">
        <HeaderRow className="grid grid-cols-[1fr_auto_1fr]">
          <BrandLink />
          <SectionLinks items={VISITOR_ITEMS} />
          <div className="flex items-center justify-end gap-xl">
            <HeaderSearchButton />
            <LogInButton />
            <SignUpButton />
          </div>
        </HeaderRow>
        {section?.items ? (
          <HeaderRow className="justify-center">
            <PageLinks section={section} />
          </HeaderRow>
        ) : null}
      </header>
    </>
  )
}

const GROUPS = VISITOR_ITEMS.filter((item) => item.items)
const LOOSE_LINKS = VISITOR_ITEMS.filter((item) => !item.items)

function VisitorDrawer() {
  return (
    <Sidebar collapsible="none">
      <SidebarHeader>
        <BrandLink />
        <AppSearchField />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav items={GROUPS} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarNav items={LOOSE_LINKS} />
        <div className="flex flex-col gap-xl">
          <SignUpButton />
          <LogInButton />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function LogInButton() {
  return (
    <Button render={<a href="#/log-in" />} hierarchy="secondary" size="sm">
      Log in
    </Button>
  )
}

function SignUpButton() {
  return (
    <Button render={<a href="#/sign-up" />} size="sm">
      Sign up
    </Button>
  )
}
