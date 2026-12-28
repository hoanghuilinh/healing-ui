"use client"

import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"
import PlusIcon from "@healing-icons/react/outline/plus"

import { BrandLink } from "@/registry/healing/blocks/sidebar-01/components/brand-link"
import { OWN_NAME, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  Avatar,
  AvatarFallback,
  type AvatarProps,
} from "@/registry/healing/ui/avatar"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import { useSidebar, type SidebarProps } from "@/registry/healing/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/healing/ui/tooltip"

export type Workspace = {
  id: string
  name: string
  initials: string
  color: AvatarProps["color"]
}

/** Dữ liệu mẫu, không gian đầu đang mở. */
export const WORKSPACES: Workspace[] = [
  { id: "acme", name: "Acme Corp", initials: "AC", color: "brand" },
  { id: "nova", name: "Nova Travel", initials: "NT", color: "indigo" },
  { id: "lotus", name: "Lotus Books", initials: "LB", color: "orange" },
]

type WorkspacesProps = {
  /** id của không gian đang mở. */
  value: string
  onValueChange: (id: string) => void
  onAdd?: () => void
}

/**
 * Cột đổi không gian làm việc cạnh thanh bên, rộng 68 (Figma Sidebar, type workspace): tên hiện ở tooltip. Muốn cột tối trên trang
 * sáng thì thêm data-theme="dark" vào thẻ nav.
 */
export function WorkspaceRail({
  value,
  onValueChange,
  onAdd,
  variant = "flush",
}: WorkspacesProps & Pick<SidebarProps, "variant">) {
  const { drawerBelow } = useSidebar()
  return (
    <div
      className={cn(
        "sticky top-0 hidden max-h-svh shrink-0 self-stretch print:hidden",
        drawerBelow === "desktop" ? "desktop:flex" : "tablet:flex",
        variant === "floating" && "py-xs ps-xs"
      )}
    >
      <nav
        aria-label="Workspaces"
        className={cn(
          "flex w-17 [scrollbar-width:thin] flex-col items-center gap-3xl overflow-y-auto bg-primary px-xl py-3xl",
          variant === "flush"
            ? "border-e border-secondary pe-[calc(var(--spacing-xl)-1px)]"
            : "rounded-xl border border-secondary shadow-xs"
        )}
      >
        <BrandLink compact />
        <div className="flex flex-col items-center gap-xs">
          <ul className="flex flex-col gap-xs">
            {WORKSPACES.map(({ id, name, initials, color }) => (
              <li key={id}>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <ButtonRoot
                        aria-current={id === value ? "true" : undefined}
                        onClick={() => onValueChange(id)}
                        className="relative flex size-10 cursor-pointer items-center justify-center rounded-xl outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring aria-[current=true]:inset-ring-[1.5px] aria-[current=true]:inset-ring-(--color-border-brand)"
                      />
                    }
                  >
                    <Avatar shape="rounded" color={color} aria-hidden>
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">{name}</span>
                  </TooltipTrigger>
                  <TooltipContent side="inline-end">{name}</TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>
          <ButtonUtility
            size="xs"
            icon={<PlusIcon />}
            accessibleLabel="Add workspace"
            onClick={onAdd}
          />
        </div>
      </nav>
    </div>
  )
}

/** Cùng việc đó trong ngăn kéo điện thoại: một nút ghi tên không gian đang mở, bấm ra danh sách có đủ tên. */
export function WorkspaceMenu({
  value,
  onValueChange,
  onAdd,
}: WorkspacesProps) {
  const current = WORKSPACES.find(({ id }) => id === value) ?? WORKSPACES[0]
  if (!current) return null
  return (
    <Menu size="mobile">
      <MenuTrigger
        render={
          // Cao 44 để dễ chạm, nhưng chỉ chiếm 24 trong bố cục: đứng đúng hàng của logo ở các thanh bên khác.
          <ButtonRoot className="-mx-md -my-2.5 flex h-11 min-w-0 cursor-pointer items-center gap-md rounded-md px-md text-start outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring data-popup-open:bg-primary-hover" />
        }
      >
        <Avatar size="sm" shape="rounded" color={current.color}>
          <AvatarFallback>{current.initials}</AvatarFallback>
        </Avatar>
        <span className="sr-only">Workspace: </span>
        <span
          dir="auto"
          className={cn(
            OWN_NAME,
            "min-w-0 flex-1 text-md font-semibold text-primary"
          )}
          onPointerEnter={titleWhenCut}
        >
          {current.name}
        </span>
        <ChevronExpandYIcon
          aria-hidden
          className="size-4 shrink-0 text-fg-quaternary"
        />
      </MenuTrigger>
      <MenuContent align="start" className="w-(--anchor-width)">
        <MenuRadioGroup value={value} onValueChange={onValueChange}>
          {WORKSPACES.map(({ id, name, initials, color }) => (
            <MenuRadioItem key={id} value={id} closeOnClick>
              <Avatar size="sm" shape="rounded" color={color} aria-hidden>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span>{name}</span>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem onClick={onAdd}>
          <PlusIcon />
          Add workspace
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
