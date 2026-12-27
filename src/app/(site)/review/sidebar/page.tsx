import HouseIcon from "@healing-icons/react/outline/house"
import InboxIcon from "@healing-icons/react/outline/inbox"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/healing/ui/sidebar"

/**
 * Sidebar thu gọn có mục là một người, và danh sách đứng ngoài Sidebar với ba nền. Dùng cho tests/sidebar.spec.ts.
 */
export default function SidebarReview() {
  return (
    <div className="flex flex-col gap-3xl p-3xl">
      <SidebarProvider
        defaultOpen={false}
        keyboardShortcut={false}
        className="h-80 min-h-0"
      >
        <Sidebar aria-label="Collapsed">
          <SidebarContent className="pt-xl">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#home" />} isActive>
                  <HouseIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#phoenix" />}>
                  <Avatar size="xs">
                    <AvatarFallback>P</AvatarFallback>
                  </Avatar>
                  <span>Phoenix Baker</span>
                  <Badge size="sm">Admin</Badge>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                  <SidebarMenuBadge>12</SidebarMenuBadge>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>

      <SidebarProvider keyboardShortcut={false} className="min-h-0 gap-3xl">
        {(["white", "gray", "gray-lighter"] as const).map((surface) => (
          <SidebarMenu
            key={surface}
            surface={surface}
            aria-label={surface}
            className="w-64"
          >
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#home" />} isActive>
                <HouseIcon />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#inbox" />}>
                <InboxIcon />
                <span>Inbox</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        ))}
      </SidebarProvider>
    </div>
  )
}
