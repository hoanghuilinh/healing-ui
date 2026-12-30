"use client"

import * as React from "react"
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import { cva } from "class-variance-authority"

import {
  asWritten,
  InlineText,
  ONE_LINE,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { smoothScroll } from "@/registry/healing/lib/media-query"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { showInRow, useRowEdges } from "@/registry/healing/lib/scroll-row"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Nav button (1165:736) cho mục ngang trong ứng dụng; Dropdown header navigation button (9175:550142)
// cho header website; Tab type line (43:2412) cho hàng liên kết trông như tab; panel Dropdown header navigation (1288:189) với
// Nav menu item (1280:1541).
// Header navigation (18266:7342) là cả thanh đầu trang: phần menu liên kết là component này, phần còn lại là Blocks.
// Khung shadcn (Base UI NavigationMenu). Bảng ánh xạ: docs/mapping/navigation-menu.md.

type NavigationMenuVariant = "app" | "website" | "line"

const VariantCtx = React.createContext<NavigationMenuVariant>("app")
const InContentCtx = React.createContext(false)
/** Hàng line đang là khung cuộn (dài hơn khung, hoặc chưa đo): vòng focus vẽ phía trong để không bị cắt. */
const ScrollsCtx = React.createContext(false)

/**
 * Kiểu mục ngang. app (Figma Nav button): cao 32, chữ Medium, mục hiện tại nền bg-secondary.
 * website (Figma Dropdown header navigation button): cao 28, chữ Semibold, không nền.
 * line (Figma Tab, type line, md): cao 36, mục hiện tại có gạch dưới 2 px.
 */
const navigationMenuTriggerStyle = cva(
  [
    "group/nav-trigger inline-flex w-max max-w-full shrink-0 items-center justify-center text-sm whitespace-nowrap transition-colors outline-none",
    "focus-visible:shadow-focus-ring",
    // Base UI khoá nút mở bằng aria-disabled (vẫn tới được bằng phím), không phải disabled của trình duyệt.
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    // Màu icon là --nav-icon của từng kiểu. Icon có class màu riêng, icon của component khác (Badge, Avatar) giữ nguyên.
    "[--nav-icon:var(--color-fg-quaternary)] [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot^=navigation-menu-],[data-slot=spinner],&)_svg))]:text-(--nav-icon) [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        app: [
          "h-8 gap-xs rounded-sm px-md py-sm font-medium text-secondary",
          "hover:bg-primary-hover hover:text-secondary-hover data-popup-open:bg-primary-hover",
          "data-active:forced-highlight data-active:bg-secondary data-active:font-semibold data-active:text-secondary-hover data-active:hover:bg-secondary-hover",
          "data-disabled:hover:bg-transparent data-disabled:hover:text-secondary",
          "[&_:where(svg:not(&_[data-slot]:not([data-slot^=navigation-menu-],[data-slot=spinner],&)_svg))]:size-5 [&_[data-slot=navigation-menu-chevron]]:size-4",
          "hover:[--nav-icon:var(--color-fg-quaternary-hover)] data-disabled:hover:[--nav-icon:var(--color-fg-quaternary)] data-active:[--nav-icon:var(--color-fg-quaternary-hover)]",
        ],
        website: [
          "h-7 gap-xxs rounded-md px-sm py-xs font-semibold text-secondary",
          "hover:text-secondary-hover data-popup-open:text-secondary-hover data-active:text-secondary-hover",
          "data-disabled:hover:text-secondary",
          "[&_:where(svg:not(&_[data-slot]:not([data-slot^=navigation-menu-],[data-slot=spinner],&)_svg))]:size-4",
        ],
        line: [
          "h-9 gap-xs border-b-2 border-transparent px-xxs pt-xs pb-lg font-medium text-quaternary",
          // Badge sau chữ thì cách mép 4 như chữ (Figma Tab: đệm 2 bên trong bọc cả chữ lẫn Badge).
          "has-[>[data-slot=navigation-menu-label]~[data-slot=badge]]:pe-xs",
          "hover:border-primary hover:text-secondary data-popup-open:text-secondary",
          "data-active:border-(--color-fg-brand-primary) data-active:font-semibold data-active:text-brand-secondary data-active:hover:border-(--color-fg-brand-primary) data-active:hover:text-brand-secondary-hover",
          "data-disabled:hover:border-transparent data-disabled:hover:text-quaternary",
          "data-active:[--nav-icon:var(--color-fg-brand-secondary-hover)] [&_:where(svg:not(&_[data-slot]:not([data-slot^=navigation-menu-],[data-slot=spinner],&)_svg))]:size-4",
          // Tương phản cao: trình duyệt vẽ cả viền trong suốt, nên mục thường phải có gạch trùng màu nền.
          "forced-colors:not-data-active:not-hover:border-[Canvas]",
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
    /**
     * app: mục trong ứng dụng (Nav button) · website: header website (Dropdown header navigation button) · line: hàng liên kết trông như
     * tab, có gạch dưới, cho các trang con của một mục. Mặc định app.
     */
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
  const dir = usePortalDir()
  return (
    <VariantCtx.Provider value={variant}>
      <NavigationMenuPrimitive.Root
        data-slot="navigation-menu"
        data-variant={variant}
        className={cn(
          "relative flex min-w-0 items-center",
          variant === "line" ? "w-full" : "max-w-max",
          className
        )}
        {...props}
      >
        {children}
        <NavigationMenuPrimitive.Portal dir={dir}>
          <NavigationMenuPrimitive.Positioner
            side="bottom"
            align={align}
            sideOffset={sideOffset}
            anchor={anchor}
            collisionPadding={collisionPadding}
            className={cn(
              "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) print:hidden",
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

/**
 * Danh sách mục ngang (Figma slot items, cách 2). variant line: cách 12, đường kẻ 1 px chạy hết khung; dài hơn khung thì cuộn ngang và mục
 * hiện tại tự cuộn vào khung.
 */
function NavigationMenuList({
  className,
  children,
  ref,
  ...props
}: NavigationMenuPrimitive.List.Props) {
  const line = React.useContext(VariantCtx) === "line"
  const own = React.useRef<HTMLUListElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const scrolls = useRowEdges(own, line, children).overflow !== false && line
  return (
    <ScrollsCtx.Provider value={scrolls}>
      <NavigationMenuPrimitive.List
        ref={own}
        data-slot="navigation-menu-list"
        className={cn(
          "flex min-w-0 list-none items-center",
          line
            ? "flex-1 gap-xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
            : "gap-xxs",
          scrolls &&
            "[scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden",
          className
        )}
        {...props}
      >
        {children}
      </NavigationMenuPrimitive.List>
    </ScrollsCtx.Provider>
  )
}

function NavigationMenuItem({
  className,
  ...props
}: NavigationMenuPrimitive.Item.Props) {
  const line = React.useContext(VariantCtx) === "line"
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      // Hàng line thiếu chỗ thì cuộn; hàng thường thì các mục hẹp lại, chữ có dấu ba chấm.
      className={cn("relative", line ? "shrink-0" : "min-w-0", className)}
      {...props}
    />
  )
}

/** Class của một mục ở thanh ngang, trigger và liên kết như nhau. */
function useItemClass(className: Parameters<typeof cn>[number]) {
  const variant = React.useContext(VariantCtx)
  const scrolls = React.useContext(ScrollsCtx)
  return cn(
    navigationMenuTriggerStyle({ variant }),
    scrolls &&
      "focus-visible:shadow-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
    className
  )
}

/** Chữ của mục ngang có đệm 2 mỗi bên (Figma Text padding); icon, phần tử khác giữ nguyên. */
function ItemText({ children }: { children?: React.ReactNode }) {
  return (
    <InlineText
      data-slot="navigation-menu-label"
      className={cn(ONE_LINE, "px-xxs")}
      onPointerEnter={titleWhenCut}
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
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={useItemClass(className)}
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

// Panel mới trượt vào từ phía của mục vừa trỏ tới. Base UI báo trái, phải thật của màn hình nên không đổi theo chiều viết. Để ngoài cn():
// dự án bật rtl trong components.json thì lệnh cài của shadcn đảo mọi translate-x viết trong className.
const SLIDE = [
  "data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2",
  "data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2",
]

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
          SLIDE,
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

/** Liên kết ở thanh ngang. Hàng line đang cuộn: mục hiện tại khuất ngoài khung thì cuộn hàng tới nó, không cuộn trang. */
function BarLink({
  className,
  active,
  ref,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  const scrolls = React.useContext(ScrollsCtx)
  const own = React.useRef<HTMLAnchorElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  // Chỉ cuộn êm khi người dùng vừa sang trang khác, mở trang ra thì đứng sẵn ở đó.
  const seen = React.useRef(active)
  React.useEffect(() => {
    const behavior = seen.current === active ? "instant" : smoothScroll()
    seen.current = active
    const row = own.current?.closest<HTMLElement>(
      "[data-slot=navigation-menu-list]"
    )
    if (active && scrolls && row) showInRow(row, own.current!, behavior)
  }, [active, scrolls])
  return (
    <NavigationMenuPrimitive.Link
      ref={own}
      data-slot="navigation-menu-link"
      active={active}
      className={useItemClass(className)}
      {...props}
    />
  )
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
  const inContent = React.useContext(InContentCtx)
  if (!inContent) {
    return (
      <BarLink className={className} {...props}>
        {icon}
        <ItemText>{children}</ItemText>
      </BarLink>
    )
  }
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex w-80 max-w-full items-start gap-xl rounded-md p-xl text-sm text-primary transition-colors outline-none",
        "hover:bg-primary-hover focus-visible:shadow-focus-ring data-active:bg-primary-hover",
        "[--nav-icon:var(--color-fg-quaternary)] [&>:where(svg:not([class*='text-']))]:text-(--nav-icon) [&>svg]:size-5 [&>svg]:shrink-0",
        "hover:[--nav-icon:var(--color-fg-quaternary-hover)] focus-visible:[--nav-icon:var(--color-fg-quaternary-hover)] data-active:[--nav-icon:var(--color-fg-quaternary-hover)]",
        className
      )}
      {...props}
    >
      {icon}
      <span className="flex min-w-0 flex-col gap-xs">
        <span className="font-semibold">{asWritten(children)}</span>
        {description ? (
          <span className="text-tertiary">{asWritten(description)}</span>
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
