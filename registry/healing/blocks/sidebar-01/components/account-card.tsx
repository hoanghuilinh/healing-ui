"use client"

import * as React from "react"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import GearIcon from "@healing-icons/react/outline/gear"
import PlusIcon from "@healing-icons/react/outline/plus"
import RectLogoutIcon from "@healing-icons/react/outline/rect-logout"
import UserIcon from "@healing-icons/react/outline/user"

import { useAccount } from "@/registry/healing/blocks/sidebar-01/components/use-account"
import { OWN_NAME } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Menu,
  MenuAccountItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuTrigger,
  type MenuContentProps,
} from "@/registry/healing/ui/menu"
import { useSidebar } from "@/registry/healing/ui/sidebar"

// Thẻ tài khoản ở chân thanh bên và menu của nó (Figma .Nav account card 7891:87996). Bấm chỗ nào trên thẻ cũng mở menu.

const LINKS = [
  {
    label: "View profile",
    href: "#/profile",
    icon: <UserIcon className="size-5" />,
  },
  {
    label: "Account settings",
    href: "#/settings",
    icon: <GearIcon className="size-5" />,
  },
  {
    label: "Documentation",
    href: "#/documentation",
    icon: <BookOpenIcon className="size-5" />,
  },
]

/** Phần trong của menu, dùng chung cho mọi nút tài khoản: phần trên nền trắng, hàng đăng xuất trên nền xám. */
export function AccountMenuItems() {
  const { account, accounts, setAccount } = useAccount()
  return (
    <>
      <div className="rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary)">
        <div className="flex flex-col gap-xxs py-sm">
          {LINKS.map((link) => (
            <MenuItem key={link.href} render={<a href={link.href} />}>
              {link.icon}
              {link.label}
            </MenuItem>
          ))}
        </div>
        <MenuGroup className="pt-sm pb-xs shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t">
          <MenuLabel className="px-xl pb-xs text-tertiary">
            Switch account
          </MenuLabel>
          <MenuRadioGroup value={account.id} onValueChange={setAccount}>
            {accounts.map(({ id, name, email, initials }) => (
              <MenuAccountItem
                key={id}
                value={id}
                closeOnClick
                avatar={
                  <Avatar size="lg">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                }
                name={name}
                email={email}
                className="py-sm data-checked:bg-primary-hover"
              />
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <div className="px-md pt-xxs pb-md">
          <MenuItem
            render={<a href="#/log-in" />}
            className={cn(
              buttonVariants({ hierarchy: "secondary", size: "sm" }),
              "mx-0 w-full"
            )}
          >
            <PlusIcon />
            Add account
          </MenuItem>
        </div>
      </div>
      <div className="pt-xs pb-sm">
        <MenuItem render={<a href="#/signed-out" />}>
          <RectLogoutIcon className="size-5 rtl:-scale-x-100" />
          Sign out
        </MenuItem>
      </div>
    </>
  )
}

export const ACCOUNT_MENU =
  "max-h-(--available-height) w-66 min-w-0 bg-secondary-alt py-0"

type AccountCardProps = Pick<MenuContentProps, "side"> & {
  /** md: ảnh 40, tên và email (mặc định) · sm: cao 44, ảnh 32 và tên, cho thanh đầu (Figma Menu, type account-card-sm). */
  size?: "md" | "sm"
  /** Không có khung thẻ, nút là ba chấm (Figma Sidebar type slim, chân cột thứ hai). */
  plain?: boolean
  className?: string
}

export function AccountCard({
  size = "md",
  plain = false,
  side = "inline-end",
  className,
}: AccountCardProps) {
  const card = React.useRef<HTMLDivElement>(null)
  const { isMobile } = useSidebar()
  const { account } = useAccount()
  return (
    <div
      ref={card}
      data-slot="account-card"
      className={cn(
        "relative flex items-center gap-md",
        !plain &&
          "bg-primary-alt inset-ring inset-ring-(--color-border-secondary) hover:bg-primary-hover has-data-popup-open:bg-primary-hover",
        !plain && (size === "sm" ? "rounded-lg p-sm" : "rounded-xl p-xl"),
        className
      )}
    >
      <Avatar size={size === "sm" ? "md" : "lg"}>
        <AvatarFallback>{account.initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 text-sm">
        <div className="flex items-center gap-xs">
          <span
            dir="auto"
            className={cn(
              OWN_NAME,
              "min-w-0 flex-1 font-semibold text-primary"
            )}
          >
            {account.name}
          </span>
          <Menu size="md">
            <MenuTrigger
              render={
                <ButtonUtility
                  size="2xs"
                  hierarchy="tertiary"
                  icon={plain ? <DotsVerticalIcon /> : <ChevronExpandYIcon />}
                  accessibleLabel="Account menu"
                  tooltip={false}
                  // Vùng bấm phủ cả thẻ: thẻ là khung tính vị trí của after, nên chính nút phải là static.
                  className={cn(
                    "static -my-xs after:absolute after:inset-0",
                    size === "sm" ? "after:rounded-lg" : "after:rounded-xl",
                    size === "md" && !plain && "-me-xs"
                  )}
                />
              }
            />
            <MenuContent
              anchor={card}
              // Trong ngăn kéo điện thoại: phía trên thẻ, rộng bằng thẻ.
              side={isMobile ? "top" : side}
              align="end"
              className={cn(ACCOUNT_MENU, isMobile && "w-(--anchor-width)")}
            >
              <AccountMenuItems />
            </MenuContent>
          </Menu>
        </div>
        {size === "md" ? (
          <span dir="auto" className={cn(OWN_NAME, "block text-tertiary")}>
            {account.email}
          </span>
        ) : null}
      </div>
    </div>
  )
}
