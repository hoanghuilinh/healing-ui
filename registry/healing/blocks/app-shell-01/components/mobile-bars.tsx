"use client"

import BellIcon from "@healing-icons/react/outline/bell"
import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import ChartPieIcon from "@healing-icons/react/outline/chart-pie"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import GearIcon from "@healing-icons/react/outline/gear"
import House2Icon from "@healing-icons/react/outline/house-2"
import LayoutSidebarIcon from "@healing-icons/react/outline/layout-sidebar"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import type { PageAction } from "@/registry/healing/blocks/app-shell-01/components/page-actions"
import { useSearchTrigger } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import {
  HOME_PATH,
  NOTIFICATIONS,
  SETTINGS,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { AppBar } from "@/registry/healing/ui/app-bar"
import { Badge } from "@/registry/healing/ui/badge"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import { useSidebar } from "@/registry/healing/ui/sidebar"
import { TabBar, TabBarItem } from "@/registry/healing/ui/tab-bar"

// Hai thanh của khung ứng dụng trên điện thoại (Figma App shell mobile, top=bar, bottom=tab-bar). Thanh tab chỉ có bốn mục chính nên
// nút Open menu ở đầu trang mở cả thanh bên; menu ba chấm giữ hành động của trang, thông báo và trợ giúp.

type MobileAppBarProps = {
  title: string
  /** Có dòng phụ thì tiêu đề lớn nằm dưới hàng nút (Navigation bar large-title). */
  subtitle?: string
  actions: readonly PageAction[]
  className?: string
}

export function MobileAppBar({
  title,
  subtitle,
  actions,
  className,
}: MobileAppBarProps) {
  const { openMobile, toggleSidebar } = useSidebar()
  return (
    <AppBar
      variant={subtitle ? "large-title" : "default"}
      material={subtitle ? "none" : "solid"}
      divider={!subtitle}
      title={title}
      subtitle={subtitle}
      className={className}
      leading={
        <IconButton
          size="lg"
          hierarchy="tertiary"
          icon={<LayoutSidebarIcon className="rtl:-scale-x-100" />}
          accessibleLabel="Open menu"
          aria-expanded={openMobile}
          onClick={toggleSidebar}
          className="-ms-xl"
        />
      }
      trailing={
        <>
          <IconButton
            {...useSearchTrigger()}
            size="lg"
            hierarchy="tertiary"
            icon={<MagnifierIcon />}
            accessibleLabel="Search"
          />
          <Menu>
            <MenuTrigger
              render={
                <IconButton
                  size="lg"
                  hierarchy="tertiary"
                  icon={<DotsVerticalIcon />}
                  accessibleLabel="More options, new notifications"
                  dot
                />
              }
            />
            <MenuContent align="end">
              {[...actions]
                .sort((a, b) => Number(!!b.primary) - Number(!!a.primary))
                .map((action) => (
                  <MenuItem key={action.label} onClick={action.onSelect}>
                    {action.icon}
                    {action.label}
                  </MenuItem>
                ))}
              {actions.length > 0 ? <MenuSeparator /> : null}
              <MenuItem render={<a href={NOTIFICATIONS.href} />}>
                <BellIcon aria-hidden />
                Notifications
                <Badge size="sm" color="error" className="ms-auto">
                  {NOTIFICATIONS.count} new
                </Badge>
              </MenuItem>
              <MenuItem render={<a href="#/support" />}>
                <CircleQuestionIcon aria-hidden />
                Help
              </MenuItem>
            </MenuContent>
          </Menu>
        </>
      }
    />
  )
}

const TABS = [
  { label: "Home", href: "#/home", icon: <House2Icon /> },
  { label: "Dashboard", href: HOME_PATH, icon: <ChartColumnIcon /> },
  { label: "Reports", href: "#/reports", icon: <ChartPieIcon /> },
  { label: "Settings", href: SETTINGS.href, icon: <GearIcon /> },
] as const

export type AppTab = (typeof TABS)[number]["label"]

type MobileTabBarProps = {
  /** Mục chứa trang hiện tại. */
  current: AppTab
  className?: string
}

export function MobileTabBar({ current, className }: MobileTabBarProps) {
  return (
    <TabBar aria-label="Main sections" className={className}>
      {TABS.map((tab) => (
        <TabBarItem
          key={tab.label}
          href={tab.href}
          icon={tab.icon}
          label={tab.label}
          selected={tab.label === current}
        />
      ))}
    </TabBar>
  )
}
