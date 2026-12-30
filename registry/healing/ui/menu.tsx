"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { releasedOnTrigger } from "@/registry/healing/lib/hit-area"
import {
  asWritten,
  InlineText,
  OWN_NAME,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"

// Menu theo Figma Menu 18279:2654, Menu item 11546:537565, Menu header 3281:382878 (docs/mapping/menu.md).
// Khung shadcn Dropdown Menu (Base UI Menu): Root, Trigger,
// Content (Portal + Positioner + Popup), Item, CheckboxItem, RadioGroup, RadioItem, Group, Label, Separator,
// Shortcut, Sub, SubTrigger, SubContent.
// Khác shadcn: tên Menu (theo APG); size sm · md đặt ở Menu; tone danger thay variant destructive;
// dấu check, chấm của CheckboxItem, RadioItem ở cuối dòng (Figma phần cuối), không lùi đầu dòng (bỏ inset).

type MenuSize = "sm" | "md" | "mobile"
const MenuSizeContext = React.createContext<MenuSize>("sm")

type MenuProps = MenuPrimitive.Root.Props & {
  /**
   * sm (mặc định) · md: dòng cao 32 hoặc 36 px, chữ cùng Text sm Semibold, chỉ khác padding dọc ·
   * mobile (Figma Mobile dropdown menu item, Mobile context menu): dòng cao 44, icon 20, khung lề ngang 16, rộng tối thiểu 250.
   */
  size?: MenuSize
}

function Menu({ size = "sm", onOpenChange, ...props }: MenuProps) {
  return (
    <MenuSizeContext.Provider value={size}>
      <MenuPrimitive.Root
        {...props}
        onOpenChange={(open, details) => {
          if (releasedOnTrigger(details)) details.cancel()
          else onOpenChange?.(open, details)
        }}
      />
    </MenuSizeContext.Provider>
  )
}

/** Nút mở. Dùng `render` để gắn Button, Icon button (Base UI tự thêm aria-haspopup, aria-expanded). */
function MenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />
}

type MenuContentProps = MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding"> & {
    /** Neo menu vào chỗ khác thay cho nút mở: một phần tử, ref, hoặc một điểm tính bằng getBoundingClientRect. */
    anchor?: MenuPrimitive.Positioner.Props["anchor"]
  }

// Khung menu (Figma Menu slot): bo radius-xl 12, viền border-secondary_alt, shadow-lg, padding dọc 6 (dòng tự lùi ngang 6);
// rộng 216 tới 320, cao tối đa 320 rồi cuộn.
const POPUP = [
  // Màn hẹp (320, hoặc phóng to 400%): chừa hai bên 16, chữ dài xuống dòng thay vì lòi ra ngoài màn.
  "relative w-max min-w-54 max-w-[min(20rem,calc(100vw-2rem))] max-h-[min(20rem,var(--available-height))] origin-(--transform-origin)",
  "overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl bg-primary py-sm text-secondary shadow-lg",
  "inset-ring inset-ring-(--color-border-secondary-alt) outline-none [scrollbar-width:thin]",
  "transition-[opacity,scale] duration-100 motion-reduce:transition-none",
  "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
].join(" ")
/** Class khung menu, dùng chung cho Context menu. */
const MENU_CONTENT_CLASS = POPUP
/**
 * Thêm cho size mobile (Figma Mobile context menu: slot items lề ngang 16, không lề dọc; rộng 250).
 * Viền mảnh vẽ bên ngoài khung vì nền của dòng trải sát mép: không có viền thì menu chìm vào trang ở giao diện tối.
 */
const MENU_CONTENT_MOBILE_CLASS =
  "min-w-[250px] px-2xl py-0 inset-ring-0 ring ring-(--color-border-secondary-alt) forced-colors:border"

/** Menu thả xuống: mặc định mở dưới nút, canh trái, cách 8 px (Figma); rộng theo nội dung, từ 216 tới 320 px. */
function MenuContent({
  side = "bottom",
  align = "start",
  sideOffset = 8,
  alignOffset = 0,
  collisionPadding = 8,
  anchor,
  className,
  ...props
}: MenuContentProps) {
  const dir = usePortalDir()
  const size = React.useContext(MenuSizeContext)
  return (
    <MenuPrimitive.Portal dir={dir}>
      <MenuPrimitive.Positioner
        anchor={anchor}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        className="isolate z-50 outline-none print:hidden"
      >
        <MenuPrimitive.Popup
          data-slot="menu-content"
          className={cn(POPUP, size === "mobile" && MENU_CONTENT_MOBILE_CLASS, className)}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

// Dòng menu (Menu item): lùi ngang 6 trong khung, bo radius-sm, padding 10 / 6 (sm) hoặc 10 / 8 (md), icon cách chữ 8.
const ITEM_SIZE: Record<MenuSize, string> = {
  sm: "min-h-8 py-sm",
  md: "min-h-9 py-md",
  // Figma Mobile dropdown menu item: cao 44 (đệm dọc 12), mục không lề ngang (khung lo lề 16), icon 20; đang chạm nền bg-tertiary.
  // Nền chạm trải hết bề ngang khung (lùi -16, đệm 16) để vùng sáng không sát chữ.
  mobile:
    "-mx-2xl min-h-11 rounded-none px-2xl py-xl [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=menu-],&)_svg))]:size-5 data-highlighted:bg-tertiary active:bg-tertiary data-disabled:hover:bg-transparent data-disabled:active:bg-transparent [&_[data-slot$=indicator]_svg]:size-5",
}

const itemBase = [
  "group/menu-item relative mx-sm flex cursor-pointer items-center gap-x-md rounded-sm pe-sm ps-lg",
  // Có mô tả thì mô tả xuống dòng dưới; không có thì mọi thứ ở một hàng, nhãn dài tự xuống dòng cạnh icon.
  "has-[>[data-slot=menu-item-description]]:flex-wrap",
  "text-sm font-semibold text-secondary outline-none select-none",
  // hover, mũi tên tới: nền bg-primary_hover, chữ text-secondary_hover; đang nhấn: bg-primary_pressed.
  "data-highlighted:bg-primary-hover data-highlighted:text-secondary-hover active:bg-primary-pressed",
  // Dùng phím: thêm viền trong 2 px focus-ring (state focused).
  "focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring)",
  // Khoá: chuột trỏ, nhấn không đổi gì; mũi tên tới thì vẫn có nền, viền để biết đang đứng ở đâu.
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent data-disabled:hover:text-secondary data-disabled:active:bg-transparent",
  // Phần đầu: icon 16 fg-quaternary. Icon có class cỡ, màu riêng và icon của component khác (Avatar, Badge, Kbd) giữ nguyên.
  "[&_svg]:shrink-0 [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=menu-],&)_svg))]:size-4 [&>svg:not([class*='text-'])]:text-fg-quaternary",
]

type MenuItemProps = MenuPrimitive.Item.Props & {
  /** default · danger: chữ text-error-primary, icon fg-error-primary; đặt cuối menu, sau MenuSeparator. */
  tone?: "default" | "danger"
  /** Dòng phụ dưới nhãn: Text xs Regular, text-tertiary (Figma showDescription). */
  description?: React.ReactNode
}

function ItemDescription({ children }: { children: React.ReactNode }) {
  const size = React.useContext(MenuSizeContext)
  return (
    <span
      data-slot="menu-item-description"
      className={cn(
        "order-last min-w-0 basis-full text-xs font-normal text-tertiary group-has-[>svg]/menu-item:ps-6",
        // Figma Mobile dropdown menu item layout stacked: Text xs Medium text-quaternary, cách nhãn 2; lùi theo icon 20.
        size === "mobile" && "mt-xxs font-medium text-quaternary group-has-[>svg]/menu-item:ps-7"
      )}
    >
      {asWritten(children)}
    </span>
  )
}

/** Một hành động. Icon đặt trước chữ trong children; MenuShortcut ở cuối. */
function MenuItem({ tone = "default", description, className, children, ...props }: MenuItemProps) {
  const size = React.useContext(MenuSizeContext)
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      data-tone={tone}
      className={cn(
        itemBase,
        ITEM_SIZE[size],
        tone === "danger" &&
          "text-error-primary data-highlighted:text-error-primary-hover data-disabled:hover:text-error-primary [&>svg:not([class*='text-'])]:text-fg-error-primary",
        className
      )}
      {...props}
    >
      <InlineText className={SHARE_ROW}>{children}</InlineText>
      {description != null ? <ItemDescription>{description}</ItemDescription> : null}
    </MenuPrimitive.Item>
  )
}

type MenuCheckboxItemProps = MenuPrimitive.CheckboxItem.Props & {
  description?: React.ReactNode
  /**
   * check (mặc định): dấu check brand khi bật, cho lựa chọn hiển thị (Lưới, Thước) ·
   * switch: công tắc luôn thấy ở cuối dòng, cho thiết lập có hiệu lực ngay (Thông báo, Chế độ tối).
   */
  indicator?: "check" | "switch"
}

/**
 * Công tắc cuối dòng (Figma Menu item showTrailing, Switch sm 36 × 20), canh giữa cả dòng kể cả khi có mô tả.
 * Chỉ để nhìn: cả dòng là một nút bật tắt (menuitemcheckbox), nên không đặt Switch thật vào trong.
 */
function SwitchMark({ size }: { size: MenuSize }) {
  return (
    <span
      aria-hidden="true"
      data-slot="menu-checkbox-item-switch"
      className={cn(
        "absolute top-1/2 end-sm flex h-5 w-9 -translate-y-1/2 items-center rounded-full bg-tertiary p-xxs inset-ring inset-ring-(--color-border-primary)",
        "transition-[background-color,box-shadow] duration-150 motion-reduce:transition-none",
        "group-data-checked/menu-item:bg-brand-control group-data-checked/menu-item:shadow-xs-skeuomorphic group-data-checked/menu-item:inset-ring-0 group-data-checked/menu-item:forced-highlight",
        size === "mobile" && "end-2xl"
      )}
    >
      <span className="size-4 rounded-full bg-fg-control-thumb-off shadow-sm transition-transform duration-150 ease-out group-data-checked/menu-item:translate-x-4 rtl:group-data-checked/menu-item:-translate-x-4 group-data-checked/menu-item:bg-fg-on-brand-control motion-reduce:transition-none" />
    </span>
  )
}

/** Dòng bật, tắt (role menuitemcheckbox): đang bật hiện dấu check brand ở cuối dòng, hoặc công tắc (indicator="switch"). */
function MenuCheckboxItem({ description, indicator = "check", className, children, ...props }: MenuCheckboxItemProps) {
  const size = React.useContext(MenuSizeContext)
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      // Công tắc đặt ngoài dòng chữ: chừa bên phải đủ 36 của công tắc và khoảng cách 8.
      className={cn(itemBase, ITEM_SIZE[size], indicator === "switch" && (size === "mobile" ? "pe-15" : "pe-12.5"), className)}
      {...props}
    >
      <InlineText className={SHARE_ROW}>{children}</InlineText>
      {indicator === "switch" ? (
        <SwitchMark size={size} />
      ) : (
        <MenuPrimitive.CheckboxItemIndicator
          data-slot="menu-checkbox-item-indicator"
          className="ms-auto flex text-fg-brand-primary"
        >
          <CheckIcon aria-hidden="true" className="size-4" />
        </MenuPrimitive.CheckboxItemIndicator>
      )}
      {description != null ? <ItemDescription>{description}</ItemDescription> : null}
    </MenuPrimitive.CheckboxItem>
  )
}

/** Nhóm lựa chọn một trong nhiều (value, onValueChange). */
function MenuRadioGroup(props: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />
}

type MenuRadioItemProps = MenuPrimitive.RadioItem.Props & { description?: React.ReactNode }

/** Một lựa chọn trong MenuRadioGroup (role menuitemradio): đang chọn hiện chấm brand ở cuối dòng. */
function MenuRadioItem({ description, className, children, ...props }: MenuRadioItemProps) {
  const size = React.useContext(MenuSizeContext)
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={cn(itemBase, ITEM_SIZE[size], className)}
      {...props}
    >
      <InlineText className={SHARE_ROW}>{children}</InlineText>
      <MenuPrimitive.RadioItemIndicator
        data-slot="menu-radio-item-indicator"
        className="ms-auto flex size-4 shrink-0 items-center justify-center"
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-fg-brand-primary" />
      </MenuPrimitive.RadioItemIndicator>
      {description != null ? <ItemDescription>{description}</ItemDescription> : null}
    </MenuPrimitive.RadioItem>
  )
}

type MenuAccountItemProps = Omit<MenuPrimitive.RadioItem.Props, "children"> & {
  /** Avatar 40 (size lg) bên trái. */
  avatar: React.ReactNode
  /** Tên tài khoản: Text sm Semibold text-primary. */
  name: React.ReactNode
  /** Dòng phụ (email): Text sm text-tertiary. */
  email?: React.ReactNode
}

/**
 * Dòng chọn tài khoản (Figma Dropdown account list item): đặt trong MenuRadioGroup, value là id tài khoản.
 * menuitemradio có aria-checked; tên đọc là tên + email. Đệm 8, bo sm, avatar, chữ, vòng radio cách nhau 6;
 * vòng radio 16 ở góc trên phải, chọn thì nền brand-control và chấm trắng như Radio.
 */
function MenuAccountItem({ avatar, name, email, className, ...props }: MenuAccountItemProps) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-account-item"
      className={cn(itemBase, "my-xxs flex-nowrap items-start gap-x-sm p-md font-normal", className)}
      {...props}
    >
      {avatar}
      <span className="flex min-w-0 flex-1 flex-col self-center">
        <span dir="auto" className={cn(OWN_NAME, "font-semibold text-primary")} onPointerEnter={titleWhenCut}>
          {name}
        </span>
        {email != null ? (
          <span dir="auto" className={cn(OWN_NAME, "text-tertiary")} onPointerEnter={titleWhenCut}>
            {email}
          </span>
        ) : null}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "mt-xxs flex size-4 shrink-0 items-center justify-center rounded-full bg-primary inset-ring inset-ring-(--color-border-control)",
          "group-data-checked/menu-item:bg-brand-control group-data-checked/menu-item:shadow-xs-skeuomorphic group-data-checked/menu-item:inset-ring-0 group-data-checked/menu-item:forced-highlight"
        )}
      >
        <span className="hidden size-1.5 rounded-full bg-fg-on-brand-control group-data-checked/menu-item:block" />
      </span>
    </MenuPrimitive.RadioItem>
  )
}

/** Nhóm dòng có tên (MenuLabel bên trong). */
function MenuGroup({ className, ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="menu-group" className={cn("flex flex-col", className)} {...props} />
}

/** Tên nhóm (Menu header subheading): Text xs Semibold text-brand-secondary, thẳng chữ dòng (lùi 16). */
function MenuLabel({ className, children, ...props }: MenuPrimitive.GroupLabel.Props) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-label"
      className={cn("px-2xl pt-sm pb-xxs text-xs font-semibold text-brand-secondary", className)}
      {...props}
    >
      {asWritten(children)}
    </MenuPrimitive.GroupLabel>
  )
}

type MenuHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Dòng đậm: tên người dùng, tên nhóm. Text sm Semibold text-primary. */
  title: React.ReactNode
  /** Dòng phụ: email, vai trò. Text sm text-tertiary. */
  description?: React.ReactNode
  /** Avatar 40 (size md) bên trái: Figma type avatar-group. Không có thì là type header. */
  avatar?: React.ReactNode
}

/**
 * Phần đầu menu (Menu header type header, avatar-group): tài khoản đang đăng nhập ở đầu MenuContent.
 * Đặt đầu tiên: sát mép trên menu, cách dòng đầu 6 như Figma. Không bấm được, không là menuitem; viền dưới 1 px border-secondary vẽ phía trong (cao 64 như Figma).
 * Có avatar: đệm 12, avatar cách chữ 8. Không avatar: đệm ngang 16, dọc 12.
 */
function MenuHeader({ className, title, description, avatar, ...props }: MenuHeaderProps) {
  return (
    <div
      data-slot="menu-header"
      className={cn(
        "-mt-sm mb-sm flex min-w-0 items-center gap-md text-sm shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
        avatar ? "p-xl" : "px-2xl py-xl",
        className
      )}
      {...props}
    >
      {avatar}
      <div className="flex min-w-0 flex-col">
        <span dir="auto" className={cn(OWN_NAME, "font-semibold text-primary")} onPointerEnter={titleWhenCut}>
          {title}
        </span>
        {description ? (
          <span dir="auto" className={cn(OWN_NAME, "text-tertiary")} onPointerEnter={titleWhenCut}>
            {description}
          </span>
        ) : null}
      </div>
    </div>
  )
}

/** Vạch ngăn (Menu item divider=true): 1 px border-secondary hết bề ngang, cao 9 (cách 4 trên dưới). */
function MenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      className={cn("my-xs h-px bg-(--color-border-secondary)", className)}
      {...props}
    />
  )
}

/** Phím tắt ở cuối dòng: Text xs Medium text-quaternary. Chỉ để nhìn; khai báo phím thật ở nơi xử lý phím. */
function MenuShortcut({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menu-shortcut"
      className={cn("ms-auto shrink-0 pe-xs ps-md text-xs font-medium tracking-wide text-quaternary", className)}
      {...props}
    >
      {asWritten(children, "ltr")}
    </span>
  )
}

/** Menu con: bọc MenuSubTrigger và MenuSubContent. */
function MenuSub(props: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-sub" {...props} />
}

/** Dòng mở menu con: chevron cuối dòng; menu con đang mở giữ nền hover (state open). */
function MenuSubTrigger({ className, children, ...props }: MenuPrimitive.SubmenuTrigger.Props) {
  const size = React.useContext(MenuSizeContext)
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-sub-trigger"
      className={cn(itemBase, ITEM_SIZE[size], "data-popup-open:bg-primary-hover", className)}
      {...props}
    >
      <InlineText className={SHARE_ROW}>{children}</InlineText>
      <ChevronRightIcon aria-hidden="true" className="ms-auto size-4 text-fg-quaternary rtl:-scale-x-100" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

/** Menu con: mở về phía cuối dòng (bên phải; viết từ phải sang trái thì bên trái), dòng đầu thẳng hàng dòng mở. */
function MenuSubContent({ side = "inline-end", align = "start", sideOffset = 2, alignOffset = -6, ...props }: MenuContentProps) {
  return (
    <MenuContent
      data-slot="menu-sub-content"
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      {...props}
    />
  )
}

export {
  Menu,
  MenuAccountItem,
  MENU_CONTENT_CLASS,
  MENU_CONTENT_MOBILE_CLASS,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuHeader,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSizeContext,
  MenuSubTrigger,
  MenuTrigger,
}
export type { MenuAccountItemProps, MenuContentProps, MenuItemProps, MenuProps, MenuSize }
