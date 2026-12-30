"use client"

import type { ReactNode } from "react"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import {
  ACCOUNT_MENU,
  AccountMenuItems,
} from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { useSearchTrigger } from "@/registry/healing/blocks/sidebar-01/components/app-search"
import type { SidebarNavLink } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { useAccount } from "@/registry/healing/blocks/sidebar-01/components/use-account"
import { useCurrentPath } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Menu, MenuContent, MenuTrigger } from "@/registry/healing/ui/menu"

// Các nút cuối thanh đầu ứng dụng (Figma Header navigation, slot actions và menu tài khoản).

/** Mở bảng tìm, như phím ⌘K (Ctrl K). */
export function HeaderSearchButton() {
  return (
    <IconButton
      {...useSearchTrigger()}
      size="sm"
      hierarchy="tertiary"
      icon={<MagnifierIcon />}
      accessibleLabel="Search"
    />
  )
}

type HeaderIconLinkProps = {
  item: SidebarNavLink
  /** Mặc định là icon của mục. */
  icon?: ReactNode
}

/** Liên kết chỉ có icon. Số đếm của mục hiện trên icon và nằm trong tên đọc: "Notifications, 10 unread". */
export function HeaderIconLink({
  item: { title, href, count, countLabel, icon: ownIcon },
  icon = ownIcon,
}: HeaderIconLinkProps) {
  return (
    <IconButton
      render={<a href={href} />}
      size="sm"
      hierarchy="tertiary"
      icon={icon}
      count={count}
      accessibleLabel={count ? `${title}, ${count} ${countLabel}` : title}
      aria-current={useCurrentPath() === href ? "page" : undefined}
      // Số đếm ở góc trên nút, cách hai mép 2 px (Figma Nav button, iconOnly).
      className="aria-[current=page]:bg-secondary aria-[current=page]:hover:bg-secondary-hover *:data-[slot=count-badge]:start-auto *:data-[slot=count-badge]:end-xxs *:data-[slot=count-badge]:top-xxs"
    />
  )
}

/** Tên tài khoản đang dùng, bấm mở menu tài khoản (Figma Menu, type account-button). */
export function AccountButton() {
  const { account } = useAccount()
  return (
    <Menu size="md">
      <MenuTrigger
        render={
          <Button
            hierarchy="secondary"
            size="sm"
            iconTrailing={<ChevronDownIcon className="size-4!" />}
            className="max-w-48"
          />
        }
      >
        {account.name}
        <span className="sr-only">, account menu</span>
      </MenuTrigger>
      <MenuContent align="end" className={ACCOUNT_MENU}>
        <AccountMenuItems />
      </MenuContent>
    </Menu>
  )
}
