import * as React from "react"
import { BellIcon, CircleQuestionIcon, MagnifierIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/healing/ui/breadcrumb"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { Kbd } from "@/registry/healing/ui/kbd"
import { SidebarTrigger } from "@/registry/healing/ui/sidebar"

// App header của khung ứng dụng (Figma App header 19135:9225): cao 64; trái breadcrumb; phải ô tìm sm 280, nút Help,
// Notifications (chấm đỏ), avatar 32; các phần cách nhau 12, nhóm nút cách 4. Dưới 1024: thêm nút mở thanh bên ở đầu hàng.
// Dưới 768: thay bằng MobileAppBar.

type AppHeaderProps = {
  /** Các cấp cha trong breadcrumb. */
  trail: readonly string[]
  /** Trang hiện tại. */
  page: string
  className?: string
}

export function AppHeader({ trail, page, className }: AppHeaderProps) {
  return (
    <header className={cn("flex h-16 shrink-0 items-center gap-xl", className)}>
      <SidebarTrigger accessibleLabel="Open menu" className="-ml-sm desktop:hidden" />
      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList>
          {trail.map((t) => (
            <React.Fragment key={t}>
              <BreadcrumbItem>
                <BreadcrumbLink href={`#${t.toLowerCase().replace(/\s+/g, "-")}`}>{t}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </React.Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{page}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <InputGroup size="sm" className="w-70">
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
      <div className="flex items-center gap-xs">
        <IconButton hierarchy="tertiary" size="sm" icon={<CircleQuestionIcon />} accessibleLabel="Help" />
        <IconButton hierarchy="tertiary" size="sm" icon={<BellIcon />} dot accessibleLabel="Notifications, new" />
        <Avatar size="md" className="ml-xs">
          <AvatarFallback>OR</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
