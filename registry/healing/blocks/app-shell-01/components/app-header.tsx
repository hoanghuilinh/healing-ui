import * as React from "react"
import BellIcon from "@healing-icons/react/outline/bell"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"

import { AccountAvatar } from "@/registry/healing/blocks/sidebar-01/components/account-avatar"
import { AppSearchField } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { NOTIFICATIONS } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { cn } from "@/registry/healing/lib/utils"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/healing/ui/breadcrumb"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { SidebarTrigger } from "@/registry/healing/ui/sidebar"

// App header của khung ứng dụng (Figma App header 19135:9225): cao 64; trái breadcrumb; phải ô tìm sm 280, nút Help, Notifications (chấm
// đỏ), avatar 32 mở menu tài khoản; các phần cách nhau 12, nhóm nút cách 4. Dưới 1280: ô tìm còn 200 để breadcrumb bốn cấp vẫn nằm trên
// một dòng. Dưới 1024: thêm nút mở thanh bên ở đầu hàng. Dưới 768: thay bằng MobileAppBar.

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
      <SidebarTrigger
        accessibleLabel="Open menu"
        className="-ms-sm desktop:hidden"
      />
      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList>
          {trail.map((title) => (
            <React.Fragment key={title}>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href={`#/${title.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </React.Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{page}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <AppSearchField className="w-[200px] min-[1280px]:w-70" />
      <div className="flex items-center gap-md">
        <div className="flex items-center gap-xs">
          <IconButton
            render={<a href="#/support" />}
            hierarchy="tertiary"
            size="sm"
            icon={<CircleQuestionIcon />}
            accessibleLabel="Help"
          />
          <IconButton
            render={<a href={NOTIFICATIONS.href} />}
            hierarchy="tertiary"
            size="sm"
            icon={<BellIcon />}
            dot
            accessibleLabel={`Notifications, ${NOTIFICATIONS.count} ${NOTIFICATIONS.countLabel}`}
          />
        </div>
        <AccountAvatar side="bottom" size="md" shape="circle" />
      </div>
    </header>
  )
}
