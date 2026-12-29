"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"

import { usePortalDir } from "@/registry/healing/lib/rtl"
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

// Context menu theo Figma Context menu 11547:540792 (docs/mapping/context-menu.md).
// Hình giống Menu (cùng Menu item, khung, size); khác cách mở: chuột phải, nhấn giữ trên màn cảm ứng,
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

/**
 * Vùng bấm chuột phải để mở menu (một khối div; đổi thẻ bằng `render`).
 * tabIndex -1: bấm chuột vào thì vùng nhận focus, nên đóng menu focus về đúng chỗ; vùng không nhận focus được thì trình duyệt
 * coi menu là mở bằng phím và vẽ viền focus lên từng dòng khi rê chuột. Đặt 0 để Tab tới được, mở bằng Shift+F10 hoặc phím Menu.
 */
function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      tabIndex={-1}
      className={cn(
        "select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
        className
      )}
      {...props}
    />
  )
}

type ContextMenuMaterial = "solid" | "glass"

type ContextMenuContentProps = ContextMenuPrimitive.Popup.Props &
  Pick<ContextMenuPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding"> & {
    /** Thẻ xem trước phía trên menu (Figma showPreview): một ContextMenuPreview. Có thẻ thì trang phía sau tối và mờ đi. */
    preview?: React.ReactNode
    /** solid (mặc định) · glass: nền trong mờ, dùng khi phía sau là ảnh, lưới ảnh. */
    material?: ContextMenuMaterial
  }

/** Menu mở tại vị trí con trỏ (dưới, canh trái); cùng khung với Menu: rộng 216 tới 320, bo 12, shadow-lg. */
function ContextMenuContent({
  collisionPadding = 8,
  side,
  align,
  sideOffset,
  alignOffset,
  preview,
  material = "solid",
  className,
  ...props
}: ContextMenuContentProps) {
  const dir = usePortalDir()
  const size = React.useContext(MenuSizeContext)
  const hasPreview = preview != null
  return (
    <ContextMenuPrimitive.Portal dir={dir}>
      {hasPreview ? (
        <ContextMenuPrimitive.Backdrop
          data-slot="context-menu-overlay"
          className={cn(
            "fixed inset-0 z-50 bg-overlay/50 backdrop-blur-md print:hidden",
            "transition-opacity duration-150 motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0"
          )}
        />
      ) : null}
      <ContextMenuPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        // Thẻ và menu xếp dọc, cách 8, cùng nằm gọn trong màn hình: màn thấp thì thẻ co trước, sau đó menu mới cuộn.
        className={cn("isolate z-50 outline-none print:hidden", hasPreview && "group/context-menu flex max-h-(--available-height) flex-col items-start gap-md data-[align=end]:items-end")}
      >
        {preview}
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-content"
          data-material={material}
          className={cn(
            MENU_CONTENT_CLASS,
            size === "mobile" && MENU_CONTENT_MOBILE_CLASS,
            // Nền kính tối đi theo thứ nằm phía sau: vạch ngăn dùng màu trong suốt, chữ đỏ dùng bậc đậm hơn để vẫn đủ 4,5:1.
            material === "glass" &&
              "bg-alpha-white-80 backdrop-blur-lg [&_[data-slot=menu-separator]]:bg-(--color-border-secondary-alt) [&_[data-tone=danger]]:text-error-primary-hover",
            className
          )}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

/**
 * Thẻ xem trước (Figma Mobile context menu, slot preview): rộng 250, cao 160, bo 12, nền bg-tertiary, shadow-lg.
 * Ảnh hoặc video là phần tử duy nhất thì phủ kín thẻ. Chỉ để nhìn (aria-hidden), không đặt nút bên trong.
 */
function ContextMenuPreview({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="context-menu-preview"
      className={cn(
        "relative h-40 min-h-20 w-[250px] shrink-[999] overflow-hidden rounded-xl bg-tertiary text-sm text-secondary shadow-lg ring ring-(--color-border-secondary-alt)",
        "[&>img:only-child]:absolute [&>img:only-child]:inset-0 [&>img:only-child]:size-full [&>img:only-child]:object-cover",
        "[&>video:only-child]:absolute [&>video:only-child]:inset-0 [&>video:only-child]:size-full [&>video:only-child]:object-cover",
        // Vào, ra cùng lúc với menu: đọc trạng thái mở đóng Base UI đặt trên khung menu ngay bên dưới.
        "transition-[opacity,scale] duration-100 motion-reduce:transition-none",
        "group-has-data-starting-style/context-menu:scale-95 group-has-data-starting-style/context-menu:opacity-0",
        "group-has-data-ending-style/context-menu:scale-95 group-has-data-ending-style/context-menu:opacity-0",
        className
      )}
      {...props}
    />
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
  ContextMenuPreview,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
}
export type { ContextMenuContentProps, ContextMenuMaterial, ContextMenuProps }
