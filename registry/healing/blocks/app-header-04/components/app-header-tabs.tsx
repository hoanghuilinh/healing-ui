"use client"

import BellIcon from "@healing-icons/react/outline/bell"

import {
  HeaderIconLink,
  HeaderSearchButton,
} from "@/registry/healing/blocks/app-header-01/components/header-actions"
import { HeaderRow } from "@/registry/healing/blocks/app-header-01/components/header-row"
import {
  PageLinks,
  SectionLinks,
  useCurrentSection,
} from "@/registry/healing/blocks/app-header-02/components/header-tiers"
import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  NAV_ITEMS,
  NOTIFICATIONS,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSubheadings } from "@/registry/healing/blocks/sidebar-04/components/sidebar-subheadings"
import { useSidebar } from "@/registry/healing/ui/sidebar"

/** Trong ngăn kéo điện thoại: mỗi mục lớn là một nhóm có tên, các trang của nó ở dưới. */
const SECTIONS = NAV_ITEMS.flatMap(({ title, items }) =>
  items ? [{ title, items }] : []
)

// Thanh đầu ứng dụng có hàng tab (Figma Header navigation 18266:7342, type tabs). Trang không thuộc mục nào (Settings) thì chỉ còn một
// hàng. Dưới 1024 px: cao 56, các mục nằm trong ngăn kéo.
export function AppHeaderTabs() {
  const { isMobile } = useSidebar()
  const section = useCurrentSection(NAV_ITEMS)
  const hasTabs = section?.items !== undefined
  return (
    <>
      {isMobile ? <SidebarSubheadings sections={SECTIONS} /> : null}
      <SidebarMobileBar brand={<BrandLink />} />
      <header className="bg-primary max-desktop:hidden">
        <HeaderRow divider={!hasTabs}>
          <BrandLink className="shrink-0" />
          <SectionLinks items={NAV_ITEMS} />
          <div className="ms-auto flex shrink-0 items-center gap-xl">
            <div className="flex gap-xxs">
              <HeaderSearchButton />
              <HeaderIconLink item={NOTIFICATIONS} icon={<BellIcon />} />
            </div>
            <AccountCard size="sm" side="bottom" className="w-42" />
          </div>
        </HeaderRow>
        {hasTabs ? (
          <HeaderRow className="h-12 items-end">
            <PageLinks section={section} variant="line" />
          </HeaderRow>
        ) : null}
      </header>
    </>
  )
}
