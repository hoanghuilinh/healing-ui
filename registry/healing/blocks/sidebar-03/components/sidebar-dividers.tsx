import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import ChartPieIcon from "@healing-icons/react/outline/chart-pie"
import FolderIcon from "@healing-icons/react/outline/folder"
import GridLayoutRowsIcon from "@healing-icons/react/outline/grid-layout-rows"
import House2Icon from "@healing-icons/react/outline/house-2"

import { AccountCard } from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import {
  FOOTER_ITEMS,
  type SidebarNavItem,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarNav } from "@/registry/healing/blocks/sidebar-01/components/sidebar-nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
  type SidebarProps,
} from "@/registry/healing/ui/sidebar"

// Dữ liệu mẫu, ba nhóm cách nhau bằng vạch ngăn. Số tệp của All files là tổng ba thư mục dưới.
const MAIN: SidebarNavItem[] = [
  { title: "Home", href: "#/home", icon: <House2Icon /> },
  { title: "Dashboard", href: "#/dashboard", icon: <ChartColumnIcon /> },
  { title: "Projects", href: "#/projects", icon: <GridLayoutRowsIcon /> },
]

const FOLDERS: SidebarNavItem[] = [
  {
    title: "Folders",
    icon: <FolderIcon />,
    defaultOpen: true,
    items: [
      {
        title: "All files",
        href: "#/folders",
        count: 18,
        countLabel: "files",
      },
      {
        title: "Recent",
        href: "#/folders/recent",
        count: 8,
        countLabel: "files",
      },
      {
        title: "Favorites",
        href: "#/folders/favorites",
        count: 6,
        countLabel: "files",
      },
      {
        title: "Shared",
        href: "#/folders/shared",
        count: 4,
        countLabel: "files",
      },
    ],
  },
]

const MORE: SidebarNavItem[] = [
  { title: "Reports", href: "#/reports", icon: <ChartPieIcon /> },
  ...FOOTER_ITEMS,
]

export const DIVIDED_ITEMS = [...MAIN, ...FOLDERS, ...MORE]

// Một cột, các nhóm cách nhau bằng vạch ngăn (Figma Sidebar, type sections-dividers).
export function SidebarDividers({ variant }: Pick<SidebarProps, "variant">) {
  return (
    <Sidebar collapsible="none" variant={variant} className="print:hidden">
      <SidebarHeader>
        <BrandLink />
        <AppSearchField />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav items={MAIN} />
        <SidebarSeparator />
        <SidebarNav items={FOLDERS} />
        <SidebarSeparator />
        <SidebarNav items={MORE} />
      </SidebarContent>
      <SidebarFooter>
        <AccountCard />
      </SidebarFooter>
    </Sidebar>
  )
}
