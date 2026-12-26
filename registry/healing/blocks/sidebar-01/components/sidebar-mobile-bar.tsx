"use client"

import type { ReactNode } from "react"
import { MenuLeftIcon } from "@healing-icons/react"

import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import { cn } from "@/registry/healing/lib/utils"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { useSidebar } from "@/registry/healing/ui/sidebar"

type SidebarMobileBarProps = {
  /** Mặc định là dấu logo, không có tên. */
  brand?: ReactNode
  className?: string
}

// Đầu trang khi thanh bên là ngăn kéo (Figma Sidebar, breakpoint mobile, đang đóng): cao 56, logo và nút mở; hiện đúng ở những bề rộng
// mà SidebarProvider dùng ngăn kéo.
export function SidebarMobileBar({
  brand = <BrandLink compact />,
  className,
}: SidebarMobileBarProps) {
  const { openMobile, setOpenMobile, drawerBelow } = useSidebar()
  return (
    <header
      className={cn(
        "flex h-14 shrink-0 items-center justify-between border-b border-secondary bg-primary ps-2xl pe-xl",
        drawerBelow === "desktop" ? "desktop:hidden" : "tablet:hidden",
        className
      )}
    >
      {brand}
      <IconButton
        size="sm"
        hierarchy="tertiary"
        icon={<MenuLeftIcon />}
        accessibleLabel="Open menu"
        aria-expanded={openMobile}
        onClick={() => setOpenMobile(true)}
      />
    </header>
  )
}
