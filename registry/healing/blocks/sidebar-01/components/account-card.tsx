"use client"

import * as React from "react"
import {
  BookOpenIcon,
  ChevronExpandYIcon,
  DotsVerticalIcon,
  GearIcon,
  PlusIcon,
  RectLogoutIcon,
  UserIcon,
} from "@healing-icons/react"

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
} from "@/registry/healing/ui/menu"
import { useSidebar } from "@/registry/healing/ui/sidebar"

// Thẻ tài khoản ở chân thanh bên và menu của nó (Figma .Nav account card 7891:87996). Bấm chỗ nào trên thẻ cũng mở menu: bên phải thẻ
// trên máy tính, phía trên thẻ trong ngăn kéo điện thoại.

export type Account = {
  id: string
  name: string
  email: string
  initials: string
}

/** Dữ liệu mẫu: các tài khoản đã đăng nhập, tài khoản đầu đang dùng. */
export const ACCOUNTS: Account[] = [
  {
    id: "olivia",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    initials: "OR",
  },
  {
    id: "sienna",
    name: "Sienna Hewitt",
    email: "sienna@example.com",
    initials: "SH",
  },
]

export type AccountMenuProps = {
  accounts?: readonly Account[]
  /** id của tài khoản đang dùng. */
  value: string
  onValueChange: (id: string) => void
  onAddAccount?: () => void
  onSignOut?: () => void
}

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

/** Phần trong của menu, dùng chung cho thẻ tài khoản và nút avatar: phần trên nền trắng, hàng đăng xuất trên nền xám. */
export function AccountMenuItems({
  accounts = ACCOUNTS,
  value,
  onValueChange,
  onAddAccount,
  onSignOut,
}: AccountMenuProps) {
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
          <MenuRadioGroup value={value} onValueChange={onValueChange}>
            {accounts.map((account) => (
              <MenuAccountItem
                key={account.id}
                value={account.id}
                closeOnClick
                avatar={
                  <Avatar size="lg">
                    <AvatarFallback>{account.initials}</AvatarFallback>
                  </Avatar>
                }
                name={account.name}
                email={account.email}
                className="py-sm data-checked:bg-primary-hover"
              />
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <div className="px-md pt-xxs pb-md">
          <MenuItem
            onClick={onAddAccount}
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
        <MenuItem onClick={onSignOut}>
          <RectLogoutIcon className="size-5" />
          Sign out
        </MenuItem>
      </div>
    </>
  )
}

export const ACCOUNT_MENU =
  "max-h-(--available-height) w-66 min-w-0 bg-secondary-alt py-0"

type AccountCardProps = Partial<AccountMenuProps> & {
  /** Không có khung thẻ, nút là ba chấm (Figma Sidebar type slim, chân cột thứ hai). */
  plain?: boolean
  className?: string
}

export function AccountCard({
  accounts = ACCOUNTS,
  value,
  onValueChange,
  plain = false,
  className,
  ...actions
}: AccountCardProps) {
  const card = React.useRef<HTMLDivElement>(null)
  const { isMobile } = useSidebar()
  const [own, setOwn] = React.useState(accounts[0]?.id)
  const id = value ?? own
  const current = accounts.find((account) => account.id === id) ?? accounts[0]
  if (!current) return null
  return (
    <div
      ref={card}
      className={cn(
        "relative flex items-center gap-md",
        !plain &&
          "rounded-xl bg-primary-alt p-xl inset-ring inset-ring-(--color-border-secondary) hover:bg-primary-hover has-data-popup-open:bg-primary-hover",
        className
      )}
    >
      <Avatar size="lg">
        <AvatarFallback>{current.initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 text-sm">
        <div className="flex items-center gap-xs">
          <span className="min-w-0 flex-1 truncate font-semibold text-primary">
            {current.name}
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
                    "static -my-xs after:absolute after:inset-0 after:rounded-xl",
                    !plain && "-me-xs"
                  )}
                />
              }
            />
            <MenuContent
              anchor={card}
              side={isMobile ? "top" : "right"}
              align="end"
              className={cn(ACCOUNT_MENU, isMobile && "w-(--anchor-width)")}
            >
              <AccountMenuItems
                accounts={accounts}
                value={current.id}
                onValueChange={(next) => {
                  setOwn(next)
                  onValueChange?.(next)
                }}
                {...actions}
              />
            </MenuContent>
          </Menu>
        </div>
        <span className="block truncate text-tertiary">{current.email}</span>
      </div>
    </div>
  )
}
