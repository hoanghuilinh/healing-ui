"use client"

import {
  ACCOUNT_MENU,
  AccountMenuItems,
  ACCOUNTS,
  type AccountMenuProps,
} from "@/registry/healing/blocks/sidebar-01/components/account-card"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/registry/healing/ui/avatar"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import {
  Menu,
  MenuContent,
  MenuTrigger,
  type MenuContentProps,
} from "@/registry/healing/ui/menu"

type AccountAvatarProps = AccountMenuProps & Pick<MenuContentProps, "side">

// Ảnh đại diện mở menu tài khoản, cho chỗ hẹp như cột icon (Figma Avatar lg, rounded, chấm online).
export function AccountAvatar({
  accounts = ACCOUNTS,
  value,
  side = "right",
  ...menu
}: AccountAvatarProps) {
  const current = accounts.find(({ id }) => id === value) ?? accounts[0]
  if (!current) return null
  return (
    <Menu size="md">
      <MenuTrigger
        render={
          <ButtonRoot
            aria-label="Account menu"
            className="flex cursor-pointer rounded-lg outline-none focus-visible:shadow-focus-ring"
          />
        }
      >
        <Avatar size="lg" shape="rounded">
          <AvatarFallback>{current.initials}</AvatarFallback>
          <AvatarBadge status="online" label="" />
        </Avatar>
      </MenuTrigger>
      <MenuContent side={side} align="end" className={ACCOUNT_MENU}>
        <AccountMenuItems accounts={accounts} value={current.id} {...menu} />
      </MenuContent>
    </Menu>
  )
}
