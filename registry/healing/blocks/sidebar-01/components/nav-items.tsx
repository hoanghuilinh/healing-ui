import type { ReactNode } from "react"
import ArchiveIcon from "@healing-icons/react/outline/archive"
import BellIcon from "@healing-icons/react/outline/bell"
import BookmarkIcon from "@healing-icons/react/outline/bookmark"
import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import ChartLineIcon from "@healing-icons/react/outline/chart-line"
import ChartPieIcon from "@healing-icons/react/outline/chart-pie"
import ChartTrendUpIcon from "@healing-icons/react/outline/chart-trend-up"
import CheckboxCheckedIcon from "@healing-icons/react/outline/checkbox-checked"
import ClockRotateClockwiseIcon from "@healing-icons/react/outline/clock-rotate-clockwise"
import ExportIcon from "@healing-icons/react/outline/export"
import FocusIcon from "@healing-icons/react/outline/focus"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import GridLayoutRowsIcon from "@healing-icons/react/outline/grid-layout-rows"
import House2Icon from "@healing-icons/react/outline/house-2"
import InboxIcon from "@healing-icons/react/outline/inbox"
import LifeRingIcon from "@healing-icons/react/outline/life-ring"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import NotificationIcon from "@healing-icons/react/outline/notification"
import RectLayoutGridIcon from "@healing-icons/react/outline/rect-layout-grid"
import SquareUserIcon from "@healing-icons/react/outline/square-user"
import StarIcon from "@healing-icons/react/outline/star"
import TogglesIcon from "@healing-icons/react/outline/toggles"
import UserGroupIcon from "@healing-icons/react/outline/user-group"
import UserIcon from "@healing-icons/react/outline/user"
import UserPlusIcon from "@healing-icons/react/outline/user-plus"
import UsersIcon from "@healing-icons/react/outline/users"

import { Badge } from "@/registry/healing/ui/badge"

// Dữ liệu mẫu của các thanh bên và thanh đầu ứng dụng: thay bằng các trang của sản phẩm. Số đếm của một mục là tổng các mục con.

export type SidebarNavLink = {
  title: string
  href: string
  icon?: ReactNode
  /** Số đếm cuối dòng, đọc kèm countLabel: "8 open". */
  count?: number
  countLabel?: string
  /** Nhãn cuối dòng, ví dụ Badge trạng thái. */
  badge?: ReactNode
  /** Mở ở tab mới. */
  external?: boolean
}

/** Mục có items là nút mở nhóm, không có href. */
export type SidebarNavItem =
  | (SidebarNavLink & { items?: undefined })
  | (Omit<SidebarNavLink, "href" | "external"> & {
      href?: undefined
      items: SidebarNavLink[]
      /** Mở sẵn trên máy tính dù trang đang mở không nằm trong nhóm. */
      defaultOpen?: boolean
    })

/** Trang mở đầu tiên, cũng là nơi logo dẫn về. */
export const HOME_PATH = "#/dashboard"

/** Hai trang có mặt ở nhiều chỗ: trong danh sách, và là nút chỉ có icon trên thanh đầu. */
export const NOTIFICATIONS: SidebarNavLink = {
  title: "Notifications",
  href: "#/dashboard/notifications",
  icon: <NotificationIcon />,
  count: 10,
  countLabel: "unread",
}
export const SETTINGS: SidebarNavLink = {
  title: "Settings",
  href: "#/settings",
  icon: <GearIcon />,
}

export const NAV_ITEMS: SidebarNavItem[] = [
  {
    title: "Home",
    icon: <House2Icon />,
    items: [
      { title: "For you", href: "#/home", icon: <UserIcon /> },
      { title: "Activity", href: "#/home/activity", icon: <BellIcon /> },
      { title: "Saved", href: "#/home/saved", icon: <BookmarkIcon /> },
    ],
  },
  {
    title: "Dashboard",
    icon: <ChartColumnIcon />,
    items: [
      { title: "Overview", href: HOME_PATH, icon: <FocusIcon /> },
      NOTIFICATIONS,
      {
        title: "Analytics",
        href: "#/dashboard/analytics",
        icon: <ChartTrendUpIcon />,
      },
      {
        title: "Favorites",
        href: "#/dashboard/favorites",
        icon: <StarIcon />,
      },
      {
        title: "History",
        href: "#/dashboard/history",
        icon: <ClockRotateClockwiseIcon />,
      },
      {
        title: "Members",
        href: "#/dashboard/members",
        icon: <SquareUserIcon />,
      },
      {
        title: "Preferences",
        href: "#/dashboard/preferences",
        icon: <TogglesIcon />,
      },
    ],
  },
  {
    title: "Projects",
    icon: <GridLayoutRowsIcon />,
    items: [
      {
        title: "Healing UI",
        href: "#/projects/healing-ui",
        icon: <FolderIcon />,
      },
      { title: "Website", href: "#/projects/website", icon: <FolderIcon /> },
      {
        title: "Mobile app",
        href: "#/projects/mobile-app",
        icon: <FolderIcon />,
      },
      { title: "Archived", href: "#/projects/archived", icon: <ArchiveIcon /> },
    ],
  },
  {
    title: "Tasks",
    icon: <CheckboxCheckedIcon />,
    count: 8,
    countLabel: "open",
    items: [
      {
        title: "My tasks",
        href: "#/tasks",
        icon: <UserIcon />,
        count: 5,
        countLabel: "open",
      },
      {
        title: "Assigned",
        href: "#/tasks/assigned",
        icon: <InboxIcon />,
        count: 3,
        countLabel: "open",
      },
    ],
  },
  {
    title: "Reports",
    icon: <ChartPieIcon />,
    items: [
      { title: "Sales", href: "#/reports", icon: <ChartLineIcon /> },
      { title: "Exports", href: "#/reports/exports", icon: <ExportIcon /> },
    ],
  },
  {
    title: "Users",
    icon: <UsersIcon />,
    items: [
      { title: "All users", href: "#/users", icon: <UsersIcon /> },
      { title: "Teams", href: "#/users/teams", icon: <UserGroupIcon /> },
      { title: "Invites", href: "#/users/invites", icon: <UserPlusIcon /> },
    ],
  },
]

export const FOOTER_ITEMS: SidebarNavItem[] = [
  SETTINGS,
  {
    title: "Support",
    href: "#/support",
    icon: <MsgsIcon />,
    badge: (
      <Badge type="modern" size="sm" color="success" dot>
        Online
      </Badge>
    ),
  },
  {
    title: "Documentation",
    href: "#/documentation",
    icon: <RectLayoutGridIcon />,
    external: true,
  },
]

/** Chân thanh rút gọn, cho các thanh bên có cột thứ hai. */
export const SHORT_FOOTER_ITEMS: SidebarNavItem[] = [
  { title: "Support", href: "#/support", icon: <LifeRingIcon /> },
  SETTINGS,
]

/** Tên trang theo địa chỉ, kèm tên nhóm chứa nó. Địa chỉ không có trong danh sách thì lấy đoạn cuối: "#/settings/plan" thành "Plan". */
export function findPage(
  path: string,
  items: readonly SidebarNavItem[] = [...NAV_ITEMS, ...FOOTER_ITEMS]
): { title: string; parent?: string } {
  for (const item of items) {
    if (item.href === path) return { title: item.title }
    const page = item.items?.find((link) => link.href === path)
    if (page) return { title: page.title, parent: item.title }
  }
  const words = path.split("/").pop()?.replaceAll("-", " ") ?? ""
  return { title: words.charAt(0).toUpperCase() + words.slice(1) }
}
