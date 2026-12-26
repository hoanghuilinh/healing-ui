import * as React from "react"
import {
  CalendarIcon,
  ChartColumnIcon,
  ChartPieIcon,
  CheckboxCheckedIcon,
  ChevronRightIcon,
  FileContentIcon,
  GridLayoutRowsIcon,
  UsersIcon,
} from "@healing-icons/react"

import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { AppSearchButton } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import type { SidebarNavLink } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarNav } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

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
        <ChevronRightIcon className="ms-xs size-4!" />
      </>
    ),
  }
}

// Dữ liệu mẫu: ba nhóm có tên.
export const SECTIONS: { title: string; items: SidebarNavLink[] }[] = [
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

// Một cột, mỗi nhóm có tên ở trên (Figma Sidebar, type sections-subheadings).
export function SidebarSubheadings({ variant }: Pick<SidebarProps, "variant">) {
  const id = React.useId()
  return (
    <Sidebar collapsible="none" variant={variant}>
      <SidebarHeader className="flex-row items-center justify-between">
        <BrandLink />
        <AppSearchButton className="-my-xxs -me-xs" />
      </SidebarHeader>
      <SidebarContent>
        {SECTIONS.map(({ title, items }) => (
          <SidebarGroup key={title}>
            <SidebarGroupLabel id={`${id}-${title}`}>{title}</SidebarGroupLabel>
            <SidebarNav items={items} aria-labelledby={`${id}-${title}`} />
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <AccountCard />
      </SidebarFooter>
    </Sidebar>
  )
}
