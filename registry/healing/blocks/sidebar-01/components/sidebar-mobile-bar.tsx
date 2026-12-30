"use client"

import type { ReactNode } from "react"
import MenuLeftIcon from "@healing-icons/react/outline/menu-left"

import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import { cn } from "@/registry/healing/lib/utils"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { useSidebar } from "@/registry/healing/ui/sidebar"

type SidebarMobileBarProps = {
  /** Mặc định là logo kèm tên. */
  brand?: ReactNode
  className?: string
}

// Đầu trang khi thanh bên là ngăn kéo (Figma Sidebar, breakpoint mobile, đang đóng): cao 56, logo và nút mở; hiện đúng ở những bề rộng
// mà SidebarProvider dùng ngăn kéo.
export function SidebarMobileBar({
  brand = <BrandLink />,
  className,
}: SidebarMobileBarProps) {
  const { openMobile, setOpenMobile, drawerBelow } = useSidebar()
  return (
    <header
      className={cn(
        // Đường kẻ vẽ bằng bóng để hàng cao đủ 56: nút mở đứng đúng chỗ mà nút đóng của ngăn kéo sẽ hiện.
        "flex h-14 shrink-0 items-center justify-between bg-primary ps-2xl pe-xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
        drawerBelow === "desktop" ? "desktop:hidden" : "tablet:hidden",
        className
      )}
    >
      {brand}
      <IconButton
        size="sm"
        hierarchy="tertiary"
        icon={<MenuLeftIcon className="rtl:-scale-x-100" />}
        accessibleLabel="Open menu"
        aria-expanded={openMobile}
        onClick={() => setOpenMobile(true)}
        // Icon đậm hơn nút thường (Figma .Nav menu button); vùng chạm 44 quanh nút 36.
        className="pointer-coarse:after:absolute pointer-coarse:after:-inset-xs [&_[data-slot=button-icon]]:text-fg-secondary hover:[&_[data-slot=button-icon]]:text-fg-secondary-hover active:[&_[data-slot=button-icon]]:text-fg-secondary-hover"
      />
    </header>
  )
}
