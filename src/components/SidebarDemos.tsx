"use client"

import * as React from "react"
import BellIcon from "@healing-icons/react/outline/bell"
import CalendarIcon from "@healing-icons/react/outline/calendar"
import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import HouseIcon from "@healing-icons/react/outline/house"
import InboxIcon from "@healing-icons/react/outline/inbox"
import PlusIcon from "@healing-icons/react/outline/plus"
import StarIcon from "@healing-icons/react/outline/star"
import UsersIcon from "@healing-icons/react/outline/users"

import { cn } from "@/registry/healing/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/healing/ui/collapsible"
import { Dot } from "@/registry/healing/ui/dot"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRailButton,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/registry/healing/ui/sidebar"

// Demo trang Sidebar: khung cao 560 thay cho cả màn hình (SidebarProvider mặc định min-h-svh).
const FRAME = "min-h-0 h-140 overflow-hidden rounded-xl border border-secondary print:break-inside-avoid"

function Brand() {
  const { state, isMobile } = useSidebar()
  const short = state === "collapsed" && !isMobile
  return (
    <div className="flex items-center gap-md">
      <span aria-hidden className="flex size-6 items-center justify-center rounded-md bg-brand-solid text-xs font-bold text-white">
        H
      </span>
      {short ? null : <span className="text-md font-semibold text-primary">Healing</span>}
    </div>
  )
}

/** Logo và nút thu gọn cùng nằm trong đầu thanh (Figma showCollapse): thu gọn thì nút thay chỗ logo. */
function BrandWithTrigger() {
  const { state, isMobile } = useSidebar()
  return (
    <div className="flex items-center justify-between">
      {state === "collapsed" && !isMobile ? null : <Brand />}
      {isMobile ? null : <SidebarTrigger />}
    </div>
  )
}

/** triggerInBar: nút thu gọn nằm trong thanh, đầu trang chỉ còn nút mở menu trên điện thoại. */
function Main({ title, triggerInBar }: { title: string; triggerInBar?: boolean }) {
  const { shortcut } = useSidebar()
  return (
    <SidebarInset>
      <header className="flex h-14 items-center gap-md border-b border-secondary px-2xl">
        <SidebarTrigger className={triggerInBar ? "tablet:hidden" : undefined} />
        <h3 className="text-sm font-semibold text-primary">{title}</h3>
      </header>
      <div className="flex-1 p-2xl text-sm text-tertiary">
        Nội dung trang. {shortcut ? "Ctrl hoặc ⌘ + B" : "Bấm nút trên đầu"} để thu gọn, mở rộng thanh bên.
      </div>
    </SidebarInset>
  )
}

const PROJECTS = ["Ứng dụng di động", "Website", "Design system"]

/** Mặc định: flush, thu gọn còn icon, nhóm con mở bằng Collapsible, badge, chân thanh. */
export function SidebarDemo() {
  const [current, setCurrent] = React.useState("Tổng quan")
  const go = (name: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrent(name)
  }
  const item = (name: string, icon: React.ReactNode, badge?: number) => (
    <SidebarMenuItem key={name}>
      <SidebarMenuButton render={<a href="#default" />} isActive={current === name} onClick={go(name)}>
        {icon}
        <span>{name}</span>
        {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
  return (
    <SidebarProvider className={FRAME}>
      <Sidebar aria-label="Ứng dụng">
        <SidebarHeader>
          <Brand />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {item("Tổng quan", <HouseIcon />)}
            {item("Hộp thư", <InboxIcon />, 12)}
            <Collapsible defaultOpen render={<SidebarMenuItem />}>
              <CollapsibleTrigger render={<SidebarMenuButton />}>
                <FolderIcon />
                <span>Dự án</span>
                <ChevronDownIcon className="ms-auto size-4! transition-transform group-data-panel-open/menu-button:rotate-180 motion-reduce:transition-none" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {PROJECTS.map((p) => (
                    <SidebarMenuSubItem key={p}>
                      <SidebarMenuSubButton href="#default" isActive={current === p} onClick={go(p)}>
                        <span>{p}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
            {item("Lịch", <CalendarIcon />)}
            {item("Báo cáo", <ChartBarIcon />)}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            {item("Thông báo", <BellIcon />, 3)}
            {item("Cài đặt", <GearIcon />)}
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <Main title={current} />
    </SidebarProvider>
  )
}

/** Nhóm có tên (sections-subheadings), nút thêm ở tên nhóm, đường kẻ (sections-dividers), kiểu floating trên nền xám. */
export function SidebarSectionsDemo() {
  return (
    <SidebarProvider keyboardShortcut={false} className={`${FRAME} bg-secondary`}>
      <Sidebar variant="floating" collapsible="none" aria-label="Nhóm">
        <SidebarHeader>
          <Brand />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Không gian làm việc</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#sections" />} isActive>
                  <HouseIcon />
                  <span>Tổng quan</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#sections" />}>
                  <UsersIcon />
                  <span>Thành viên</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel action={<SidebarMenuAction icon={<PlusIcon />} accessibleLabel="Thêm dự án" />}>
              Dự án
            </SidebarGroupLabel>
            <SidebarMenu>
              {PROJECTS.map((p) => (
                <SidebarMenuItem key={p}>
                  <SidebarMenuButton render={<a href="#sections" />}>
                    <FolderIcon />
                    <span>{p}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#sections" />}>
                <StarIcon />
                <span>Đã ghim</span>
              </SidebarMenuButton>
              <SidebarMenuAction icon={<PlusIcon />} accessibleLabel="Ghim trang" />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex-1 p-2xl text-sm text-tertiary">Nền trang bg-secondary, thanh bên floating lùi 4 px.</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

/** Bắt đầu ở trạng thái thu gọn (Figma slim): chỉ icon 36, rê chuột hoặc focus hiện tooltip bên phải. */
export function SidebarSlimDemo() {
  return (
    <SidebarProvider defaultOpen={false} keyboardShortcut={false} className={FRAME}>
      <Sidebar aria-label="Thu gọn">
        <SidebarHeader>
          <Brand />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#slim" />} isActive>
                <HouseIcon />
                <span>Tổng quan</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#slim" />}>
                <InboxIcon />
                <span>Hộp thư</span>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#slim" />}>
                <CalendarIcon />
                <span>Lịch</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <Main title="Tổng quan" />
    </SidebarProvider>
  )
}

const RAIL = [
  { id: "home", label: "Trang chủ", icon: <HouseIcon /> },
  { id: "inbox", label: "Hộp thư", icon: <InboxIcon /> },
  { id: "calendar", label: "Lịch", icon: <CalendarIcon /> },
  { id: "reports", label: "Báo cáo", icon: <ChartBarIcon /> },
] as const

/** Nền của thanh (Figma Nav item surface): gray có trang hiện tại sẫm hơn nền, gray-lighter có trang hiện tại nổi lên. */
export function SidebarSurfaceDemo() {
  return (
    <div className="flex flex-col gap-2xl">
      <SurfaceFrame surface="gray" />
      <SurfaceFrame surface="gray-lighter" />
    </div>
  )
}

function SurfaceFrame({ surface }: { surface: "gray" | "gray-lighter" }) {
  const [current, setCurrent] = React.useState("Tổng quan")
  const go = (name: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrent(name)
  }
  return (
    <SidebarProvider keyboardShortcut={false} className={`${FRAME} h-100`}>
      <Sidebar surface={surface} aria-label={`Nền ${surface}`}>
        <SidebarHeader>
          <BrandWithTrigger />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#surface" />} isActive={current === "Tổng quan"} onClick={go("Tổng quan")}>
                <HouseIcon />
                <span>Tổng quan</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="#surface" />} isActive={current === "Hộp thư"} onClick={go("Hộp thư")}>
                <InboxIcon />
                <span>Hộp thư</span>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuButton>
              <SidebarMenuAction icon={<PlusIcon />} accessibleLabel="Soạn thư" />
            </SidebarMenuItem>
            <Collapsible defaultOpen render={<SidebarMenuItem />}>
              <CollapsibleTrigger render={<SidebarMenuButton />}>
                <FolderIcon />
                <span>Dự án</span>
                <ChevronDownIcon className="ms-auto size-4! transition-transform group-data-panel-open/menu-button:rotate-180 motion-reduce:transition-none" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {PROJECTS.map((p) => (
                    <SidebarMenuSubItem key={p}>
                      <SidebarMenuSubButton href="#surface" isActive={current === p} onClick={go(p)}>
                        <span>{p}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <Main title={current} triggerInBar />
    </SidebarProvider>
  )
}

const CHATS = [
  { name: "Nhóm thiết kế", unread: 4 },
  { name: "Hỗ trợ khách hàng", unread: 1 },
  { name: "Vận hành", unread: 0 },
  { name: "Ý tưởng mới", unread: 0 },
]

/** Chấm đầu mục (Figma showDot, chat): chấm đặc là có tin mới, vòng rỗng là đã đọc; chữ ẩn đọc số tin cho trình đọc màn hình. */
export function SidebarDotDemo() {
  const [current, setCurrent] = React.useState("Vận hành")
  return (
    <SidebarProvider keyboardShortcut={false} className={`${FRAME} h-80`}>
      <Sidebar aria-label="Hội thoại">
        <SidebarHeader>
          <Brand />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Hội thoại</SidebarGroupLabel>
            <SidebarMenu>
              {CHATS.map((c) => (
                <SidebarMenuItem key={c.name}>
                  <SidebarMenuButton
                    render={<a href="#dot" />}
                    isActive={current === c.name}
                    onClick={(e) => {
                      e.preventDefault()
                      setCurrent(c.name)
                    }}
                  >
                    <Dot size="md" color="brand" variant={c.unread ? "solid" : "outline"} className="p-px" />
                    <ChatBubbleIcon />
                    <span>
                      {c.name}
                      {c.unread ? <span className="sr-only"> ({c.unread} tin chưa đọc)</span> : null}
                    </span>
                    {c.unread ? <SidebarMenuBadge aria-hidden>{c.unread}</SidebarMenuBadge> : null}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <Main title={current} />
    </SidebarProvider>
  )
}

/** Rail dọc (Figma Nav item (vertical)): full trên nền trắng, icon trên rail nền xám. */
export function SidebarRailDemo() {
  const [active, setActive] = React.useState("home")
  return (
    <div className="flex gap-4xl">
      {(["full", "icon"] as const).map((variant) => (
        <nav
          key={variant}
          aria-label={variant === "full" ? "Rail nền trắng" : "Rail nền xám"}
          className={cn(
            "rounded-xl border border-secondary p-md",
            variant === "full" ? "w-25 bg-primary" : "w-22 bg-secondary-alt"
          )}
        >
          <SidebarMenu className="gap-md">
            {RAIL.map((r) => (
              <SidebarMenuItem key={r.id}>
                <SidebarRailButton variant={variant} icon={r.icon} isActive={active === r.id} onClick={() => setActive(r.id)}>
                  {r.label}
                </SidebarRailButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      ))}
    </div>
  )
}
