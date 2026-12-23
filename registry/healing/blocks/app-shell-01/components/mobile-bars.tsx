"use client"

import {
  BellIcon,
  ChartColumnIcon,
  ChartPieIcon,
  CircleQuestionIcon,
  DotsVerticalIcon,
  GearIcon,
  House2Icon,
  LayoutSidebarIcon,
  MagnifierIcon,
} from "@healing-icons/react"

import type { PageAction } from "@/registry/healing/blocks/app-shell-01/components/page-actions"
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
          icon={<LayoutSidebarIcon />}
          accessibleLabel="Open menu"
          aria-expanded={openMobile}
          onClick={toggleSidebar}
          className="-ml-xl"
        />
      }
      trailing={
        <>
          <IconButton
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
              <MenuItem>
                <BellIcon aria-hidden />
                Notifications
                <Badge size="sm" color="error" className="ml-auto">
                  New
                </Badge>
              </MenuItem>
              <MenuItem>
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
  { label: "Home", icon: <House2Icon /> },
  { label: "Dashboard", icon: <ChartColumnIcon /> },
  { label: "Reports", icon: <ChartPieIcon /> },
  { label: "Settings", icon: <GearIcon /> },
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
          href={`#${tab.label.toLowerCase()}`}
          icon={tab.icon}
          label={tab.label}
          selected={tab.label === current}
        />
      ))}
    </TabBar>
  )
}
