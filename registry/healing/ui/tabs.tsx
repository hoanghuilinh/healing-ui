"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn } from "@/registry/healing/lib/utils"

// Figma: Tabs (1118:69893), Tabs (vertical) (1397:9880), Tab (43:2412), Tab divider (18257:18433).
// Bảng ánh xạ: docs/mapping/tabs.md. Hành vi là Base UI Tabs: tablist, tab aria-selected, aria-controls,
// mũi tên, Home, End, roving tabindex; panel role tabpanel. Kiểu nhìn (type, size) đặt ở TabsList.

type TabsType =
  | "pill-brand"
  | "pill-gray"
  | "line"
  | "line-filled-brand"
  | "line-filled-gray"
  | "line-outline"
  | "track"
  | "track-compact"
type TabsSize = "sm" | "md" | "lg"
type TabsOrientation = "horizontal" | "vertical"

const ListCtx = React.createContext<{ type: TabsType; size: TabsSize; orientation: TabsOrientation }>({
  type: "pill-brand",
  size: "sm",
  orientation: "horizontal",
})

const OrientationCtx = React.createContext<TabsOrientation>("horizontal")

type TabsProps = Omit<TabsPrimitive.Root.Props, "className"> & { className?: string }

/** Vùng gồm danh sách tab và các panel. value, defaultValue, onValueChange; orientation vertical cho tab dọc. */
function Tabs({ className, orientation = "horizontal", ...props }: TabsProps) {
  return (
    <OrientationCtx.Provider value={orientation}>
      <TabsPrimitive.Root
        data-slot="tabs"
        orientation={orientation}
        className={cn("flex flex-col gap-2xl data-[orientation=vertical]:flex-row", className)}
        {...props}
      />
    </OrientationCtx.Provider>
  )
}

const isLine = (t: TabsType) => t === "line"
const isFilled = (t: TabsType) => t === "line-filled-brand" || t === "line-filled-gray" || t === "line-outline"

// Danh sách ngang rộng hết khung như Figma (đường kẻ, rãnh kéo dài); tab ôm chữ. line và họ line-filled có
// đường kẻ 1 px dưới; dọc thì chỉ tab chọn có gạch trái. track có rãnh.
const LIST: Record<TabsType, Record<TabsOrientation, string>> = {
  "pill-brand": { horizontal: "gap-xs", vertical: "gap-xs" },
  "pill-gray": { horizontal: "gap-xs", vertical: "gap-xs" },
  line: { horizontal: "gap-xl border-b border-secondary", vertical: "gap-md" },
  "line-filled-brand": { horizontal: "gap-xl border-b border-secondary", vertical: "gap-md" },
  "line-filled-gray": { horizontal: "gap-xl border-b border-secondary", vertical: "gap-md" },
  "line-outline": { horizontal: "gap-xl border-b border-secondary", vertical: "gap-md" },
  track: {
    horizontal: "gap-xs rounded-lg border border-secondary bg-secondary-alt p-xs",
    vertical: "gap-xs rounded-lg border border-secondary bg-secondary-alt p-xs",
  },
  "track-compact": {
    horizontal: "gap-xxs rounded-md border border-secondary bg-secondary-alt",
    vertical: "gap-xxs rounded-md border border-secondary bg-secondary-alt",
  },
}

type TabsListProps = Omit<TabsPrimitive.List.Props, "className"> & {
  className?: string
  /**
   * pill-brand (mặc định) · pill-gray · line · line-filled-brand · line-filled-gray · line-outline · track · track-compact.
   * Tab dọc (orientation vertical ở Tabs) dùng pill-brand, pill-gray, line, line-filled-brand, track, track-compact.
   */
  type?: TabsType
  /** sm · md · lg (mặc định sm như Figma, thường dùng md). */
  size?: TabsSize
  /** Chia đều bề ngang cho các tab. */
  fullWidth?: boolean
}

/** Hàng tab (role tablist). Đặt type, size ở đây; mọi TabsTrigger, TabsBadge, TabsSeparator bên trong theo. */
function TabsList({ className, type = "pill-brand", size = "sm", fullWidth, children, ...props }: TabsListProps) {
  const orientation = React.useContext(OrientationCtx)
  const value = React.useMemo(() => ({ type, size, orientation }), [type, size, orientation])
  return (
    <ListCtx.Provider value={value}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        data-type={type}
        data-size={size}
        className={cn(
          "relative flex w-full shrink-0 items-stretch data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col data-[orientation=vertical]:self-start",
          LIST[type][orientation],
          fullWidth && "*:data-[slot=tabs-trigger]:flex-1",
          className
        )}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    </ListCtx.Provider>
  )
}

// Khung chữ, icon của tab: cao 32, 36, 40; chữ sm (lg: md); icon 16 (lg: 20).
const BOX: Record<TabsSize, string> = {
  sm: "h-8 px-lg text-sm [&_svg]:size-4",
  md: "h-9 px-xl text-sm [&_svg]:size-4",
  lg: "h-10 px-xl text-md [&_svg]:size-5",
}
// line: gạch dưới 2 px, padding trên 4, dưới 8 (sm) hoặc 12.
const LINE_BOX: Record<TabsSize, string> = {
  sm: "h-8 px-sm pt-xs pb-md text-sm [&_svg]:size-4",
  md: "h-9 px-xs pt-xs pb-xl text-sm [&_svg]:size-4",
  lg: "h-10 px-xs pt-xs pb-xl text-md [&_svg]:size-5",
}
// line dọc: gạch trái 2 px; cao 20, 24, 32.
const LINE_V_BOX: Record<TabsSize, string> = {
  sm: "min-h-5 px-lg text-sm [&_svg]:size-4",
  md: "min-h-6 px-xl py-xxs text-sm [&_svg]:size-4",
  lg: "min-h-8 px-xl py-xs text-md [&_svg]:size-5",
}

const TRIGGER_BASE =
  "group/tab relative inline-flex shrink-0 cursor-pointer items-center gap-sm whitespace-nowrap font-medium text-quaternary outline-none transition-colors select-none " +
  "data-active:font-semibold data-disabled:cursor-not-allowed data-disabled:text-disabled " +
  "[&_svg]:shrink-0 [&_svg]:text-fg-quaternary hover:[&_svg]:text-fg-quaternary-hover data-disabled:[&_svg]:text-fg-disabled"

// Kiểu khung (pill, track): tab là khung bo.
const PILL: Partial<Record<TabsType, string>> = {
  "pill-brand":
    "rounded-sm hover:bg-brand-primary-alt hover:text-brand-secondary data-active:bg-brand-primary-alt data-active:text-brand-secondary data-active:[&_svg]:text-fg-brand-secondary-hover focus-visible:shadow-focus-ring",
  "pill-gray":
    "rounded-sm hover:bg-primary-hover hover:text-secondary data-active:bg-tertiary data-active:text-secondary focus-visible:shadow-focus-ring",
  track:
    "rounded-sm hover:text-secondary data-active:bg-primary-alt data-active:text-secondary data-active:shadow-sm data-active:inset-ring data-active:inset-ring-(--color-border-secondary) focus-visible:shadow-focus-ring data-active:focus-visible:shadow-focus-ring-shadow-sm",
  "track-compact":
    "rounded-md hover:text-secondary data-active:bg-primary-alt data-active:text-secondary data-active:shadow-xs data-active:inset-ring data-active:inset-ring-(--color-border-primary) focus-visible:shadow-focus-ring",
}
const DISABLED_HOVER = "data-disabled:hover:bg-transparent data-disabled:hover:text-disabled"

// Họ line: gạch nằm đè lên đường kẻ của danh sách.
const UNDERLINE: Record<TabsOrientation, string> = {
  horizontal: "-mb-px border-b-2 border-transparent hover:border-primary",
  vertical: "border-l-2 border-transparent hover:border-primary",
}
const UNDERLINE_ACTIVE: Record<"brand" | "gray", string> = {
  brand: "data-active:border-(--color-fg-brand-primary) data-active:hover:border-(--color-fg-brand-primary)",
  gray: "data-active:border-(--color-fg-primary) data-active:hover:border-(--color-fg-primary)",
}
// line-filled-*, line-outline: khung trong (data-slot=tabs-trigger-content) mang nền, viền.
const FILLED: Partial<Record<TabsType, string>> = {
  "line-filled-brand": cn(
    "hover:*:data-[slot=tabs-trigger-content]:bg-primary-hover data-active:*:data-[slot=tabs-trigger-content]:bg-brand-primary-alt",
    "data-active:text-brand-secondary data-active:[&_svg]:text-fg-brand-secondary-hover hover:text-secondary data-active:hover:*:data-[slot=tabs-trigger-content]:bg-brand-primary-alt",
    UNDERLINE_ACTIVE.brand
  ),
  "line-filled-gray": cn(
    "hover:*:data-[slot=tabs-trigger-content]:inset-ring hover:*:data-[slot=tabs-trigger-content]:inset-ring-(--color-border-secondary)",
    "data-active:*:data-[slot=tabs-trigger-content]:bg-secondary data-active:*:data-[slot=tabs-trigger-content]:inset-ring data-active:*:data-[slot=tabs-trigger-content]:inset-ring-(--color-border-secondary)",
    "data-active:text-secondary hover:text-secondary data-active:[&_svg]:text-fg-quaternary-hover",
    UNDERLINE_ACTIVE.gray
  ),
  "line-outline": cn(
    "hover:*:data-[slot=tabs-trigger-content]:bg-primary-hover",
    "data-active:*:data-[slot=tabs-trigger-content]:bg-primary data-active:*:data-[slot=tabs-trigger-content]:inset-ring data-active:*:data-[slot=tabs-trigger-content]:inset-ring-(--color-border-secondary)",
    "data-active:text-secondary hover:text-secondary data-active:[&_svg]:text-fg-quaternary-hover",
    UNDERLINE_ACTIVE.gray
  ),
}
// Cao ngoài 40, 44, 48: khung trong 32, 36, 40 + 8 tới mép dưới (gồm gạch 2 px, Figma vẽ viền trong).
const FILLED_OUTER: Record<TabsOrientation, string> = {
  horizontal: "px-xxs pb-sm",
  vertical: "py-xxs pl-lg",
}

type TabsTriggerProps = Omit<TabsPrimitive.Tab.Props, "className"> & {
  className?: string
  /** Chỉ icon: tab vuông; bắt buộc aria-label (nên kèm Tooltip). */
  iconOnly?: boolean
}

/** Một tab (role tab). Con: icon (trước chữ), chữ, TabsBadge. */
function TabsTrigger({ className, iconOnly, children, ...props }: TabsTriggerProps) {
  const { type, size, orientation } = React.useContext(ListCtx)
  const vertical = orientation === "vertical"
  const filled = isFilled(type)
  const line = isLine(type)

  let cls: string
  if (line) {
    cls = cn(
      UNDERLINE[orientation],
      vertical ? LINE_V_BOX[size] : LINE_BOX[size],
      "hover:text-secondary data-active:text-brand-secondary data-active:[&_svg]:text-fg-brand-secondary-hover focus-visible:shadow-focus-ring",
      UNDERLINE_ACTIVE.brand
    )
  } else if (filled) {
    cls = cn(UNDERLINE[orientation], FILLED_OUTER[orientation], FILLED[type], "focus-visible:*:data-[slot=tabs-trigger-content]:shadow-focus-ring")
  } else {
    cls = cn(BOX[size], PILL[type], DISABLED_HOVER, vertical && "justify-start")
  }

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-icon-only={iconOnly ? "" : undefined}
      className={cn(
        TRIGGER_BASE,
        !vertical && !filled && "justify-center",
        iconOnly && !filled && !line && "aspect-square justify-center px-0",
        cls,
        className
      )}
      {...props}
    >
      {filled ? (
        <span
          data-slot="tabs-trigger-content"
          className={cn(
            "inline-flex w-full items-center gap-sm rounded-sm transition-colors",
            !vertical && "justify-center",
            BOX[size],
            iconOnly && "aspect-square justify-center px-0"
          )}
        >
          {children}
        </span>
      ) : (
        children
      )}
    </TabsPrimitive.Tab>
  )
}

// Badge số trong tab: kiểu viên tròn utility (đổi sang brand khi chọn) hoặc ô trắng (pill-gray, track).
const BADGE: Record<"pill" | "box", string> = {
  pill: "rounded-full px-md text-utility-neutral-700 bg-utility-neutral-50 inset-ring inset-ring-utility-neutral-200 group-data-active/tab:bg-utility-brand-50 group-data-active/tab:text-utility-brand-700 group-data-active/tab:inset-ring-utility-brand-200",
  box: "rounded-sm px-sm bg-primary text-secondary inset-ring inset-ring-(--color-border-primary)",
}

/** Số đếm sau chữ tab. Đặt số vào tên đọc của tab nếu cần (aria-label="Thư, 3 chưa đọc"). */
function TabsBadge({ className, ...props }: React.ComponentProps<"span">) {
  const { type } = React.useContext(ListCtx)
  const box = type === "pill-gray" || type === "track" || type === "track-compact"
  return (
    <span
      data-slot="tabs-badge"
      className={cn(
        "inline-flex h-5 items-center text-xs font-medium tabular-nums",
        BADGE[box ? "box" : "pill"],
        className
      )}
      {...props}
    />
  )
}

const SEPARATOR: Record<TabsSize, string> = { sm: "h-4", md: "h-5", lg: "h-6" }

/** Vạch ngăn nhóm tab (Figma Tab divider): trang trí, aria-hidden, không nhận focus. */
function TabsSeparator({ className, ...props }: React.ComponentProps<"span">) {
  const { size, orientation } = React.useContext(ListCtx)
  return (
    <span
      aria-hidden
      data-slot="tabs-separator"
      className={cn(
        "shrink-0 self-center bg-(--color-border-primary)",
        orientation === "vertical" ? "my-xs h-px w-full" : cn("w-px", SEPARATOR[size]),
        className
      )}
      {...props}
    />
  )
}

/** Nội dung của một tab (role tabpanel), value trùng TabsTrigger. */
function TabsContent({ className, ...props }: Omit<TabsPrimitive.Panel.Props, "className"> & { className?: string }) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("min-w-0 flex-1 rounded-md outline-none focus-visible:shadow-focus-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsBadge, TabsSeparator, TabsContent }
export type { TabsProps, TabsListProps, TabsTriggerProps, TabsType, TabsSize }
