"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import LayoutSidebarIcon from "@healing-icons/react/outline/layout-sidebar"

import { isLinkElement, toElement } from "@/registry/healing/lib/element"
import {
  asWritten,
  InlineText,
  ONE_LINE,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { useMediaQuery } from "@/registry/healing/lib/media-query"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility, type ButtonUtilityProps } from "@/registry/healing/ui/button-utility"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { countBadgeVariants } from "@/registry/healing/ui/count-badge"
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from "@/registry/healing/ui/drawer"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Sidebar (18273:24635, type simple · sections-dividers · sections-subheadings · slim; style flush · floating;
// breakpoint mobile là ngăn kéo), Nav item (1152:89220), Nav sub item (18951:4074), Nav section header (18951:4054).
// Khung shadcn Sidebar (bản Base UI), rút gọn. Bảng ánh xạ: docs/mapping/sidebar.md.

const DRAWER_QUERY = { tablet: "(max-width: 767px)", desktop: "(max-width: 1023px)" }
const WIDTH = { "--sidebar-width": "280px", "--sidebar-width-icon": "68px", "--sidebar-width-mobile": "296px" }
const SHORTCUT = "b"

const LABELS = {
  nav: "Main",
  open: "Open menu",
  close: "Close menu",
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
  /** Bề rộng ngăn kéo. Đi qua context vì ngăn kéo nằm ở cuối body, không thừa hưởng biến CSS của SidebarProvider. */
  mobileWidth: string
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

/** Trạng thái thanh bên: mở rộng hay thu gọn (desktop), ngăn kéo mở hay đóng (mobile). Dùng trong SidebarProvider. */
function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>.")
  return ctx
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
 * Rộng theo Figma, đổi được bằng style: --sidebar-width 280, --sidebar-width-icon 68 (slim), --sidebar-width-mobile 296
 * (ngăn kéo, không quá 85% màn hình).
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
  const isMobile = useMediaQuery(DRAWER_QUERY[drawerBelow])
  const [openMobile, setOpenMobile] = React.useState(false)
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const sidebarId = React.useId()
  const vars = { ...WIDTH, ...style }
  const mobileWidth = vars["--sidebar-width-mobile"]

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
      // Phím đã có nơi khác dùng, ví dụ Ctrl+B in đậm trong ô soạn thảo.
      if (e.defaultPrevented) return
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
      mobileWidth,
    }),
    [open, setOpen, openMobile, isMobile, drawerBelow, toggleSidebar, sidebarId, keyboardShortcut, mobileWidth]
  )

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        style={vars}
        className={cn("group/sidebar-wrapper flex min-h-svh w-full print:min-h-0", className)}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

type SidebarVariant = "flush" | "floating"
type SidebarCollapsible = "icon" | "none" | "rail"
type SidebarSurface = "white" | "gray" | "gray-lighter"

const SURFACE_BG: Record<SidebarSurface, string> = {
  white: "bg-primary [--sidebar-bg:var(--color-bg-primary)]",
  gray: "bg-secondary [--sidebar-bg:var(--color-bg-secondary)]",
  "gray-lighter": "bg-secondary-alt [--sidebar-bg:var(--color-bg-secondary-alt)]",
}

// Danh sách dài hơn khung: mép còn phần khuất có một vạch 1 px. Hai vạch đứng yên theo khung (attachment scroll), hai miếng che cùng màu nền
// thanh đi theo nội dung (local), nên cuộn tới đầu, tới cuối thì vạch bị che.
const SCROLL_EDGES =
  "bg-[linear-gradient(var(--sidebar-bg)_0_0),linear-gradient(var(--sidebar-bg)_0_0),linear-gradient(var(--color-border-secondary)_0_0),linear-gradient(var(--color-border-secondary)_0_0)] [background-attachment:local,local,scroll,scroll] [background-position:top,bottom,top,bottom] bg-no-repeat [background-size:100%_1px]"

/** Nền của thanh đang chứa mục, để mục đổi màu trỏ, màu trang hiện tại cho hợp. Mục đứng ngoài Sidebar là white, trừ khi SidebarMenu có surface. */
const SurfaceContext = React.createContext<SidebarSurface>("white")

/** Thanh chứa mục đang chỉ còn icon: khi đó tên mục nằm ở tooltip. */
const CollapsedContext = React.createContext(false)

/** Nút phẳng trong thanh nền xám: màu trỏ có sẵn (bg-primary-hover) trùng đúng màu thanh nên lấy bậc kế. */
const FLAT_BUTTON: Record<SidebarSurface, string> = {
  white: "",
  gray: "hover:bg-secondary-hover active:bg-tertiary-hover",
  "gray-lighter": "hover:bg-secondary-hover active:bg-tertiary-hover",
}

// Thẻ nổi của trang hiện tại trên nền xám nhạt (Figma surface gray-lighter): gờ tối dưới, bốn lớp bóng mờ 1 đến 3%, viền 1 px
// border-secondary để thấy được ở cả hai giao diện.
const RAISED =
  "[--sidebar-raised:inset_0_-1px_0_color-mix(in_srgb,var(--color-black)_3%,transparent),0_1px_2px_-0.5px_color-mix(in_srgb,var(--color-black)_3%,transparent),0_3px_3px_-1px_color-mix(in_srgb,var(--color-black)_3%,transparent),0_8px_5px_-2px_color-mix(in_srgb,var(--color-black)_2%,transparent),0_14px_5px_-3px_color-mix(in_srgb,var(--color-black)_1%,transparent),0_0_0_1px_var(--color-border-secondary)]"

type SidebarProps = React.ComponentProps<"div"> & {
  /** flush: dính cạnh, viền phải (mặc định) · floating: thẻ lùi 4 ở trái, trên, dưới, bo 12, viền, bóng xs (nền trang bg-secondary). */
  variant?: SidebarVariant
  /**
   * icon: thu gọn còn rail 68 chỉ có icon (mặc định) · none: luôn mở rộng · rail: trên máy tính luôn là rail 68 (Figma slim), việc mở rộng,
   * thu gọn của SidebarProvider dành cho cột thứ hai đặt cạnh nó.
   */
  collapsible?: SidebarCollapsible
  /**
   * Nền của thanh (Figma Nav item surface); mục bên trong tự đổi màu theo. white: bg-primary (mặc định) · gray: bg-secondary,
   * trang hiện tại sẫm hơn nền · gray-lighter: bg-secondary-alt, trang hiện tại là thẻ nổi.
   */
  surface?: SidebarSurface
  /** Tên vùng điều hướng (thẻ nav). Mặc định "Main". */
  "aria-label"?: string
}

/**
 * Thanh điều hướng dọc. Desktop: cột rộng 280, thu gọn 68. Dưới 768 px (hoặc 1024, xem drawerBelow): ngăn kéo trái mở bằng SidebarTrigger.
 */
function Sidebar({
  variant = "flush",
  collapsible = "icon",
  surface = "white",
  className,
  children,
  "aria-label": ariaLabelProp,
  ...props
}: SidebarProps) {
  const labels = useLabels("sidebar", LABELS)
  const ariaLabel = ariaLabelProp ?? labels.nav
  const { state, isMobile, drawerBelow, openMobile, setOpenMobile, sidebarId, mobileWidth } = useSidebar()
  const collapsed = collapsible === "rail" || (collapsible === "icon" && state === "collapsed")
  // Bấm một liên kết thì ngăn kéo đóng, kể cả liên kết trong menu mở từ ngăn kéo: để mở là che mất trang vừa tới.
  // Mở ở tab khác thì trang này vẫn nguyên nên ngăn kéo cũng nguyên.
  const closeOnFollow = (event: React.MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]")
    if (link && link.target !== "_blank") setOpenMobile(false)
  }

  if (isMobile) {
    return (
      <Drawer side="inline-start" open={openMobile} onOpenChange={setOpenMobile}>
        <DrawerContent
          size="sm"
          showCloseButton={false}
          style={{ "--sidebar-width": mobileWidth } as React.CSSProperties}
          // Nút X nằm ngoài khung, trên lớp phủ (Figma breakpoint mobile, open): khung không cắt, phần cuộn ở thẻ nav.
          className={cn("w-(--sidebar-width) max-w-[85vw] overflow-visible print:hidden", SURFACE_BG[surface])}
        >
          <DrawerTitle className="sr-only">{ariaLabel}</DrawerTitle>
          <nav
            id={sidebarId}
            aria-label={ariaLabel}
            data-slot="sidebar"
            data-surface={surface}
            data-mobile=""
            onClick={closeOnFollow}
            className="group/sidebar flex h-full min-h-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:thin]"
          >
            <SurfaceContext.Provider value={surface}>{children}</SurfaceContext.Provider>
          </nav>
          {/* Đúng chỗ nút mở ở đầu trang điện thoại: cách mép trên 10, mép phải màn hình 12. */}
          <div className="absolute top-2.5 start-[max(100%,calc(100vw-3rem))] transition-opacity duration-300 ease-out in-data-ending-style:opacity-0 in-data-starting-style:opacity-0 motion-reduce:transition-none">
            <DrawerClose
              render={
                <CloseButton
                  size="sm"
                  variant="dark-background"
                  accessibleLabel={labels.close}
                  // Vùng chạm 44 quanh nút 36, như nút mở.
                  className="pointer-coarse:after:absolute pointer-coarse:after:-inset-xs"
                />
              }
            />
          </div>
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
        // Viền là lớp phủ của khung ngoài: đệm bên trong tính từ mép thanh như Figma, thanh cuộn không che mất viền.
        "after:pointer-events-none after:absolute after:border-secondary",
        variant === "floating"
          ? "py-xs ps-xs after:inset-y-xs after:start-xs after:end-0 after:rounded-xl after:border"
          : "after:inset-y-0 after:end-0 after:border-e",
        className
      )}
      {...props}
    >
      <nav
        id={sidebarId}
        aria-label={ariaLabel}
        data-slot="sidebar"
        data-surface={surface}
        data-collapsed={collapsed ? "" : undefined}
        className={cn(
          "group/sidebar flex min-h-0 w-full flex-col overflow-x-hidden overflow-y-auto [scrollbar-width:thin]",
          SURFACE_BG[surface],
          variant === "floating" && "rounded-xl shadow-xs",
          // Bề ngang bên trong khi đã thu gọn. Các phần đặt đúng cỡ này ngay từ đầu, nên lúc thanh trượt hẹp lại logo, icon
          // đứng yên ở chỗ của chúng thay vì nhảy ra giữa thanh rồi trượt về.
          variant === "flush"
            ? "[--sidebar-collapsed:var(--sidebar-width-icon)]"
            : "[--sidebar-collapsed:calc(var(--sidebar-width-icon)-var(--spacing-xs))]"
        )}
      >
        <SurfaceContext.Provider value={surface}>
          <CollapsedContext.Provider value={collapsed}>{children}</CollapsedContext.Provider>
        </SurfaceContext.Provider>
      </nav>
    </div>
  )
}

/** Đầu thanh: logo, ô tìm, nút thu gọn (Figma Header: đệm 20, khe 20; thu gọn đệm ngang 12, khe 12; ngăn kéo đệm 16, logo nằm đúng chỗ logo ở đầu trang). */
function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn(
        "flex flex-col gap-3xl p-3xl group-data-mobile/sidebar:px-2xl group-data-mobile/sidebar:pt-2xl group-data-collapsed/sidebar:w-(--sidebar-collapsed) group-data-collapsed/sidebar:items-center group-data-collapsed/sidebar:gap-xl group-data-collapsed/sidebar:px-xl",
        className
      )}
      {...props}
    />
  )
}

/**
 * Phần cuộn chứa các nhóm mục (Figma Navigation: đệm ngang 16; thu gọn 12). Vùng cuộn nới thêm 4 px trên, dưới để viền
 * focus của mục đầu, mục cuối không bị cắt; vị trí các mục không đổi.
 * Danh sách dài thì mép trên, mép dưới có vạch khi phía đó còn mục khuất. Chân thanh cao tới đâu danh sách vẫn giữ ít nhất
 * 160. Màn thấp (điện thoại xoay ngang, phóng to 400%) thì đầu, danh sách và chân cùng cuộn trong thanh, không phần nào bị cắt mất.
 */
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn(
        "-mt-xs flex min-h-40 flex-1 flex-col gap-xl overflow-x-hidden overflow-y-auto px-2xl py-xs [scrollbar-width:thin] group-data-collapsed/sidebar:w-(--sidebar-collapsed) group-data-collapsed/sidebar:items-center group-data-collapsed/sidebar:px-xl",
        "[@media(max-height:40rem)]:flex-[1_0_auto]",
        SCROLL_EDGES,
        className
      )}
      {...props}
    />
  )
}

/**
 * Chân thanh: liên kết phụ, thẻ tài khoản (Figma Footer: đệm ngang 16, dưới 20, khe 12; thu gọn đệm 12, dưới 16; ngăn kéo dưới 16).
 * Đệm trên 12 để danh sách dài đang cuộn không dính vào chân thanh.
 */
function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "flex flex-col gap-xl px-2xl pt-xl pb-3xl group-data-mobile/sidebar:pb-2xl group-data-collapsed/sidebar:w-(--sidebar-collapsed) group-data-collapsed/sidebar:items-center group-data-collapsed/sidebar:px-xl group-data-collapsed/sidebar:pb-2xl",
        className
      )}
      {...props}
    />
  )
}

/** Đường kẻ giữa các nhóm (Figma type sections-dividers): cách nhóm trên, dưới 8, lùi vào mỗi bên 4. */
function SidebarSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return (
    <hr
      data-slot="sidebar-separator"
      className={cn("mx-xs -mt-xs -mb-[5px] shrink-0 self-stretch border-0 border-t border-secondary", className)}
      {...props}
    />
  )
}

/** Một nhóm mục; có SidebarGroupLabel thì là nhóm có tên (Figma type sections-subheadings): nhóm sau cách nhóm trước 20, trong ngăn kéo 12. */
function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      className={cn(
        "flex w-full flex-col [[data-slot=sidebar-group]+&]:mt-md group-data-mobile/sidebar:[[data-slot=sidebar-group]+&]:mt-0",
        className
      )}
      {...props}
    />
  )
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
      <span className="min-w-0 flex-1 truncate" onPointerEnter={titleWhenCut}>{asWritten(children)}</span>
      {action}
    </div>
  )
}

type SidebarMenuProps = React.ComponentProps<"ul"> & {
  /** Nền dưới danh sách khi danh sách đứng ngoài Sidebar (menu điện thoại, cột thứ hai trên nền xám). Mặc định theo Sidebar chứa nó. */
  surface?: SidebarSurface
}

/** Danh sách mục (ul): các mục liền nhau, lúc thanh chỉ còn icon thì cách 2. */
function SidebarMenu({ surface, className, ...props }: SidebarMenuProps) {
  const inherited = React.useContext(SurfaceContext)
  return (
    <SurfaceContext.Provider value={surface ?? inherited}>
      <ul data-slot="sidebar-menu" className={cn("flex w-full list-none flex-col p-0 group-data-collapsed/sidebar:gap-xxs", className)} {...props} />
    </SurfaceContext.Provider>
  )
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
  /** Trang hiện tại (Figma current): nền đậm hơn hoặc nổi lên theo surface của thanh, chữ Semibold. Liên kết thì ra aria-current="page". */
  isActive?: boolean
  /** sm 32 · md 36 (mặc định, Figma thường dùng md). */
  size?: "sm" | "md"
  /** Chữ tooltip khi thanh thu gọn (Figma iconOnly). Mặc định lấy từ chữ của mục nếu là chuỗi. */
  tooltip?: string
}

const MENU_BUTTON = cn(
  "group/menu-button flex w-full min-w-0 items-center gap-md overflow-hidden rounded-md px-md text-start text-sm font-medium text-secondary outline-none transition-colors",
  // Nổi lên khi focus: nền của mục kế dưới (trang hiện tại, hover) không che cạnh dưới của viền.
  "hover:text-secondary-hover focus-visible:relative focus-visible:z-10 focus-visible:shadow-focus-ring",
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  "data-active:font-semibold data-active:text-primary data-active:hover:text-primary data-active:forced-highlight",
  "[&>svg]:size-5 [&>svg]:shrink-0 [&>:where(svg:not([class*='text-']))]:text-fg-quaternary",
  // Chỉ icon đầu dòng đổi màu khi trỏ vào, khi là trang đang xem; mũi tên cuối dòng giữ nguyên (Figma). Icon có class màu riêng giữ màu đó.
  "hover:[&>svg:first-child:not([class*='text-'])]:text-fg-quaternary-hover data-active:[&>svg:first-child:not([class*='text-'])]:text-fg-secondary data-active:hover:[&>svg:first-child:not([class*='text-'])]:text-fg-secondary",
  // Nhãn (span của người dùng hoặc chữ trần) co lại có dấu ba chấm, kể cả khi còn huy hiệu, mũi tên đứng sau.
  "[&>span:not([data-slot])]:truncate",
  // Mũi tên cách huy hiệu 12 (Figma Content gap).
  "[&>[data-slot=sidebar-menu-badge]+svg]:ms-xs",
  // Huy hiệu đặt cạnh nút như shadcn (thay vì trong nút): chừa chỗ bên phải.
  "group-has-[>[data-slot=sidebar-menu-badge]]/menu-item:pe-12",
  "group-data-collapsed/sidebar:mx-auto group-data-collapsed/sidebar:size-9 group-data-collapsed/sidebar:justify-center group-data-collapsed/sidebar:p-0",
  // Thu gọn: còn icon, hoặc ảnh đại diện khi mục là một người.
  "group-data-collapsed/sidebar:[&>:not(svg,[data-slot=avatar])]:sr-only group-data-collapsed/sidebar:[&>svg:not(:first-child)]:hidden"
)

/** Nhãn viết trong <span> như ở shadcn là phần tử của nơi dùng: chữ bị cắt thì đọc đủ nhờ sự kiện ở nút. */
function spanTitle({ target }: React.PointerEvent) {
  const label = (target as Element).closest<HTMLElement>("[data-slot^=sidebar-menu] > span:not([data-slot])")
  if (label) titleWhenCut({ currentTarget: label })
}

// Nền của mục theo nền thanh (Figma Nav item surface). gray: trỏ và trang hiện tại cùng một màu như Figma, phân biệt bằng
// chữ Semibold. gray-lighter: trang hiện tại nổi lên như thẻ, trỏ vào không đổi.
const MENU_SURFACE: Record<SidebarSurface, string> = {
  white: "hover:bg-primary-hover data-active:bg-secondary data-active:hover:bg-secondary-hover",
  gray: "hover:bg-secondary-hover data-active:bg-tertiary",
  "gray-lighter": cn(
    RAISED,
    "hover:bg-secondary-hover data-active:bg-primary-alt data-active:hover:bg-primary-alt data-active:shadow-(--sidebar-raised)"
  ),
}

/**
 * Mục điều hướng (Figma Nav item): icon 20, nhãn, badge, mũi tên nhóm con. Liên kết: render={<a href="…" />}.
 * Thu gọn: chỉ còn icon 36 × 36, nhãn chuyển thành tooltip bên phải.
 */
function SidebarMenuButton({ className, isActive = false, size = "md", tooltip, render, children, ref, ...props }: SidebarMenuButtonProps) {
  const collapsed = React.useContext(CollapsedContext)
  const surface = React.useContext(SurfaceContext)
  // Mục "Xem thêm" bấm xong thì biến mất: focus sang mục vừa hiện ra.
  const [own] = useKeepFocus(ref)
  const isLink = isLinkElement(render)
  const element = useRender({
    defaultTagName: "button",
    render,
    ref: own,
    props: mergeProps<"button">(
      {
        ...({ "data-slot": "sidebar-menu-button", "data-size": size } as object),
        ...(isActive ? ({ "data-active": "", ...(isLink ? { "aria-current": "page" } : {}) } as object) : {}),
        ...(!render ? { type: "button" as const } : {}),
        className: cn(MENU_BUTTON, MENU_SURFACE[surface], size === "md" ? "h-9" : "h-8", className),
        onPointerOver: spanTitle,
        children: <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>,
      },
      props
    ),
  })
  const label = tooltip ?? collectText(children)
  return (
    // Luôn bọc Tooltip, chỉ tắt khi không cần: bớt lớp bọc thì nút bị dựng lại, đang đứng ở mục mà bấm Ctrl+B là mất focus.
    <Tooltip disabled={!collapsed || !label}>
      <TooltipTrigger render={element as React.ReactElement<Record<string, unknown>>} />
      <TooltipContent side="inline-end" arrow>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function collectText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(collectText).join("").trim()
  const element = toElement<{ children?: React.ReactNode }>(node)
  return element ? collectText(element.props.children) : ""
}

const RAIL_BUTTON = cn(
  "group/rail-button flex min-w-0 flex-col items-center gap-xs text-xs font-medium text-secondary outline-none transition-colors",
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  "data-active:font-semibold data-active:text-primary",
  "[&_svg]:shrink-0 [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=sidebar-rail-icon],[data-slot=spinner],&)_svg))]:text-fg-quaternary"
)
const RAIL_VARIANT = {
  /** Figma style full-active: cả ô đổi nền, icon 20. */
  full: "w-full rounded-md p-md hover:bg-primary-hover focus-visible:shadow-focus-ring data-active:bg-tertiary data-active:hover:bg-tertiary data-active:forced-highlight [&_:where(svg:not(&_[data-slot]:not([data-slot=sidebar-rail-icon],[data-slot=spinner],&)_svg))]:size-5",
  /** Figma style icon-active: chỉ khung icon 40 nổi lên (RAISED), icon 24; hợp thanh nền xám. */
  icon: "w-full [&_:where(svg:not(&_[data-slot]:not([data-slot=sidebar-rail-icon],[data-slot=spinner],&)_svg))]:size-6",
} as const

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
  ref,
  ...props
}: SidebarRailButtonProps) {
  const [own] = useKeepFocus(ref)
  const isLink = isLinkElement(render)
  return useRender({
    defaultTagName: "button",
    render,
    ref: own,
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
                  RAISED,
                  "flex size-10 items-center justify-center rounded-md transition-colors group-hover/rail-button:bg-secondary-hover group-data-active/rail-button:bg-primary-alt group-data-active/rail-button:group-hover/rail-button:bg-primary-alt group-data-active/rail-button:forced-highlight",
                  "group-data-active/rail-button:shadow-(--sidebar-raised) group-focus-visible/rail-button:shadow-focus-ring"
                )}
              >
                {icon}
              </span>
            ) : (
              icon
            )}
            <span className={cn("w-full truncate text-center", hideLabel && "sr-only")} onPointerEnter={titleWhenCut}>{asWritten(children)}</span>
          </>
        ),
      },
      props
    ),
  })
}

/** Số đếm cuối mục (Figma showBadge: Count badge md, gray, soft). Ẩn khi thu gọn. */
function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn(
        countBadgeVariants({ size: "md", color: "gray", type: "soft" }),
        "ms-auto tabular-nums",
        // Đặt cạnh nút như shadcn: nổi ở cuối hàng.
        "[li>&]:pointer-events-none [li>&]:absolute [li>&]:top-md [li>&]:end-md [[data-size=sm]~&]:top-sm group-data-collapsed/sidebar:[li>&]:hidden",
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
  const surface = React.useContext(SurfaceContext)
  return (
    <ButtonUtility
      data-slot="sidebar-menu-action"
      size="3xs"
      hierarchy="tertiary"
      className={cn("shrink-0 group-data-collapsed/sidebar:hidden", FLAT_BUTTON[surface], className)}
      {...props}
    />
  )
}

/** Danh sách mục con cấp 2 (Figma Nav sub item), đặt trong CollapsiblePanel dưới mục cha. */
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn("flex list-none flex-col p-0 pb-xs group-data-collapsed/sidebar:hidden", className)}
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

const SUB_SURFACE: Record<SidebarSurface, string> = {
  white: "group-hover/sub:bg-primary-hover group-data-active/sub:bg-secondary group-data-active/sub:group-hover/sub:bg-secondary-hover",
  gray: "group-hover/sub:bg-secondary-hover group-data-active/sub:bg-tertiary",
  "gray-lighter": cn(
    RAISED,
    "group-hover/sub:bg-secondary-hover group-data-active/sub:bg-primary-alt group-data-active/sub:group-hover/sub:bg-primary-alt group-data-active/sub:shadow-(--sidebar-raised)"
  ),
}

/**
 * Mục con (Figma Nav sub item): chữ thẳng cột với nhãn mục cha, đường dẫn dọc 1 px; mục hiện tại đường brand 2 px,
 * Semibold, nền như mục cha đang chọn.
 */
function SidebarMenuSubButton({ className, isActive = false, size = "md", render, children, ...props }: SidebarMenuSubButtonProps) {
  const surface = React.useContext(SurfaceContext)
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...({ "data-slot": "sidebar-menu-sub-button", "data-size": size } as object),
        ...(isActive ? ({ "data-active": "", "aria-current": "page" } as object) : {}),
        className: cn(
          "group/sub relative flex w-full items-center ps-[28px] text-sm font-medium text-secondary outline-none focus-visible:z-10",
          "before:absolute before:inset-y-0 before:start-[18px] before:w-px before:bg-(--color-border-secondary)",
          "data-active:font-semibold data-active:text-primary data-active:before:start-[17px] data-active:before:w-0.5 data-active:before:bg-(--color-fg-brand-primary)",
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          size === "md" ? "h-9" : "h-8",
          className
        ),
        onPointerOver: spanTitle,
        children: (
          <span
            data-slot="sidebar-menu-sub-button-content"
            className={cn(
              "flex size-full min-w-0 items-center gap-xl rounded-md px-md transition-colors",
              SUB_SURFACE[surface],
              "group-hover/sub:text-secondary-hover group-data-active/sub:text-primary group-data-active/sub:forced-highlight",
              "group-focus-visible/sub:shadow-focus-ring [&>span:not([data-slot])]:truncate"
            )}
          >
            <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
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
function SidebarTrigger({ className, icon, accessibleLabel, onClick, ...props }: SidebarTriggerProps) {
  const labels = useLabels("sidebar", LABELS)
  const surface = React.useContext(SurfaceContext)
  const { toggleSidebar, open, openMobile, isMobile, sidebarId, shortcut } = useSidebar()
  const expanded = isMobile ? openMobile : open
  const label = accessibleLabel ?? (isMobile ? labels.open : open ? labels.collapse : labels.expand)
  return (
    <ButtonUtility
      data-slot="sidebar-trigger"
      hierarchy="tertiary"
      className={cn(FLAT_BUTTON[surface], className)}
      icon={icon ?? <LayoutSidebarIcon className="rtl:-scale-x-100" />}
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
  // print:block: khung cột nằm trong khung cột thì Chrome tính thiếu đầu bảng lặp lại ở mỗi tờ giấy, chân thẻ cuối trang bị cắt.
  return <div data-slot="sidebar-inset" className={cn("flex min-w-0 flex-1 flex-col print:block", className)} {...props} />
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
  SidebarMenuProps,
  SidebarMenuSubButtonProps,
  SidebarProps,
  SidebarProviderProps,
  SidebarRailButtonProps,
  SidebarSurface,
  SidebarTriggerProps,
  SidebarVariant,
}
