"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { LayoutSidebarIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility, type ButtonUtilityProps } from "@/registry/healing/ui/button-utility"
import { Drawer, DrawerContent, DrawerTitle } from "@/registry/healing/ui/drawer"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Sidebar (18273:24635, type simple · sections-dividers · sections-subheadings · slim; style flush · floating;
// breakpoint mobile là ngăn kéo), Nav item (1152:89220), Nav sub item (18951:4074), Nav section header (18951:4054).
// Khung shadcn Sidebar (bản Base UI), rút gọn. Bảng ánh xạ: docs/mapping/sidebar.md.

const DRAWER_QUERY = { tablet: "(max-width: 767px)", desktop: "(max-width: 1023px)" }
const SHORTCUT = "b"

const LABELS = {
  nav: "Main",
  open: "Open menu",
  collapse: "Collapse sidebar",
  expand: "Expand sidebar",
}

type SidebarState = "expanded" | "collapsed"

type SidebarContextValue = {
  state: SidebarState
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  /** Màn hẹp hơn drawerBelow: thanh bên là ngăn kéo. */
  isMobile: boolean
  drawerBelow: "tablet" | "desktop"
  toggleSidebar: () => void
  sidebarId: string
  shortcut: boolean
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

/** Trạng thái thanh bên: mở rộng hay thu gọn (desktop), ngăn kéo mở hay đóng (mobile). Dùng trong SidebarProvider. */
function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>.")
  return ctx
}

function useIsMobile(query: string) {
  const [mobile, setMobile] = React.useState(false)
  React.useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])
  return mobile
}

type SidebarProviderProps = React.ComponentProps<"div"> & {
  /** Mở rộng lúc đầu (không điều khiển). Mặc định true. */
  defaultOpen?: boolean
  /** Mở rộng (điều khiển). */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Phím tắt Ctrl hoặc ⌘ + B. Tắt khi trang có nhiều SidebarProvider. Mặc định true. */
  keyboardShortcut?: boolean
  /** Màn hẹp hơn mốc này thì thanh bên thành ngăn kéo: tablet là 768 (mặc định), desktop là 1024, khi nội dung cần trọn bề ngang máy tính bảng. */
  drawerBelow?: "tablet" | "desktop"
}

/**
 * Bọc thanh bên và phần nội dung (SidebarInset). Ctrl hoặc ⌘ + B thu gọn, mở rộng.
 * Rộng theo Figma: --sidebar-width 280, --sidebar-width-icon 68 (slim).
 */
function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  keyboardShortcut = true,
  drawerBelow = "tablet",
  className,
  style,
  children,
  ...props
}: SidebarProviderProps) {
  const isMobile = useIsMobile(DRAWER_QUERY[drawerBelow])
  const [openMobile, setOpenMobile] = React.useState(false)
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const sidebarId = React.useId()

  const setOpen = React.useCallback(
    (value: boolean) => {
      if (openProp === undefined) setOpenState(value)
      onOpenChange?.(value)
    },
    [openProp, onOpenChange]
  )

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) setOpenMobile((v) => !v)
    else setOpen(!open)
  }, [isMobile, open, setOpen])

  React.useEffect(() => {
    if (!keyboardShortcut) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === SHORTCUT && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [toggleSidebar, keyboardShortcut])

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      state: open ? "expanded" : "collapsed",
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      drawerBelow,
      toggleSidebar,
      sidebarId,
      shortcut: keyboardShortcut,
    }),
    [open, setOpen, openMobile, isMobile, drawerBelow, toggleSidebar, sidebarId, keyboardShortcut]
  )

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        style={{ "--sidebar-width": "280px", "--sidebar-width-icon": "68px", ...style } as React.CSSProperties}
        className={cn("group/sidebar-wrapper flex min-h-svh w-full", className)}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

type SidebarVariant = "flush" | "floating"
type SidebarCollapsible = "icon" | "none"

type SidebarProps = React.ComponentProps<"div"> & {
  /** flush: dính cạnh, viền phải (mặc định) · floating: thẻ lùi 4, bo 12, viền, bóng xs (nền trang bg-secondary). */
  variant?: SidebarVariant
  /** icon: thu gọn còn rail 68 chỉ có icon (Figma slim) · none: luôn mở rộng. Mặc định icon. */
  collapsible?: SidebarCollapsible
  /** Tên vùng điều hướng (thẻ nav). Mặc định "Main". */
  "aria-label"?: string
}

/**
 * Thanh điều hướng dọc. Desktop: cột rộng 280, thu gọn 68. Dưới 768 px (hoặc 1024, xem drawerBelow): ngăn kéo trái mở bằng SidebarTrigger.
 */
function Sidebar({
  variant = "flush",
  collapsible = "icon",
  className,
  children,
  "aria-label": ariaLabelProp,
  ...props
}: SidebarProps) {
  const labels = useLabels("sidebar", LABELS)
  const ariaLabel = ariaLabelProp ?? labels.nav
  const { state, isMobile, drawerBelow, openMobile, setOpenMobile, sidebarId } = useSidebar()
  const collapsed = collapsible === "icon" && state === "collapsed"

  if (isMobile) {
    return (
      <Drawer side="left" open={openMobile} onOpenChange={setOpenMobile}>
        <DrawerContent size="sm" showCloseButton={false} className="w-(--sidebar-width) max-w-[85vw]">
          <DrawerTitle className="sr-only">{ariaLabel}</DrawerTitle>
          <nav
            id={sidebarId}
            aria-label={ariaLabel}
            data-slot="sidebar"
            data-mobile=""
            className="group/sidebar flex h-full min-h-0 flex-col"
          >
            {children}
          </nav>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <div
      data-slot="sidebar-container"
      data-state={collapsed ? "collapsed" : "expanded"}
      data-variant={variant}
      className={cn(
        "sticky top-0 hidden max-h-svh shrink-0 self-stretch",
        drawerBelow === "desktop" ? "desktop:flex" : "tablet:flex",
        "w-(--sidebar-width) transition-[width] duration-200 ease-out motion-reduce:transition-none",
        collapsed && "w-(--sidebar-width-icon)",
        variant === "floating" && "p-xs",
        className
      )}
      {...props}
    >
      <nav
        id={sidebarId}
        aria-label={ariaLabel}
        data-slot="sidebar"
        data-collapsed={collapsed ? "" : undefined}
        className={cn(
          "group/sidebar flex min-h-0 w-full flex-col overflow-hidden bg-primary",
          variant === "flush" ? "border-r border-secondary" : "rounded-xl border border-secondary shadow-xs"
        )}
      >
        {children}
      </nav>
    </div>
  )
}

/** Đầu thanh: logo, ô tìm, nút thu gọn (Figma Header: đệm 20, khe 20; thu gọn đệm 12). */
function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn(
        "flex flex-col gap-3xl p-3xl group-data-collapsed/sidebar:items-center group-data-collapsed/sidebar:px-xl",
        className
      )}
      {...props}
    />
  )
}

/**
 * Phần cuộn chứa các nhóm mục (Figma Navigation: đệm ngang 16; thu gọn 12). Vùng cuộn nới thêm 4 px trên, dưới để viền
 * focus của mục đầu, mục cuối không bị cắt; vị trí các mục không đổi.
 */
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn(
        "-mt-xs flex min-h-0 flex-1 flex-col gap-xl overflow-x-hidden overflow-y-auto px-2xl py-xs group-data-collapsed/sidebar:items-center group-data-collapsed/sidebar:px-xl",
        className
      )}
      {...props}
    />
  )
}

/** Chân thanh: liên kết phụ, thẻ tài khoản (Figma Footer: đệm ngang 16, dưới 20, khe 12; thu gọn đệm 12, dưới 16). */
function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "flex flex-col gap-xl px-2xl pb-3xl group-data-collapsed/sidebar:items-center group-data-collapsed/sidebar:px-xl group-data-collapsed/sidebar:pb-2xl",
        className
      )}
      {...props}
    />
  )
}

/** Đường kẻ giữa các nhóm (Figma type sections-dividers). */
function SidebarSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return (
    <hr
      data-slot="sidebar-separator"
      className={cn("my-xs w-full shrink-0 border-0 border-t border-secondary", className)}
      {...props}
    />
  )
}

/** Một nhóm mục; có SidebarGroupLabel thì là nhóm có tên (Figma type sections-subheadings). */
function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("flex w-full flex-col", className)} {...props} />
}

type SidebarGroupLabelProps = React.ComponentProps<"div"> & {
  /** Nút cuối dòng (Figma showAction): ví dụ ButtonUtility 4xs tertiary "Thêm dự án". */
  action?: React.ReactNode
}

/** Tên nhóm (Figma Nav section header): Text xs Semibold text-tertiary, cao 28. Ẩn khi thu gọn. */
function SidebarGroupLabel({ className, action, children, ...props }: SidebarGroupLabelProps) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "flex min-h-7 items-center gap-md px-md pt-md pb-xs text-xs font-semibold text-tertiary group-data-collapsed/sidebar:sr-only",
        className
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {action}
    </div>
  )
}

/** Danh sách mục (ul), khe 2. */
function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("flex w-full list-none flex-col gap-xxs p-0", className)} {...props} />
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={cn("group/menu-item relative has-[>[data-slot=sidebar-menu-action]]:flex has-[>[data-slot=sidebar-menu-action]]:items-center has-[>[data-slot=sidebar-menu-action]]:gap-xxs", className)}
      {...props}
    />
  )
}

type SidebarMenuButtonProps = useRender.ComponentProps<"button"> & {
  /** Trang hiện tại (Figma current): nền bg-secondary, chữ Semibold. Liên kết thì ra aria-current="page". */
  isActive?: boolean
  /** sm 32 · md 36 (mặc định, Figma thường dùng md). */
  size?: "sm" | "md"
  /** Chữ tooltip khi thanh thu gọn (Figma iconOnly). Mặc định lấy từ chữ của mục nếu là chuỗi. */
  tooltip?: string
}

const MENU_BUTTON = cn(
  "group/menu-button flex w-full min-w-0 items-center gap-md overflow-hidden rounded-md px-md text-left text-sm font-medium text-secondary outline-none transition-colors",
  // Nổi lên khi focus: nền của mục kế dưới (trang hiện tại, hover) không che cạnh dưới của viền.
  "hover:bg-primary-hover hover:text-secondary-hover focus-visible:relative focus-visible:z-10 focus-visible:shadow-focus-ring",
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  "data-active:bg-secondary data-active:font-semibold data-active:text-primary data-active:hover:bg-secondary-hover data-active:forced-highlight",
  "[&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-fg-quaternary hover:[&>svg]:text-fg-quaternary-hover data-active:[&>svg]:text-fg-secondary data-active:hover:[&>svg]:text-fg-secondary",
  "[&>span:last-child]:truncate",
  "group-data-collapsed/sidebar:size-9 group-data-collapsed/sidebar:justify-center group-data-collapsed/sidebar:p-0",
  "group-data-collapsed/sidebar:[&>:not(svg)]:sr-only group-data-collapsed/sidebar:[&>svg:not(:first-child)]:hidden"
)

/**
 * Mục điều hướng (Figma Nav item): icon 20, nhãn, badge, mũi tên nhóm con. Liên kết: render={<a href="…" />}.
 * Thu gọn: chỉ còn icon 36 × 36, nhãn chuyển thành tooltip bên phải.
 */
function SidebarMenuButton({ className, isActive = false, size = "md", tooltip, render, children, ...props }: SidebarMenuButtonProps) {
  const { state, isMobile } = useSidebar()
  const isLink = React.isValidElement(render) && (render.type === "a" || "href" in (render.props as object))
  const element = useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        ...({ "data-slot": "sidebar-menu-button", "data-size": size } as object),
        ...(isActive ? ({ "data-active": "", ...(isLink ? { "aria-current": "page" } : {}) } as object) : {}),
        ...(!render ? { type: "button" as const } : {}),
        className: cn(MENU_BUTTON, size === "md" ? "h-9" : "h-8", className),
        children,
      },
      props
    ),
  })
  const label = tooltip ?? collectText(children)
  if (state !== "collapsed" || isMobile || !label) return element
  return (
    <Tooltip>
      <TooltipTrigger render={element as React.ReactElement<Record<string, unknown>>} />
      <TooltipContent side="right" arrow>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function collectText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(collectText).join("").trim()
  if (React.isValidElement(node)) return collectText((node.props as { children?: React.ReactNode }).children)
  return ""
}

const RAIL_BUTTON = cn(
  "group/rail-button flex min-w-0 flex-col items-center gap-xs text-xs font-medium text-secondary outline-none transition-colors",
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  "data-active:font-semibold data-active:text-primary [&_svg]:shrink-0 [&_svg]:text-fg-quaternary"
)
const RAIL_VARIANT = {
  /** Figma style full-active: cả ô đổi nền, icon 20. */
  full: "w-full rounded-md p-md hover:bg-primary-hover focus-visible:shadow-focus-ring data-active:bg-tertiary data-active:forced-highlight [&_svg]:size-5",
  /** Figma style icon-active: chỉ khung icon 40 đổi nền (bg-primary nổi), icon 24; hợp thanh nền xám. */
  icon: "w-full [&_svg]:size-6",
} as const

// Figma Nav item (vertical) icon-active current: viền 1 px đen 8%, bốn lớp bóng mờ 1 đến 3%, gờ sáng trên, gờ tối dưới.
const RAIL_ICON_ACTIVE_SHADOW =
  "group-data-active/rail-button:shadow-[inset_0_1px_0_var(--color-white),inset_0_-1px_0_color-mix(in_srgb,var(--color-black)_3%,transparent),0_1px_2px_-0.5px_color-mix(in_srgb,var(--color-black)_3%,transparent),0_3px_3px_-1px_color-mix(in_srgb,var(--color-black)_3%,transparent),0_8px_5px_-2px_color-mix(in_srgb,var(--color-black)_2%,transparent),0_14px_5px_-3px_color-mix(in_srgb,var(--color-black)_1%,transparent),0_0_0_1px_color-mix(in_srgb,var(--color-black)_8%,transparent)]"

type SidebarRailButtonProps = useRender.ComponentProps<"button"> & {
  /** Trang hiện tại (Figma current). Liên kết thì ra aria-current="page". */
  isActive?: boolean
  /** full (mặc định): cả ô đổi nền · icon: chỉ khung icon đổi nền, cho rail nền xám (Figma surface gray-lighter). */
  variant?: keyof typeof RAIL_VARIANT
  /** Icon từ @healing-icons/react. */
  icon: React.ReactNode
  /** Ẩn nhãn khỏi màn hình, vẫn là tên đọc (Figma showText=false). */
  hideLabel?: boolean
}

/**
 * Mục điều hướng dọc (Figma Nav item (vertical)): icon trên, nhãn Text xs dưới; cho rail dọc, tab bar.
 * Đặt trong SidebarMenuItem; liên kết: render={<a href="…" />}.
 */
function SidebarRailButton({
  className,
  isActive = false,
  variant = "full",
  icon,
  hideLabel = false,
  render,
  children,
  ...props
}: SidebarRailButtonProps) {
  const isLink = React.isValidElement(render) && (render.type === "a" || "href" in (render.props as object))
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        ...({ "data-slot": "sidebar-rail-button", "data-variant": variant } as object),
        ...(isActive ? ({ "data-active": "", ...(isLink ? { "aria-current": "page" } : {}) } as object) : {}),
        ...(!render ? { type: "button" as const } : {}),
        className: cn(RAIL_BUTTON, RAIL_VARIANT[variant], className),
        children: (
          <>
            {variant === "icon" ? (
              <span
                data-slot="sidebar-rail-icon"
                className={cn(
                  "flex size-10 items-center justify-center rounded-md transition-colors group-hover/rail-button:bg-primary-hover group-data-active/rail-button:bg-primary group-data-active/rail-button:forced-highlight",
                  RAIL_ICON_ACTIVE_SHADOW,
                  "group-focus-visible/rail-button:shadow-focus-ring"
                )}
              >
                {icon}
              </span>
            ) : (
              icon
            )}
            <span className={cn("w-full truncate text-center", hideLabel && "sr-only")}>{children}</span>
          </>
        ),
      },
      props
    ),
  })
}

/** Số đếm cuối mục (Figma showBadge): pill xám 20 px. Ẩn khi thu gọn. */
function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn(
        "ml-auto inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-secondary bg-secondary px-sm text-xs font-medium text-secondary tabular-nums",
        className
      )}
      {...props}
    />
  )
}

/**
 * Nút phụ cuối mục (Figma showAction, slot action): ButtonUtility 3xs (24) tertiary, đặt cạnh nút mục trong
 * SidebarMenuItem (không đè lên mục: vùng bấm 24, không chồng nhau, WCAG 2.5.8). Figma 4xs 20.
 */
function SidebarMenuAction({ className, ...props }: Omit<ButtonUtilityProps, "size" | "hierarchy">) {
  return (
    <ButtonUtility
      data-slot="sidebar-menu-action"
      size="3xs"
      hierarchy="tertiary"
      className={cn("shrink-0 group-data-collapsed/sidebar:hidden", className)}
      {...props}
    />
  )
}

/** Danh sách mục con cấp 2 (Figma Nav sub item), đặt trong CollapsiblePanel dưới mục cha. */
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn("flex list-none flex-col p-0 pt-xxs group-data-collapsed/sidebar:hidden", className)}
      {...props}
    />
  )
}

function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-sub-item" className={cn("relative", className)} {...props} />
}

type SidebarMenuSubButtonProps = useRender.ComponentProps<"a"> & {
  isActive?: boolean
  size?: "sm" | "md"
}

/**
 * Mục con (Figma Nav sub item): chữ thẳng cột với nhãn mục cha, đường dẫn dọc 1 px; mục hiện tại đường brand 2 px,
 * nền bg-secondary, Semibold.
 */
function SidebarMenuSubButton({ className, isActive = false, size = "md", render, children, ...props }: SidebarMenuSubButtonProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...({ "data-slot": "sidebar-menu-sub-button", "data-size": size } as object),
        ...(isActive ? ({ "data-active": "", "aria-current": "page" } as object) : {}),
        className: cn(
          "group/sub relative flex w-full items-center pl-[28px] text-sm font-medium text-secondary outline-none focus-visible:z-10",
          "before:absolute before:inset-y-0 before:left-[18px] before:w-px before:bg-(--color-border-secondary)",
          "data-active:font-semibold data-active:text-primary data-active:before:left-[17px] data-active:before:w-0.5 data-active:before:bg-(--color-fg-brand-primary)",
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          size === "md" ? "h-9" : "h-8",
          className
        ),
        children: (
          <span
            data-slot="sidebar-menu-sub-button-content"
            className={cn(
              "flex size-full min-w-0 items-center gap-xl rounded-md px-md transition-colors",
              "group-hover/sub:bg-primary-hover group-hover/sub:text-secondary-hover group-data-active/sub:bg-secondary group-data-active/sub:text-primary group-data-active/sub:forced-highlight",
              "group-focus-visible/sub:shadow-focus-ring [&>span:first-child]:truncate"
            )}
          >
            {children}
          </span>
        ),
      },
      props
    ),
  })
}

type SidebarTriggerProps = Omit<ButtonUtilityProps, "icon" | "accessibleLabel"> & {
  icon?: React.ReactNode
  /** Tên đọc. Mặc định "Collapse sidebar" hoặc "Expand sidebar" theo trạng thái; mobile "Open menu". */
  accessibleLabel?: string
}

/** Nút thu gọn, mở rộng (Figma Collapse button 28): aria-expanded, aria-controls trỏ tới nav. Mobile: mở ngăn kéo. */
function SidebarTrigger({ icon, accessibleLabel, onClick, ...props }: SidebarTriggerProps) {
  const labels = useLabels("sidebar", LABELS)
  const { toggleSidebar, open, openMobile, isMobile, sidebarId, shortcut } = useSidebar()
  const expanded = isMobile ? openMobile : open
  const label = accessibleLabel ?? (isMobile ? labels.open : open ? labels.collapse : labels.expand)
  return (
    <ButtonUtility
      data-slot="sidebar-trigger"
      hierarchy="tertiary"
      icon={icon ?? <LayoutSidebarIcon />}
      accessibleLabel={label}
      aria-expanded={expanded}
      aria-controls={isMobile && !openMobile ? undefined : sidebarId}
      aria-keyshortcuts={shortcut ? "Control+B Meta+B" : undefined}
      onClick={(e) => {
        onClick?.(e)
        toggleSidebar()
      }}
      {...props}
    />
  )
}

/** Phần nội dung cạnh thanh bên. */
function SidebarInset({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-inset" className={cn("flex min-w-0 flex-1 flex-col", className)} {...props} />
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRailButton,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
export type {
  SidebarCollapsible,
  SidebarGroupLabelProps,
  SidebarMenuButtonProps,
  SidebarMenuSubButtonProps,
  SidebarProps,
  SidebarProviderProps,
  SidebarRailButtonProps,
  SidebarTriggerProps,
  SidebarVariant,
}
