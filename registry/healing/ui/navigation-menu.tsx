"use client"

import * as React from "react"
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { ChevronDownIcon } from "@healing-icons/react"
import { cva } from "class-variance-authority"

import { InlineText, ONE_LINE } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Nav button (1165:736) cho mục ngang trong ứng dụng; Dropdown header navigation button (9175:550142)
// cho header website; panel Dropdown header navigation (1288:189) với Nav menu item (1280:1541).
// Header navigation (18266:7342) là cả thanh đầu trang: phần menu liên kết là component này, phần còn lại là Blocks.
// Khung shadcn (Base UI NavigationMenu). Bảng ánh xạ: docs/mapping/navigation-menu.md.

type NavigationMenuVariant = "app" | "website"

const VariantCtx = React.createContext<NavigationMenuVariant>("app")
const InContentCtx = React.createContext(false)

/**
 * Kiểu mục ngang. app (Figma Nav button): cao 32, chữ Medium, mục hiện tại nền bg-secondary.
 * website (Figma Dropdown header navigation button): cao 28, chữ Semibold, không nền.
 */
const navigationMenuTriggerStyle = cva(
  [
    "group/nav-trigger inline-flex w-max max-w-full shrink-0 items-center justify-center text-sm whitespace-nowrap transition-colors outline-none",
    "focus-visible:shadow-focus-ring",
    // Base UI khoá nút mở bằng aria-disabled (vẫn tới được bằng phím), không phải disabled của trình duyệt.
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent data-disabled:hover:text-secondary",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        app: [
          "h-8 gap-xs rounded-sm px-md py-sm font-medium text-secondary",
          "hover:bg-primary-hover hover:text-secondary-hover data-popup-open:bg-primary-hover",
          "data-active:forced-highlight data-active:bg-secondary data-active:font-semibold data-active:text-secondary-hover data-active:hover:bg-secondary-hover",
          "[&_[data-slot=navigation-menu-chevron]]:size-4 [&_svg]:size-5 [&_svg]:text-fg-quaternary data-active:[&_svg]:text-fg-quaternary-hover",
        ],
        website: [
          "h-7 gap-xxs rounded-md px-sm py-xs font-semibold text-secondary",
          "hover:text-secondary-hover data-popup-open:text-secondary-hover data-active:text-secondary-hover",
          "[&_svg]:size-4 [&_svg]:text-fg-quaternary",
        ],
      },
    },
    defaultVariants: { variant: "app" },
  }
)

type NavigationMenuProps = NavigationMenuPrimitive.Root.Props &
  Pick<
    NavigationMenuPrimitive.Positioner.Props,
    "align" | "sideOffset" | "anchor" | "collisionPadding"
  > & {
    /** app: mục trong ứng dụng (Nav button) · website: header website (Dropdown header navigation button). Mặc định app. */
    variant?: NavigationMenuVariant
    /** Thêm class cho khung panel (Popup), ví dụ panel toàn chiều rộng bỏ bo góc và viền (Full-width header navigation). */
    popupClassName?: string
  }

/** Thẻ nav chứa danh sách liên kết; panel mở dưới mục có NavigationMenuTrigger. Đặt aria-label khi trang có nhiều nav. */
function NavigationMenu({
  variant = "app",
  align = "start",
  sideOffset = 8,
  anchor,
  collisionPadding = 16,
  popupClassName,
  className,
  children,
  ...props
}: NavigationMenuProps) {
  return (
    <VariantCtx.Provider value={variant}>
      <NavigationMenuPrimitive.Root
        data-slot="navigation-menu"
        data-variant={variant}
        className={cn(
          "relative flex max-w-max min-w-0 items-center",
          className
        )}
        {...props}
      >
        {children}
        <NavigationMenuPrimitive.Portal>
          <NavigationMenuPrimitive.Positioner
            side="bottom"
            align={align}
            sideOffset={sideOffset}
            anchor={anchor}
            collisionPadding={collisionPadding}
            className={cn(
              "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)",
              "transition-[top,left,right,bottom] duration-300 data-instant:transition-none motion-reduce:transition-none"
            )}
          >
            <NavigationMenuPrimitive.Popup
              data-slot="navigation-menu-popup"
              className={cn(
                "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) overflow-hidden rounded-2xl border border-secondary-alt bg-primary text-sm text-primary shadow-lg outline-none",
                "transition-[opacity,scale,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                "data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
                popupClassName
              )}
            >
              <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
            </NavigationMenuPrimitive.Popup>
          </NavigationMenuPrimitive.Positioner>
        </NavigationMenuPrimitive.Portal>
      </NavigationMenuPrimitive.Root>
    </VariantCtx.Provider>
  )
}

/** Danh sách mục ngang (Figma slot items, cách 2). */
function NavigationMenuList({
  className,
  ...props
}: NavigationMenuPrimitive.List.Props) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("flex min-w-0 list-none items-center gap-xxs", className)}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: NavigationMenuPrimitive.Item.Props) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative min-w-0", className)}
      {...props}
    />
  )
}

/** Chữ của mục ngang có đệm 2 mỗi bên (Figma Text padding); icon, phần tử khác giữ nguyên. */
function ItemText({ children }: { children?: React.ReactNode }) {
  return (
    <InlineText
      data-slot="navigation-menu-label"
      className={cn(ONE_LINE, "px-xxs")}
    >
      {children}
    </InlineText>
  )
}

/** Nút mở panel (Figma showChevron, open): aria-expanded theo panel, mũi tên xoay khi mở. */
function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  const variant = React.useContext(VariantCtx)
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle({ variant }), className)}
      {...props}
    >
      <ItemText>{children}</ItemText>
      <ChevronDownIcon
        data-slot="navigation-menu-chevron"
        aria-hidden
        className="transition-transform duration-200 group-data-popup-open/nav-trigger:rotate-180 motion-reduce:transition-none"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

/** Nội dung panel của một mục (Figma Menu: đệm 8, các Nav menu item cách 2). */
function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <InContentCtx.Provider value>
      <NavigationMenuPrimitive.Content
        data-slot="navigation-menu-content"
        className={cn(
          "flex w-max max-w-[calc(100vw-2rem)] flex-col gap-xxs p-md",
          "transition-[opacity,translate] duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
          "data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2",
          "data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2",
          className
        )}
        {...props}
      />
    </InContentCtx.Provider>
  )
}

type NavigationMenuLinkProps = NavigationMenuPrimitive.Link.Props & {
  /** Trong panel (Figma Nav menu item): icon 20 bên trái. Ở thanh ngang: icon trước chữ (showIconLeading). */
  icon?: React.ReactNode
  /** Trong panel: dòng mô tả dưới tiêu đề (showDescription). */
  description?: React.ReactNode
}

/**
 * Liên kết. Ở thanh ngang: kiểu Nav button; `active` cho trang hiện tại (aria-current="page", chữ Semibold).
 * Trong NavigationMenuContent: kiểu Nav menu item (rộng 320, tiêu đề, mô tả, icon).
 */
function NavigationMenuLink({
  className,
  icon,
  description,
  children,
  ...props
}: NavigationMenuLinkProps) {
  const variant = React.useContext(VariantCtx)
  const inContent = React.useContext(InContentCtx)
  if (!inContent) {
    return (
      <NavigationMenuPrimitive.Link
        data-slot="navigation-menu-link"
        className={cn(navigationMenuTriggerStyle({ variant }), className)}
        {...props}
      >
        {icon}
        <ItemText>{children}</ItemText>
      </NavigationMenuPrimitive.Link>
    )
  }
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex w-80 max-w-full items-start gap-xl rounded-md p-xl text-sm text-primary transition-colors outline-none",
        "hover:bg-primary-hover focus-visible:shadow-focus-ring data-active:bg-primary-hover",
        "[&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-fg-quaternary hover:[&>svg]:text-fg-quaternary-hover focus-visible:[&>svg]:text-fg-quaternary-hover data-active:[&>svg]:text-fg-quaternary-hover",
        className
      )}
      {...props}
    >
      {icon}
      <span className="flex min-w-0 flex-col gap-xs">
        <span className="font-semibold">{children}</span>
        {description ? (
          <span className="text-tertiary">{description}</span>
        ) : null}
      </span>
    </NavigationMenuPrimitive.Link>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
}
export type {
  NavigationMenuLinkProps,
  NavigationMenuProps,
  NavigationMenuVariant,
}
