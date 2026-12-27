import CalendarIcon from "@healing-icons/react/outline/calendar"
import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import ChartPieIcon from "@healing-icons/react/outline/chart-pie"
import CheckboxCheckedIcon from "@healing-icons/react/outline/checkbox-checked"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import FileContentIcon from "@healing-icons/react/outline/file-content"
import GridLayoutRowsIcon from "@healing-icons/react/outline/grid-layout-rows"
import UsersIcon from "@healing-icons/react/outline/users"

import type { SidebarNavLink } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import type { NavSection } from "@/registry/healing/blocks/sidebar-04/components/sidebar-subheadings"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"

/** Một người trong nhóm Members: ảnh, tên, vai trò; bấm mở trang của người đó. */
function member(name: string, role: string): SidebarNavLink {
  return {
    title: name,
    href: `#/members/${name.toLowerCase().replaceAll(" ", "-")}`,
    icon: (
      <Avatar size="xs" aria-hidden>
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
    ),
    badge: (
      <>
        <Badge type="modern" size="sm">
          {role}
        </Badge>
        <ChevronRightIcon className="ms-xs size-4! rtl:-scale-x-100" />
      </>
    ),
  }
}

// Dữ liệu mẫu: ba nhóm có tên.
export const SECTIONS: NavSection[] = [
  {
    title: "General",
    items: [
      { title: "Dashboard", href: "#/dashboard", icon: <ChartColumnIcon /> },
      { title: "Projects", href: "#/projects", icon: <GridLayoutRowsIcon /> },
      { title: "Documents", href: "#/documents", icon: <FileContentIcon /> },
      { title: "Calendar", href: "#/calendar", icon: <CalendarIcon /> },
    ],
  },
  {
    title: "Workspace",
    items: [
      { title: "Reports", href: "#/reports", icon: <ChartPieIcon /> },
      {
        title: "Tasks",
        href: "#/tasks",
        icon: <CheckboxCheckedIcon />,
        badge: (
          <Badge type="modern" size="sm">
            8<span className="sr-only"> open</span>
          </Badge>
        ),
      },
      { title: "Users", href: "#/users", icon: <UsersIcon /> },
    ],
  },
  {
    title: "Members",
    items: [
      member("Phoenix Baker", "Admin"),
      member("Lana Steiner", "Editor"),
      member("Demi Wilkinson", "Viewer"),
      member("Candice Wu", "Viewer"),
    ],
  },
]
