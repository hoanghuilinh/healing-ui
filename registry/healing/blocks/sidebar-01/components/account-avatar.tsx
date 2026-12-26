"use client"

import {
  ACCOUNT_MENU,
  AccountMenuItems,
} from "@/registry/healing/blocks/sidebar-01/components/account-card"
import { useAccount } from "@/registry/healing/blocks/sidebar-01/components/use-account"
import { cn } from "@/registry/healing/lib/utils"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  type AvatarProps,
} from "@/registry/healing/ui/avatar"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import {
  Menu,
  MenuContent,
  MenuTrigger,
  type MenuContentProps,
} from "@/registry/healing/ui/menu"

type AccountAvatarProps = Pick<MenuContentProps, "side"> &
  Pick<AvatarProps, "size" | "shape"> & {
    /** Chấm xanh đang hoạt động. */
    online?: boolean
  }

// Ảnh đại diện mở menu tài khoản, cho chỗ hẹp: cột icon (Figma Avatar lg, rounded), thanh đầu (Figma Menu, type account-avatar).
export function AccountAvatar({
  side = "inline-end",
  size = "lg",
  shape = "rounded",
  online = false,
}: AccountAvatarProps) {
  const { account } = useAccount()
  return (
    <Menu size="md">
      <MenuTrigger
        render={
          <ButtonRoot
            className={cn(
              "relative flex shrink-0 cursor-pointer outline-none focus-visible:shadow-focus-ring",
              shape === "circle" ? "rounded-full" : "rounded-lg"
            )}
          />
        }
      >
        <Avatar size={size} shape={shape} aria-hidden>
          <AvatarFallback>{account.initials}</AvatarFallback>
          {online ? <AvatarBadge status="online" label="" /> : null}
        </Avatar>
        <span className="sr-only">Account menu</span>
      </MenuTrigger>
      <MenuContent side={side} align="end" className={ACCOUNT_MENU}>
        <AccountMenuItems />
      </MenuContent>
    </Menu>
  )
}
