"use client"

import * as React from "react"
import { BellIcon, CircleQuestionIcon, MagnifierIcon } from "@healing-icons/react"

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

// App header của block app-shell-01 (Figma App header 19135:9225): cao 64; trái breadcrumb; phải ô tìm sm 280, nút Help,
// Notifications (chấm đỏ), avatar 32; các phần cách nhau 12, nhóm nút cách 4. Dưới 768: nút mở thanh bên thay breadcrumb,
// ẩn ô tìm (mở bằng nút Search).

const TRAIL = ["Home", "Projects", "Healing UI"]

/** trail: các cấp cha trong breadcrumb; page: trang hiện tại. */
export function AppHeader({ trail = TRAIL, page = "Settings" }: { trail?: string[]; page?: string }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-xl">
      <div className="flex min-w-0 flex-1 items-center gap-md">
        <span className="tablet:hidden">
          <SidebarTrigger />
        </span>
        <Breadcrumb className="hidden min-w-0 tablet:flex">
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
      </div>
      <InputGroup size="sm" className="hidden w-70 desktop:flex">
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
        <span className="desktop:hidden">
          <IconButton hierarchy="tertiary" size="sm" icon={<MagnifierIcon />} accessibleLabel="Search" />
        </span>
        <IconButton hierarchy="tertiary" size="sm" icon={<CircleQuestionIcon />} accessibleLabel="Help" />
        <IconButton hierarchy="tertiary" size="sm" icon={<BellIcon />} dot accessibleLabel="Notifications, new" />
        <Avatar size="md" className="ml-xs">
          <AvatarFallback>OR</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
