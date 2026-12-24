"use client"

import * as React from "react"
import {
  AsteriskIcon,
  ChartColumnIcon,
  ChartPieIcon,
  CheckboxCheckedIcon,
  ChevronDownIcon,
  ChevronExpandYIcon,
  GearIcon,
  GridLayoutRowsIcon,
  House2Icon,
  MagnifierIcon,
  MsgsIcon,
  RectLayoutGridIcon,
  ShareUpRightIcon,
  UsersIcon,
} from "@healing-icons/react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/healing/ui/collapsible"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { Kbd } from "@/registry/healing/ui/kbd"
import { Link } from "@/registry/healing/ui/link"
import { Meter } from "@/registry/healing/ui/meter"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/registry/healing/ui/sidebar"

// Thanh bên của block app-shell-01 (Figma App shell 19136:1355, Sidebar type simple flush): đầu thanh logo và ô tìm sm;
// sáu mục có nhóm con mở bằng Collapsible; chân thanh Settings, Support, Documentation, thẻ nổi bật (.Nav featured card) và
// thẻ tài khoản (.Nav account card). Thay NAV, tên, email bằng dữ liệu của sản phẩm.

type NavItem = { title: string; icon: React.ReactNode; badge?: number; items: string[] }

const NAV: NavItem[] = [
  { title: "Home", icon: <House2Icon />, items: ["Activity", "Notifications"] },
  { title: "Dashboard", icon: <ChartColumnIcon />, items: ["Overview", "Revenue"] },
  { title: "Projects", icon: <GridLayoutRowsIcon />, items: ["Healing UI", "Website", "Mobile app"] },
  { title: "Tasks", icon: <CheckboxCheckedIcon />, badge: 8, items: ["My tasks", "Assigned"] },
  { title: "Reports", icon: <ChartPieIcon />, items: ["Analytics", "Exports"] },
  { title: "Users", icon: <UsersIcon />, items: ["Members", "Teams"] },
]

/** current: tên mục con đang mở (nhóm chứa nó mở sẵn), hoặc "Settings". */
export function AppSidebar({ current }: { current: string }) {
  const [showCard, setShowCard] = React.useState(true)
  const accountRef = React.useRef<HTMLButtonElement>(null)
  // Đóng thẻ thì nút vừa bấm biến mất: chuyển focus sang nút kế tiếp để người dùng bàn phím không bị về đầu trang.
  const dismissCard = () => {
    setShowCard(false)
    accountRef.current?.focus()
  }
  return (
    <Sidebar collapsible="none">
      <SidebarHeader>
        <a href="#home" className="flex items-center gap-sm rounded-sm outline-none focus-visible:shadow-focus-ring">
          {/* Logo sản phẩm: thay khối này bằng logo thật (Figma Logo md). */}
          <span aria-hidden className="flex size-6 items-center justify-center rounded-sm bg-brand-solid text-fg-white">
            <AsteriskIcon className="size-4" />
          </span>
          <span className="text-md font-semibold text-primary">Healing UI</span>
        </a>
        <InputGroup size="sm">
          <InputGroupAddon>
            <MagnifierIcon />
          </InputGroupAddon>
          <InputGroupInput type="search" aria-label="Search" placeholder="Search" />
          <InputGroupAddon align="inline-end">
            <Kbd mod aria-hidden="true">
              K
            </Kbd>
          </InputGroupAddon>
        </InputGroup>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {NAV.map((item) => {
            const open = item.items.includes(current)
            return (
              <Collapsible key={item.title} defaultOpen={open} render={<SidebarMenuItem />}>
                <CollapsibleTrigger render={<SidebarMenuButton />}>
                  {item.icon}
                  <span>{item.title}</span>
                  {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
                  <ChevronDownIcon
                    className={`size-4! transition-transform group-data-panel-open/menu-button:rotate-180 motion-reduce:transition-none ${item.badge ? "" : "ml-auto"}`}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items.map((sub) => (
                      <SidebarMenuSubItem key={sub}>
                        <SidebarMenuSubButton href={`#${sub.toLowerCase().replace(/\s+/g, "-")}`} isActive={sub === current}>
                          <span>{sub}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#settings" />} isActive={current === "Settings"}>
              <GearIcon />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#support" />}>
              <MsgsIcon />
              <span>Support</span>
              <Badge type="modern" size="sm" color="success" dot className="ml-auto">
                Online
              </Badge>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#documentation" target="_blank" rel="noreferrer" />}>
              <RectLayoutGridIcon />
              <span>Documentation</span>
              <ShareUpRightIcon className="ml-auto size-4!" />
              <span className="sr-only">(opens in a new tab)</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {showCard ? (
          <section aria-labelledby="sidebar-card-title" className="relative flex flex-col gap-2xl rounded-xl bg-secondary p-2xl forced-edge">
            <CloseButton size="sm" accessibleLabel="Dismiss" className="absolute top-md right-md" onClick={dismissCard} />
            <div className="flex flex-col gap-xs pr-4xl">
              <h2 id="sidebar-card-title" className="text-sm font-semibold text-primary">
                Storage almost full
              </h2>
              <p className="text-sm text-tertiary">You have used 80% of your 10 GB plan.</p>
            </div>
            <Meter shape="bar" labelPosition="none" label="Storage used" value={8} max={10} valueText="8 GB of 10 GB" />
            <div className="flex gap-xl">
              <Link href="#dismiss" size="sm" hierarchy="gray" onClick={(e) => (e.preventDefault(), dismissCard())}>
                Dismiss
              </Link>
              <Link href="#upgrade" size="sm">
                Upgrade plan
              </Link>
            </div>
          </section>
        ) : null}

        {/* Nút đổi tài khoản ở góc trên bên phải (Figma: absolute, cách 8) để dòng email có trọn bề ngang. */}
        <div className="relative flex items-center gap-md rounded-xl bg-primary-alt p-xl inset-ring inset-ring-(--color-border-secondary)">
          <Avatar size="lg">
            <AvatarFallback>OR</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col text-sm">
            <span className="truncate pr-4xl font-semibold text-primary">Olivia Rhye</span>
            <span className="truncate text-tertiary">olivia@example.com</span>
          </div>
          <ButtonUtility
            ref={accountRef}
            size="2xs"
            hierarchy="tertiary"
            icon={<ChevronExpandYIcon />}
            accessibleLabel="Switch account"
            className="absolute top-md right-md"
          />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

