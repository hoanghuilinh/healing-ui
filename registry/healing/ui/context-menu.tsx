"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"

import { cn } from "@/registry/healing/lib/utils"
import {
  MENU_CONTENT_CLASS,
  MENU_CONTENT_MOBILE_CLASS,
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSizeContext,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  type MenuSize,
} from "@/registry/healing/ui/menu"

// Context menu theo Figma Context menu 11547:540792 (docs/mapping/context-menu.md, Claude tự duyệt theo CLAUDE.md A13
// ngày 16/12/2026). Hình giống Menu (cùng Menu item, khung, size); khác cách mở: chuột phải, nhấn giữ trên màn cảm ứng,
// phím Shift+F10 hoặc phím Menu. Base UI ContextMenu dùng chung phần con với Menu, nên các phần con là bí danh của Menu.
// Khác shadcn: size sm · md đặt ở ContextMenu; tone danger thay variant destructive (như Menu).

type ContextMenuProps = ContextMenuPrimitive.Root.Props & {
  /** sm (mặc định) · md: dòng cao 32 hoặc 36 px. Figma Context menu dùng md. */
  size?: MenuSize
}

function ContextMenu({ size = "sm", ...props }: ContextMenuProps) {
  return (
    <MenuSizeContext.Provider value={size}>
      <ContextMenuPrimitive.Root {...props} />
    </MenuSizeContext.Provider>
  )
}

/** Vùng bấm chuột phải để mở menu (một khối div; đổi thẻ bằng `render`). */
function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" className={cn("select-none", className)} {...props} />
}

type ContextMenuContentProps = ContextMenuPrimitive.Popup.Props &
  Pick<ContextMenuPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding">

/** Menu mở tại vị trí con trỏ (dưới, canh trái); cùng khung với Menu: rộng 216 tới 320, bo 12, shadow-lg. */
function ContextMenuContent({ collisionPadding = 8, side, align, sideOffset, alignOffset, className, ...props }: ContextMenuContentProps) {
  const size = React.useContext(MenuSizeContext)
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        className="isolate z-50 outline-none"
      >
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-content"
          className={cn(MENU_CONTENT_CLASS, size === "mobile" && MENU_CONTENT_MOBILE_CLASS, className)}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

// Phần con dùng chung với Menu (Base UI ContextMenu.Item là Menu.Item). Tên ContextMenu* để chép từ shadcn không phải đổi.
const ContextMenuItem = MenuItem
const ContextMenuCheckboxItem = MenuCheckboxItem
const ContextMenuRadioGroup = MenuRadioGroup
const ContextMenuRadioItem = MenuRadioItem
const ContextMenuGroup = MenuGroup
const ContextMenuLabel = MenuLabel
const ContextMenuSeparator = MenuSeparator
const ContextMenuShortcut = MenuShortcut
const ContextMenuSub = MenuSub
const ContextMenuSubTrigger = MenuSubTrigger
const ContextMenuSubContent = MenuSubContent

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
}
export type { ContextMenuContentProps, ContextMenuProps }
