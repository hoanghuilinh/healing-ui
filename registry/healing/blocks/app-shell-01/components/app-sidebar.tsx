"use client"

import * as React from "react"
import {
  ArrowUpRightIcon,
  AsteriskIcon,
  ChartColumnIcon,
  ChartPieIcon,
  CheckListIcon,
  ChevronDownIcon,
  ChevronExpandYIcon,
  CircleQuestionIcon,
  FolderIcon,
  GearIcon,
  HouseIcon,
  LifeRingIcon,
  MagnifierIcon,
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
import { Progress } from "@/registry/healing/ui/progress"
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
// sáu mục có nhóm con mở bằng Collapsible; chân thanh Support, Settings, Help, thẻ nổi bật (.Nav featured card) và thẻ tài
// khoản (.Nav account card). Thay NAV, tên, email bằng dữ liệu của sản phẩm.

type NavItem = { title: string; icon: React.ReactNode; badge?: number; items: string[] }

const NAV: NavItem[] = [
  { title: "Home", icon: <HouseIcon />, items: ["Activity", "Notifications"] },
  { title: "Dashboard", icon: <ChartColumnIcon />, items: ["Overview", "Revenue"] },
  { title: "Projects", icon: <FolderIcon />, items: ["Healing UI", "Website", "Mobile app"] },
  { title: "Tasks", icon: <CheckListIcon />, badge: 8, items: ["My tasks", "Assigned"] },
  { title: "Reporting", icon: <ChartPieIcon />, items: ["Analytics", "Exports"] },
  { title: "Users", icon: <UsersIcon />, items: ["Members", "Teams"] },
]

/** current: tên mục con đang mở (nhóm chứa nó mở sẵn), hoặc "Settings". */
export function AppSidebar({ current }: { current: string }) {
  const [showCard, setShowCard] = React.useState(true)
  return (
    <Sidebar aria-label="Main" collapsible="none">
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
            <SidebarMenuButton render={<a href="#support" />}>
              <LifeRingIcon />
              <span>Support</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#settings" />} isActive={current === "Settings"}>
              <GearIcon />
              <span>Settings</span>
              <Badge type="modern" size="sm" color="success" dot className="ml-auto">
                Online
              </Badge>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#help" target="_blank" rel="noreferrer" />}>
              <CircleQuestionIcon />
              <span>Help</span>
              <ArrowUpRightIcon className="ml-auto size-4!" />
              <span className="sr-only">(opens in a new tab)</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {showCard ? (
          <section aria-labelledby="sidebar-card-title" className="relative flex flex-col gap-2xl rounded-xl bg-secondary p-2xl">
            <CloseButton size="sm" accessibleLabel="Dismiss" className="absolute top-md right-md" onClick={() => setShowCard(false)} />
            <div className="flex flex-col gap-xs pr-4xl">
              <h2 id="sidebar-card-title" className="text-sm font-semibold text-primary">
                Used space
              </h2>
              <p className="text-sm text-tertiary">Your team has used 80% of your available space. Need more?</p>
            </div>
            <Progress value={80} size="md" aria-label="Used space" />
            <div className="flex gap-xl">
              <Link href="#dismiss" size="sm" hierarchy="gray" onClick={(e) => (e.preventDefault(), setShowCard(false))}>
                Dismiss
              </Link>
              <Link href="#upgrade" size="sm">
                Upgrade plan
              </Link>
            </div>
          </section>
        ) : null}

        <div className="flex items-center gap-2xl rounded-xl bg-primary_alt p-xl inset-ring inset-ring-(--color-border-secondary)">
          <div className="flex min-w-0 flex-1 items-center gap-md">
            <Avatar size="lg">
              <AvatarFallback>OR</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col text-sm">
              <span className="truncate font-semibold text-primary">Olivia Rhye</span>
              <span className="truncate text-tertiary">olivia@example.com</span>
            </div>
          </div>
          <ButtonUtility size="2xs" hierarchy="tertiary" icon={<ChevronExpandYIcon />} accessibleLabel="Switch account" />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

