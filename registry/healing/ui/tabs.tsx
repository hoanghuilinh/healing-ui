"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import {
  asWritten,
  InlineText,
  ONE_LINE,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { smoothScroll } from "@/registry/healing/lib/media-query"
import { scrollRow, showInRow, useRowEdges } from "@/registry/healing/lib/scroll-row"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"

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

const ListCtx = React.createContext<{ type: TabsType; size: TabsSize; orientation: TabsOrientation; scrolls: boolean }>({
  type: "pill-brand",
  size: "sm",
  orientation: "horizontal",
  // Hàng tab đang là khung cuộn (dài hơn khung, hoặc chưa đo): vòng focus vẽ phía trong để không bị cắt.
  scrolls: false,
})

const OrientationCtx = React.createContext<TabsOrientation>("horizontal")
// Giá trị tab đang chọn, cho TabsSelect (mobile) đọc và đổi cùng TabsList.
const ValueCtx = React.createContext<{ value: unknown; select: (v: unknown) => void } | null>(null)

type TabsProps = Omit<TabsPrimitive.Root.Props, "className"> & { className?: string }

/** Vùng gồm danh sách tab và các panel. value, defaultValue, onValueChange; orientation vertical cho tab dọc. */
function Tabs({ className, orientation = "horizontal", onValueChange, ref, ...props }: TabsProps) {
  // Ghi lại tab đang chọn (kể cả lựa chọn tự động lúc đầu) cho TabsSelect hiển thị.
  const [inner, setInner] = React.useState<unknown>(props.value ?? props.defaultValue ?? null)
  const value: unknown = props.value !== undefined ? props.value : inner
  const rootRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => rootRef.current!, [])
  // TabsSelect đổi tab bằng cách bấm đúng TabsTrigger: Base UI vẫn giữ trạng thái (có điều khiển hay không).
  const select = React.useCallback((v: unknown) => {
    const tab = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-slot=tabs-trigger]") ?? []).find(
      (el) => el.dataset.value === String(v)
    )
    tab?.click()
  }, [])
  const ctx = React.useMemo(() => ({ value, select }), [value, select])
  return (
    <OrientationCtx.Provider value={orientation}>
      <ValueCtx.Provider value={ctx}>
        <TabsPrimitive.Root
          ref={rootRef}
          data-slot="tabs"
          orientation={orientation}
          onValueChange={(v, details) => {
            setInner(v)
            onValueChange?.(v, details)
          }}
          className={cn(
            "flex max-w-full min-w-0 flex-col gap-2xl data-[orientation=vertical]:flex-row",
            // Có TabsSelect: dưới 768 px ẩn hàng tab, hiện Select (Figma breakpoint mobile).
            "max-tablet:[&:has(>[data-slot=tabs-select])>[data-slot=tabs-list]]:hidden max-tablet:[&:has(>[data-slot=tabs-select])>[data-slot=tabs-scroll]]:hidden",
            className
          )}
          {...props}
        />
      </ValueCtx.Provider>
    </OrientationCtx.Provider>
  )
}

const isLine = (t: TabsType) => t === "line"
const isFilled = (t: TabsType) => t === "line-filled-brand" || t === "line-filled-gray" || t === "line-outline"

// Danh sách ngang rộng hết khung như Figma (đường kẻ, rãnh kéo dài); tab ôm chữ. line và họ line-filled có
// đường kẻ 1 px dưới; dọc thì chỉ tab chọn có gạch trái. track có rãnh (hàm rail).
// Đường kẻ 1 px dưới hàng tab: vẽ bằng bóng trong (không chiếm chỗ) để gạch 2 px của tab chọn phủ lên,
// và không bị cắt khi hàng tab cuộn ngang.
const LINE_RULE = "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
const LIST: Record<TabsType, Record<TabsOrientation, string>> = {
  "pill-brand": { horizontal: "gap-xs", vertical: "gap-xs" },
  "pill-gray": { horizontal: "gap-xs", vertical: "gap-xs" },
  line: { horizontal: cn("gap-xl", LINE_RULE), vertical: "gap-md" },
  "line-filled-brand": { horizontal: cn("gap-xl", LINE_RULE), vertical: "gap-md" },
  "line-filled-gray": { horizontal: cn("gap-xl", LINE_RULE), vertical: "gap-md" },
  "line-outline": { horizontal: cn("gap-xl", LINE_RULE), vertical: "gap-md" },
  track: { horizontal: "gap-xs", vertical: "gap-xs" },
  "track-compact": { horizontal: "gap-xxs", vertical: "gap-xxs" },
}
/**
 * Rãnh của track, track-compact: viền vẽ phía trong như Figma (inset-ring, không cộng thêm chiều cao); track-compact
 * tab chọn đè lên viền. Có nút cuộn thì rãnh vẽ ở khung ngoài để nút nằm trong rãnh.
 */
const rail = (type: TabsType, size: TabsSize) =>
  (type === "track" || type === "track-compact") &&
  cn(
    "bg-secondary-alt inset-ring inset-ring-(--color-border-secondary)",
    // lg: đệm 6, bo 12; sm, md: đệm 4, bo 10.
    type === "track-compact" ? "rounded-md" : size === "lg" ? "rounded-xl p-sm" : "rounded-lg p-xs"
  )

const LABELS = { tabs: "Tabs", scrollLeft: "Scroll left", scrollRight: "Scroll right" }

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
  /**
   * Hàng ngang dài hơn khung luôn cuộn ngang được, tab chọn tự cuộn vào khung; true thêm nút cuộn trái, phải
   * (Figma showScrollButtons) khi tràn. Nút không nhận Tab: bàn phím dùng mũi tên trong hàng tab.
   */
  scrollButtons?: boolean
  /** Tên đọc của nút đầu hàng, nút cuối hàng. Mặc định "Scroll left", "Scroll right"; viết từ phải sang trái thì đổi chỗ. */
  scrollLabels?: [string, string]
}

/** Hàng tab (role tablist). Đặt type, size ở đây; mọi TabsTrigger, TabsBadge, TabsSeparator bên trong theo. */
function TabsList({
  className,
  type = "pill-brand",
  size = "sm",
  fullWidth,
  scrollButtons,
  scrollLabels,
  children,
  ref,
  ...props
}: TabsListProps) {
  const labels = useLabels("tabs", LABELS)
  const orientation = React.useContext(OrientationCtx)
  const selected = React.useContext(ValueCtx)?.value
  const horizontal = orientation === "horizontal"
  const scroll = scrollButtons && horizontal
  const own = React.useRef<HTMLDivElement>(null)
  // Bật, tắt nút cuộn thì hàng tab dựng lại thành phần tử mới: trỏ lại ref của nơi dùng.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useImperativeHandle(ref, () => own.current!, [scroll])
  const edge = useRowEdges(own, horizontal, children, scroll)
  const scrolls = horizontal && edge.overflow !== false
  const value = React.useMemo(() => ({ type, size, orientation, scrolls }), [type, size, orientation, scrolls])
  // Tab đang chọn khuất ngoài khung (mở trang ở tab cuối trên điện thoại, thu hẹp cửa sổ): cuộn hàng tới đó, không cuộn trang.
  // Đo xong thì hai nút cuộn hiện ra và hàng hẹp lại, nên phải cuộn lại lần nữa. Chỉ cuộn êm khi người dùng vừa đổi tab.
  const seen = React.useRef(selected)
  React.useEffect(() => {
    const el = own.current
    const tab = el?.querySelector<HTMLElement>("[data-slot=tabs-trigger][data-active]")
    const behavior = seen.current === selected ? "instant" : smoothScroll()
    seen.current = selected
    if (horizontal && el && tab && el.scrollWidth > el.clientWidth) showInRow(el, tab, behavior)
  }, [horizontal, selected, edge.overflow])
  // Không đặt scroll-behavior: smooth cho cả khung: đi bằng phím mũi tên, Base UI cuộn tab vào khung rồi mới focus, và
  // trình duyệt huỷ chuyển động đang chạy khi tab đã lộ một phần, nên tab đang focus vẫn khuất.
  const lineFamily = isLine(type) || isFilled(type)
  const list = (
    <TabsPrimitive.List
      ref={own}
      data-slot="tabs-list"
      data-type={type}
      data-size={size}
      className={cn(
        "relative flex items-stretch",
        // Dọc: rộng theo tab dài nhất; khung hẹp thì nhường chỗ cho nội dung (TabsContent), chữ tab có dấu ba chấm.
        // Class trần theo hướng, không dùng data-[orientation]: className của nơi dùng ("shrink", "w-60") mới thay được.
        horizontal ? "w-full max-w-full shrink-0" : "w-fit max-w-full min-w-0 flex-col self-start",
        LIST[type][orientation],
        !scroll && rail(type, size),
        fullWidth && "*:data-[slot=tabs-trigger]:flex-1",
        scrolls &&
          "overflow-x-auto overscroll-x-contain scroll-px-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        scroll && "min-w-0 flex-1",
        // Rãnh ở khung ngoài: hàng tab vẫn cần 4 px quanh tab, vì khung cuộn cắt bóng và vòng focus của tab.
        scroll && type === "track" && "-m-xs p-xs",
        // Hàng cuộn: đường kẻ nằm ở khung ngoài để chạy dưới cả nút cuộn như Figma.
        scroll && lineFamily && "shadow-none forced-colors:border-b-0",
        className
      )}
      {...props}
    >
      {children}
    </TabsPrimitive.List>
  )
  if (!scroll) return <ListCtx.Provider value={value}>{list}</ListCtx.Provider>
  // Figma: nút Button utility xs tertiary, cách hàng tab 4; họ line thì canh giữa theo chữ, không theo cả hàng.
  // Lề âm: nút 32 không làm hàng cao thêm, gạch của tab chọn luôn nằm trên đường kẻ và hàng không nhảy khi nút hiện ra.
  const btn = (dir: -1 | 1) =>
    edge.overflow ? (
      <span
        className={cn(
          "flex shrink-0 items-center",
          lineFamily && cn("self-stretch", isLine(type) && size === "sm" ? "pb-xs" : "pb-md")
        )}
      >
        <ButtonUtility
          size="xs"
          hierarchy="tertiary"
          tabIndex={-1}
          className="-my-xs rtl:-scale-x-100"
          icon={dir < 0 ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          accessibleLabel={scrollLabels?.[dir < 0 ? 0 : 1] ?? (dir < 0 !== edge.rtl ? labels.scrollLeft : labels.scrollRight)}
          disabled={dir < 0 ? edge.start : edge.end}
          onClick={() => scrollRow(own.current!, dir)}
        />
      </span>
    ) : null
  return (
    <ListCtx.Provider value={value}>
      <div
        data-slot="tabs-scroll"
        className={cn("flex w-full min-w-0 items-stretch gap-xs", lineFamily && LINE_RULE, rail(type, size))}
      >
        {btn(-1)}
        {list}
        {btn(1)}
      </div>
    </ListCtx.Provider>
  )
}

type TabsSelectProps = {
  /** Các tab, cùng value và chữ với TabsTrigger. */
  items: { value: string; label: React.ReactNode }[]
  /** sm · md · lg như TabsList: ô cao 36, 40, 44. */
  size?: TabsSize
  /** Tên đọc của ô chọn (nên trùng tên vùng tab). */
  "aria-label"?: string
  className?: string
}

/**
 * Figma breakpoint mobile: dưới 768 px hàng tab đổi thành Select. Đặt ngay trong Tabs, cạnh TabsList;
 * từ 768 px ô ẩn, hàng tab hiện. Đổi ô là đổi tab (cùng giá trị với Tabs).
 */
function TabsSelect({ items, size = "md", className, "aria-label": ariaLabel }: TabsSelectProps) {
  const labels = useLabels("tabs", LABELS)
  const ctx = React.useContext(ValueCtx)
  const sel = items.map((i) => ({ value: i.value, label: i.label }))
  return (
    <div data-slot="tabs-select" className={cn("tablet:hidden", className)}>
      <Select
        items={sel}
        size={size}
        value={(ctx?.value as string | undefined) ?? null}
        onValueChange={(v) => ctx?.select(v)}
      >
        <SelectTrigger aria-label={ariaLabel ?? labels.tabs}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((i) => (
            <SelectItem key={String(i.value)} value={i.value}>
              {i.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

// Khung chữ của tab: cao 32, 36, 40; chữ sm (lg: md). --lead: icon đứng đầu tab gần mép hơn chữ 2 px (LEAD).
const BOX: Record<TabsSize, string> = {
  sm: "h-8 ps-[calc(var(--spacing-lg)-var(--lead,0px))] pe-lg text-sm",
  md: "h-9 ps-[calc(var(--spacing-xl)-var(--lead,0px))] pe-xl text-sm",
  lg: "h-10 ps-[calc(var(--spacing-xl)-var(--lead,0px))] pe-xl text-md",
}
// line: gạch dưới 2 px, padding trên 4, dưới 8 (sm) hoặc 12 đã gồm cả gạch.
const LINE_BOX: Record<TabsSize, string> = {
  sm: "h-8 ps-[calc(var(--spacing-sm)-var(--lead,0px))] pe-sm pt-xs pb-sm text-sm",
  md: "h-9 ps-[calc(var(--spacing-xs)-var(--lead,0px))] pe-xs pt-xs pb-lg text-sm",
  lg: "h-10 ps-[calc(var(--spacing-xs)-var(--lead,0px))] pe-xs pt-xs pb-lg text-md",
}
// line dọc: gạch trái 2 px nằm trong đệm (chữ cách mép 10, 12, 12); cao 20, 24, 32.
const LINE_V_BOX: Record<TabsSize, string> = {
  sm: "min-h-5 ps-md pe-lg text-sm",
  md: "min-h-6 ps-lg pe-xl py-xxs text-sm",
  lg: "min-h-8 ps-lg pe-xl py-xs text-md",
}
// Tab ngang mở đầu bằng icon (Figma): đệm đầu bớt 2; ở lg icon cách chữ 8 thay vì 6. Đặt trên phần tử chứa trực tiếp icon và chữ.
const LEAD: Record<TabsSize, string> = {
  sm: "has-[>svg:first-child]:[--lead:var(--spacing-xxs)]",
  md: "has-[>svg:first-child]:[--lead:var(--spacing-xxs)]",
  lg: "has-[>svg:first-child]:[--lead:var(--spacing-xxs)] [&>svg:first-child]:me-xxs",
}

// Icon của tab 16 (lg: 20). Icon của component khác nằm trong tab (Badge, Kbd, Avatar) giữ cỡ, màu của nó; icon có class màu riêng giữ màu đó.
const ICON: Record<TabsSize, string> = {
  sm: "[&_:where(svg:not(&_[data-slot]:not([data-slot=tabs-trigger-content],[data-slot=spinner],&)_svg))]:size-4",
  md: "[&_:where(svg:not(&_[data-slot]:not([data-slot=tabs-trigger-content],[data-slot=spinner],&)_svg))]:size-4",
  lg: "[&_:where(svg:not(&_[data-slot]:not([data-slot=tabs-trigger-content],[data-slot=spinner],&)_svg))]:size-5",
}

const TRIGGER_BASE =
  "group/tab relative inline-flex shrink-0 cursor-pointer items-center gap-sm whitespace-nowrap font-medium text-quaternary outline-none transition-colors select-none " +
  "data-active:font-semibold data-disabled:cursor-not-allowed data-disabled:opacity-50 " +
  "[&_svg]:shrink-0 [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=tabs-trigger-content],[data-slot=spinner],&)_svg))]:text-(--tab-icon) " +
  "[--tab-icon:var(--color-fg-quaternary)] hover:[--tab-icon:var(--color-fg-quaternary-hover)]"

// Chữ, icon (--tab-icon) của tab đang chọn. Biến thể data-active nằm trong :where nên không cộng độ ưu tiên: luật hover luôn thắng,
// vì vậy màu khi trỏ vào tab đang chọn phải ghi riêng, không thì tab mất màu chọn.
const ACTIVE_BRAND =
  "data-active:text-brand-secondary data-active:hover:text-brand-secondary-hover data-active:[--tab-icon:var(--color-fg-brand-secondary-hover)] data-active:hover:[--tab-icon:var(--color-fg-brand-secondary-hover)]"
const ACTIVE_GRAY = "data-active:text-secondary data-active:[--tab-icon:var(--color-fg-quaternary-hover)]"

// Kiểu khung (pill, track): tab là khung bo.
const PILL: Partial<Record<TabsType, string>> = {
  "pill-brand": cn(
    "rounded-sm hover:forced-hover hover:bg-brand-primary-alt hover:text-brand-secondary hover:[--tab-icon:var(--color-fg-brand-secondary-hover)]",
    "data-active:forced-highlight data-active:bg-brand-primary-alt",
    ACTIVE_BRAND
  ),
  "pill-gray": cn(
    "rounded-sm hover:bg-primary-hover hover:text-secondary data-active:forced-highlight data-active:bg-tertiary data-active:hover:bg-tertiary-hover",
    ACTIVE_GRAY
  ),
  track: cn(
    "rounded-sm hover:text-secondary data-active:forced-highlight data-active:bg-primary-alt data-active:hover:bg-primary-hover",
    "data-active:shadow-sm data-active:inset-ring data-active:inset-ring-(--color-border-secondary) focus-visible:shadow-focus-ring data-active:focus-visible:shadow-focus-ring-shadow-sm",
    ACTIVE_GRAY
  ),
  "track-compact": cn(
    "rounded-md hover:text-secondary data-active:forced-highlight data-active:bg-primary-alt data-active:hover:bg-primary-hover",
    "data-active:shadow-xs data-active:inset-ring data-active:inset-ring-(--color-border-primary)",
    ACTIVE_GRAY
  ),
}
// Vòng focus của mọi kiểu trừ track (track có sẵn đệm 4 nên vòng luôn vừa rãnh). Theo Figma vòng nằm ngoài tab;
// khi hàng tab là khung cuộn thì vẽ phía trong, vì khung cuộn cắt phần tràn ra ngoài.
const FOCUS = { out: "focus-visible:shadow-focus-ring", in: "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid" }
const FOCUS_FILLED = {
  out: "focus-visible:*:data-[slot=tabs-trigger-content]:shadow-focus-ring",
  in: "focus-visible:*:data-[slot=tabs-trigger-content]:outline-2 focus-visible:*:data-[slot=tabs-trigger-content]:-outline-offset-2 focus-visible:*:data-[slot=tabs-trigger-content]:outline-(--color-focus-ring) focus-visible:*:data-[slot=tabs-trigger-content]:outline-solid",
}
// Họ line: gạch nằm đè lên đường kẻ của danh sách.
const UNDERLINE: Record<TabsOrientation, string> = {
  horizontal: "border-b-2 border-transparent hover:border-primary",
  vertical: "border-s-2 border-transparent hover:border-primary",
}
// Tương phản cao: trình duyệt vẽ cả viền trong suốt, nên tab thường phải có gạch trùng màu nền.
const NO_LINE = "forced-colors:not-data-active:not-hover:border-[Canvas]"
const NO_LINE_DISABLED = "forced-colors:not-data-active:border-[Canvas]"
const UNDERLINE_ACTIVE: Record<"brand" | "gray", string> = {
  brand: cn("data-active:border-(--color-fg-brand-primary) data-active:hover:border-(--color-fg-brand-primary)", NO_LINE),
  gray: cn("data-active:border-(--color-fg-primary) data-active:hover:border-(--color-fg-primary)", NO_LINE),
}
// line-filled-*, line-outline: khung trong (data-slot=tabs-trigger-content) mang nền, viền.
const FILLED: Partial<Record<TabsType, string>> = {
  "line-filled-brand": cn(
    "hover:text-secondary hover:*:data-[slot=tabs-trigger-content]:bg-primary-hover",
    "data-active:*:data-[slot=tabs-trigger-content]:forced-highlight data-active:*:data-[slot=tabs-trigger-content]:bg-brand-primary-alt data-active:hover:*:data-[slot=tabs-trigger-content]:bg-brand-primary-alt",
    ACTIVE_BRAND,
    UNDERLINE_ACTIVE.brand
  ),
  "line-filled-gray": cn(
    "hover:text-secondary hover:*:data-[slot=tabs-trigger-content]:inset-ring hover:*:data-[slot=tabs-trigger-content]:inset-ring-(--color-border-secondary)",
    "data-active:*:data-[slot=tabs-trigger-content]:forced-highlight data-active:*:data-[slot=tabs-trigger-content]:bg-secondary data-active:hover:*:data-[slot=tabs-trigger-content]:bg-secondary-hover data-active:*:data-[slot=tabs-trigger-content]:inset-ring data-active:*:data-[slot=tabs-trigger-content]:inset-ring-(--color-border-secondary)",
    ACTIVE_GRAY,
    UNDERLINE_ACTIVE.gray
  ),
  "line-outline": cn(
    "hover:text-secondary hover:*:data-[slot=tabs-trigger-content]:bg-primary-hover",
    "data-active:*:data-[slot=tabs-trigger-content]:forced-highlight data-active:*:data-[slot=tabs-trigger-content]:bg-primary data-active:*:data-[slot=tabs-trigger-content]:inset-ring data-active:*:data-[slot=tabs-trigger-content]:inset-ring-(--color-border-secondary)",
    ACTIVE_GRAY,
    UNDERLINE_ACTIVE.gray
  ),
}
// Cao ngoài 40, 44, 48: khung trong 32, 36, 40 + 8 tới mép dưới (gồm gạch 2 px, Figma vẽ viền trong).
// Figma: ngang sm đệm 4 hai bên (md, lg 2); dọc đệm 10 hoặc 12 hai bên (gồm gạch trái 2), trên dưới 0, 2, 4.
const FILLED_OUTER: Record<TabsOrientation, Record<TabsSize, string>> = {
  horizontal: { sm: "px-xs pb-sm", md: "px-xxs pb-sm", lg: "px-xxs pb-sm" },
  vertical: { sm: "ps-md pe-lg", md: "py-xxs ps-lg pe-xl", lg: "py-xs ps-lg pe-xl" },
}
// Khung trong của tab dọc: không có lớp đệm chữ 2 px như tab ngang (sm cao 28, đệm 8; md, lg đệm 10).
const FILLED_V_BOX: Record<TabsSize, string> = {
  sm: "h-7 px-md text-sm",
  md: "h-9 px-lg text-sm",
  lg: "h-10 px-lg text-md",
}

/** Tab bị khoá không đổi gì khi trỏ (Figma không có trạng thái đó): bỏ mọi class hover, đỡ phải viết luật đè lại từng kiểu. */
const withoutHover = (cls: string) =>
  cls
    .split(" ")
    .filter((c) => !c.includes("hover:"))
    .join(" ")

type TabsTriggerProps = Omit<TabsPrimitive.Tab.Props, "className"> & {
  className?: string
  /** Chỉ icon: tab vuông; bắt buộc aria-label (nên kèm Tooltip). */
  iconOnly?: boolean
}

/** Một tab (role tab). Con: icon (trước chữ), chữ, TabsBadge. */
function TabsTrigger({ className, iconOnly, children, ...props }: TabsTriggerProps) {
  const { type, size, orientation, scrolls } = React.useContext(ListCtx)
  const vertical = orientation === "vertical"
  const filled = isFilled(type)
  const line = isLine(type)
  const ring = scrolls ? "in" : "out"
  // :first-child bỏ qua chữ rời, nên tab mở đầu bằng chữ rồi mới tới icon phải loại ở đây.
  const lead = !vertical && !iconOnly && typeof React.Children.toArray(children)[0] === "object" && LEAD[size]

  let cls: string
  if (line) {
    cls = cn(
      UNDERLINE[orientation],
      vertical ? LINE_V_BOX[size] : LINE_BOX[size],
      "hover:text-secondary",
      ACTIVE_BRAND,
      FOCUS[ring],
      UNDERLINE_ACTIVE.brand
    )
  } else if (filled) {
    cls = cn(UNDERLINE[orientation], FILLED_OUTER[orientation][size], FILLED[type], FOCUS_FILLED[ring])
  } else {
    cls = cn(BOX[size], PILL[type], type !== "track" && FOCUS[ring], vertical && "justify-start")
  }
  cls = cn(
    TRIGGER_BASE,
    ICON[size],
    !vertical && !filled && "justify-center",
    cls,
    !filled && lead,
    // Chỉ icon (đặt sau cls để thắng đệm theo cỡ): tab vuông; Figma line chỉ icon rộng 36, đệm 10 hai bên.
    iconOnly && !filled && !line && "aspect-square justify-center px-0",
    iconOnly && line && !vertical && "px-lg"
  )
  if (props.disabled) cls = cn(withoutHover(cls), (line || filled) && NO_LINE_DISABLED)
  // Tab ngang không bao giờ hẹp lại (hàng dài thì cuộn), nên chỉ tab dọc cần dấu ba chấm.
  const content = vertical ? <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText> : asWritten(children)

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-value={props.value === undefined ? undefined : String(props.value)}
      data-icon-only={iconOnly ? "" : undefined}
      className={cn(cls, className)}
      {...props}
    >
      {filled ? (
        <span
          data-slot="tabs-trigger-content"
          className={cn(
            "inline-flex w-full min-w-0 items-center gap-sm rounded-sm transition-colors",
            !vertical && "justify-center",
            vertical ? FILLED_V_BOX[size] : BOX[size],
            lead,
            iconOnly && "aspect-square justify-center px-0"
          )}
        >
          {content}
        </span>
      ) : (
        content
      )}
    </TabsPrimitive.Tab>
  )
}

// Badge số trong tab: kiểu viên tròn utility (đổi sang brand khi chọn) hoặc ô trắng (pill-gray, track).
// Figma: viên tròn đổi brand khi chọn chỉ ở kiểu brand (pill-brand, line, line-filled-brand); line-filled-gray, line-outline giữ xám.
const BADGE_ACTIVE_BRAND =
  "group-data-active/tab:bg-utility-brand-50 group-data-active/tab:text-utility-brand-700 group-data-active/tab:inset-ring-utility-brand-200"
const BADGE: Record<"pill" | "box", string> = {
  pill: "rounded-full px-md text-utility-neutral-700 bg-utility-neutral-50 inset-ring inset-ring-utility-neutral-200",
  box: "rounded-sm px-sm bg-primary text-secondary inset-ring inset-ring-(--color-border-primary)",
}

/** Số đếm sau chữ tab. Đặt số vào tên đọc của tab nếu cần (aria-label="Thư, 3 chưa đọc"). */
function TabsBadge({ className, ...props }: React.ComponentProps<"span">) {
  const { type } = React.useContext(ListCtx)
  const box = type === "pill-gray" || type === "track" || type === "track-compact"
  const gray = type === "line-filled-gray" || type === "line-outline"
  return (
    <span
      data-slot="tabs-badge"
      className={cn(
        "inline-flex h-5 shrink-0 items-center text-xs font-medium tabular-nums [&_svg]:size-3",
        BADGE[box ? "box" : "pill"],
        !box && !gray && BADGE_ACTIVE_BRAND,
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
        // Figma Tab divider: vạch 1 px border-secondary, khung rộng 9 (đệm 4 hai bên).
        "shrink-0 self-center bg-(--color-border-secondary)",
        orientation === "vertical" ? "my-xs h-px w-full" : cn("mx-xs w-px", SEPARATOR[size]),
        className
      )}
      {...props}
    />
  )
}

/** Nội dung của một tab (role tabpanel), value trùng TabsTrigger. */
function TabsContent({ className, ...props }: Omit<TabsPrimitive.Panel.Props, "className"> & { className?: string }) {
  const vertical = React.useContext(OrientationCtx) === "vertical"
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 rounded-md outline-none focus-visible:shadow-focus-ring",
        // Tab dọc có nhãn dài: nội dung vẫn giữ được một phần ba khung.
        // print:basis-auto: phần cao theo phần trăm trong cột thì Chrome không cho khung ngoài cao thêm khi vắt qua hai tờ, đoạn sau đè lên.
        vertical ? "min-w-1/3" : "min-w-0 print:basis-auto",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsSelect, TabsTrigger, TabsBadge, TabsSeparator, TabsContent }
export type { TabsProps, TabsListProps, TabsSelectProps, TabsTriggerProps, TabsType, TabsSize }
