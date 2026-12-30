"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar"

import {
  InlineText,
  ONE_LINE,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  type MenuProps,
} from "@/registry/healing/ui/menu"

// Figma: Menubar (17018:4362, size sm 40 · md 48: khung bo radius-md, bg-primary, viền border-secondary, đệm 4 đã gồm viền, khe 2)
// và Menubar item (17018:4339: sm 32 Text sm, md 40 Text md; Medium text-secondary; hover bg-primary_hover;
// open bg-active text-primary). Menu mở ra dùng lại Menu. Khung shadcn Menubar (bản Base UI).
// Bảng ánh xạ: docs/mapping/menubar.md.

type MenubarSize = "sm" | "md"

const MenubarSizeCtx = React.createContext<MenubarSize>("sm")

type MenubarProps = MenubarPrimitive.Props & {
  /** sm: thanh 40, mục 32 Text sm (mặc định) · md: thanh 48, mục 40 Text md. */
  size?: MenubarSize
}

/** Thanh menu lệnh kiểu ứng dụng desktop (Tệp, Sửa, Xem). role="menubar", phím mũi tên đi giữa mục. */
function Menubar({ size = "sm", className, ...props }: MenubarProps) {
  return (
    <MenubarSizeCtx.Provider value={size}>
      <MenubarPrimitive
        data-slot="menubar"
        data-size={size}
        className={cn(
          "flex w-fit max-w-full items-center gap-xxs rounded-md border border-secondary bg-primary p-[calc(var(--spacing-xs)-1px)]",
          size === "md" ? "h-12" : "h-10",
          className
        )}
        {...props}
      />
    </MenubarSizeCtx.Provider>
  )
}

/** Một mục của thanh và menu của nó (Menu). size của menu mặc định sm. */
function MenubarMenu(props: MenuProps) {
  return <Menu {...props} />
}

/** Nhãn mục trên thanh (Figma Menubar item): mở menu bằng bấm, Enter, Space, ↓. */
function MenubarTrigger({ className, children, ...props }: MenuPrimitive.Trigger.Props) {
  const size = React.useContext(MenubarSizeCtx)
  return (
    <MenuPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        SHARE_ROW,
        "inline-flex items-center rounded-sm font-medium text-secondary outline-none select-none transition-colors",
        "hover:bg-primary-hover focus-visible:shadow-focus-ring data-popup-open:bg-active data-popup-open:text-primary",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        size === "md" ? "h-10 px-xl text-md" : "h-8 px-lg text-sm",
        className
      )}
      {...props}
    >
      <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
    </MenuPrimitive.Trigger>
  )
}

/** Menu thả xuống dưới mục (khung Menu), canh trái mục, cách 8. */
function MenubarContent({ align = "start", sideOffset = 8, ...props }: React.ComponentProps<typeof MenuContent>) {
  return <MenuContent data-slot="menubar-content" align={align} sideOffset={sideOffset} {...props} />
}

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenuItem as MenubarItem,
  MenuCheckboxItem as MenubarCheckboxItem,
  MenuRadioGroup as MenubarRadioGroup,
  MenuRadioItem as MenubarRadioItem,
  MenuGroup as MenubarGroup,
  MenuLabel as MenubarLabel,
  MenuSeparator as MenubarSeparator,
  MenuShortcut as MenubarShortcut,
  MenuSub as MenubarSub,
  MenuSubTrigger as MenubarSubTrigger,
  MenuSubContent as MenubarSubContent,
}
export type { MenubarProps, MenubarSize }
