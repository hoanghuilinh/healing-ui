"use client"

import BellIcon from "@healing-icons/react/outline/bell"

import {
  AccountButton,
  HeaderIconLink,
  HeaderSearchButton,
} from "@/registry/healing/blocks/app-header-01/components/header-actions"
import { HeaderNav } from "@/registry/healing/blocks/app-header-01/components/header-nav"
import { HeaderRow } from "@/registry/healing/blocks/app-header-01/components/header-row"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  NAV_ITEMS,
  NOTIFICATIONS,
  SETTINGS,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { useSidebar } from "@/registry/healing/ui/sidebar"

// Thanh đầu ứng dụng một hàng (Figma Header navigation 18266:7342, type simple). Dưới 1024 px: cao 56, các mục nằm trong ngăn kéo. Muốn
// dính đầu trang khi cuộn: thêm sticky top-0 z-10 cho thẻ header.
export function AppHeaderSimple() {
  const { isMobile } = useSidebar()
  return (
    <>
      {isMobile ? <SidebarSimple /> : null}
      <SidebarMobileBar brand={<BrandLink />} />
      <header className="bg-primary max-desktop:hidden">
        <HeaderRow>
          <BrandLink className="shrink-0" />
          <HeaderNav items={NAV_ITEMS} />
          <div className="ms-auto flex shrink-0 items-center gap-xl">
            <div className="flex gap-xxs">
              <HeaderSearchButton />
              <HeaderIconLink item={SETTINGS} />
              <HeaderIconLink item={NOTIFICATIONS} icon={<BellIcon />} />
            </div>
            <AccountButton />
          </div>
        </HeaderRow>
      </header>
    </>
  )
}
