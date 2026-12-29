import * as React from "react"

import { AppHeader } from "@/registry/healing/blocks/app-shell-01/components/app-header"
import {
  MobileAppBar,
  MobileTabBar,
  type AppTab,
} from "@/registry/healing/blocks/app-shell-01/components/mobile-bars"
import {
  PageActions,
  type PageAction,
} from "@/registry/healing/blocks/app-shell-01/components/page-actions"
import { AppSearch } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { StorageCard } from "@/registry/healing/blocks/sidebar-card-01/components/storage-card"
import { PageHeader } from "@/registry/healing/ui/page-header"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Khung chung của các trang ứng dụng: app-shell-01, settings-01, dashboard-01 đến 03 (Figma App shell 19136:1355, style flush).
// Từ 768: App header 64, Page header; vùng nội dung đệm 20, đầu trang cách 12, các khối cách 24; thanh bên 280 từ 1024, hẹp hơn là ngăn
// kéo mở từ App header. Dưới 768 như bản mobile của Figma: nền xám, App bar, nội dung đệm 16 cách 12, Tab bar dính đáy.
// In ra giấy: bỏ thanh bên, Tab bar và nền xám, nội dung chiếm hết bề ngang.
// Thanh bên, bảng tìm (⌘K), menu tài khoản và dữ liệu của chúng dùng chung với các block sidebar: sửa ở nav-items.tsx, use-account.tsx.

type AppShellProps = {
  /** Địa chỉ của trang, là href của một mục trong nav-items.tsx: mục đó sáng lên. App có router thì bỏ trống được, xem use-current-path.tsx. */
  current?: string
  /** Mục đang chọn của Tab bar. */
  tab: AppTab
  /** Các cấp cha trong breadcrumb. */
  trail?: readonly string[]
  /** Tên trang: cuối breadcrumb, tiêu đề App bar; là tiêu đề Page header khi không có heading. */
  page: string
  heading?: string
  description?: string
  /** Dòng phụ trên điện thoại, thay description; App bar thành tiêu đề lớn. */
  subtitle?: string
  avatar?: React.ReactNode
  /** Kẻ dưới Page header. */
  divider?: boolean
  actions?: readonly PageAction[]
  /** Dưới Page header, ví dụ Filter bar. */
  toolbar?: React.ReactNode
  children: React.ReactNode
}

export function AppShell({
  current,
  tab,
  trail = ["Home"],
  page,
  heading = page,
  description,
  subtitle,
  avatar,
  divider = false,
  actions = [],
  toolbar,
  children,
}: AppShellProps) {
  return (
    <>
      <SkipLink href="#content">Skip to content</SkipLink>
      <SidebarProvider drawerBelow="desktop">
        <AppSearch>
          <SidebarSimple current={current} featured={<StorageCard />} />
          <SidebarInset className="max-tablet:bg-secondary print:bg-primary">
            <AppHeader
              trail={trail}
              page={page}
              className="px-3xl max-tablet:hidden"
            />
            <MobileAppBar
              title={page}
              subtitle={subtitle}
              actions={actions}
              className="tablet:hidden"
            />
            {/* scroll-mb: phần tử nhận focus bằng phím không nằm khuất sau Tab bar. */}
            <main
              id="content"
              className="flex flex-1 flex-col gap-xl p-2xl outline-none tablet:gap-4xl tablet:px-3xl tablet:pt-xl tablet:pb-3xl max-tablet:[&_:focus-visible]:scroll-mb-20"
            >
              <div className="flex flex-col gap-xl max-tablet:contents">
                <PageHeader
                  avatar={avatar}
                  title={heading}
                  description={description}
                  divider={divider}
                  actions={
                    actions.length > 0 ? (
                      <PageActions actions={actions} />
                    ) : null
                  }
                  className="max-tablet:hidden"
                />
                {description && !subtitle ? (
                  <p className="text-sm text-tertiary tablet:hidden">
                    {description}
                  </p>
                ) : null}
                {toolbar}
              </div>
              {children}
            </main>
            {/* Màn thấp (xoay ngang, phóng to 400%): Tab bar nằm cuối trang, không chiếm chỗ của nội dung. */}
            <MobileTabBar
              current={tab}
              className="z-20 tablet:hidden print:hidden [@media(min-height:480px)]:sticky [@media(min-height:480px)]:bottom-0"
            />
          </SidebarInset>
        </AppSearch>
      </SidebarProvider>
    </>
  )
}
