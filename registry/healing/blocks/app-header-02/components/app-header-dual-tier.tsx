"use client"

import BellIcon from "@healing-icons/react/outline/bell"
import BoltLightningIcon from "@healing-icons/react/outline/bolt-lightning"

import { HeaderIconLink } from "@/registry/healing/blocks/app-header-01/components/header-actions"
import { HeaderRow } from "@/registry/healing/blocks/app-header-01/components/header-row"
import {
  PageLinks,
  SectionLinks,
  useCurrentSection,
} from "@/registry/healing/blocks/app-header-02/components/header-tiers"
import { AccountAvatar } from "@/registry/healing/blocks/sidebar-01/components/account-avatar"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  NAV_ITEMS,
  NOTIFICATIONS,
  SETTINGS,
  SHORT_FOOTER_ITEMS,
  type SidebarNavLink,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarMobileBar } from "@/registry/healing/blocks/sidebar-01/components/sidebar-mobile-bar"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { Button } from "@/registry/healing/ui/button"
import { useSidebar } from "@/registry/healing/ui/sidebar"

/** Nút trên thanh đầu; trong ngăn kéo điện thoại là một mục ở chân. */
const UPGRADE: SidebarNavLink = {
  title: "Upgrade",
  href: "#/settings/plan",
  icon: <BoltLightningIcon />,
}

// Thanh đầu ứng dụng hai hàng (Figma Header navigation 18266:7342, type dual-tier). Dưới 1024 px: cao 56, các mục nằm trong ngăn kéo.
export function AppHeaderDualTier() {
  const { isMobile } = useSidebar()
  const section = useCurrentSection(NAV_ITEMS)
  return (
    <>
      {isMobile ? (
        <SidebarSimple footerItems={[UPGRADE, ...SHORT_FOOTER_ITEMS]} />
      ) : null}
      <SidebarMobileBar brand={<BrandLink />} />
      <header className="bg-primary max-desktop:hidden">
        <HeaderRow>
          <BrandLink className="shrink-0" />
          <SectionLinks items={NAV_ITEMS} />
          <div className="ms-auto flex shrink-0 items-center gap-xl">
            <Button
              render={<a href={UPGRADE.href} />}
              hierarchy="secondary"
              size="sm"
              iconLeading={UPGRADE.icon}
            >
              {UPGRADE.title}
            </Button>
            <div className="flex gap-xxs">
              <HeaderIconLink item={SETTINGS} />
              <HeaderIconLink item={NOTIFICATIONS} icon={<BellIcon />} />
            </div>
            <AccountAvatar side="bottom" size="md" shape="circle" />
          </div>
        </HeaderRow>
        <HeaderRow>
          <PageLinks section={section} />
          <AppSearchField className="ms-auto w-70 shrink-0" />
        </HeaderRow>
      </header>
    </>
  )
}
