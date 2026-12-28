"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { mergeProps } from "@base-ui/react/merge-props"

import { withLocaleDigits } from "@/registry/healing/lib/digits"
import { asWritten, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { Dot } from "@/registry/healing/ui/dot"

// Figma: Tab bar (18223:509), Tab bar item (14707:1329). Bảng ánh xạ: docs/mapping/tab-bar.md.
// Điều hướng chính đáy màn hình di động: mỗi mục là liên kết (nav + aria-current="page"), không phải tablist
// (tablist chỉ dùng khi đổi panel trong cùng trang, xem Tabs).

type TabBarPlatform = "ios" | "android"
type TabBarItemStyle = "plain" | "filled" | "solid"
type TabBarTone = "neutral" | "brand"

const TabBarContext = React.createContext<{ platform: TabBarPlatform; itemStyle: TabBarItemStyle; tone: TabBarTone }>({
  platform: "ios",
  itemStyle: "plain",
  tone: "neutral",
})

type TabBarProps = React.ComponentProps<"nav"> & {
  /** ios: mục cao 50, nhãn 10, cả mục có nền khi chọn · android: mục cao 80, nhãn 12, chỉ báo viên thuốc 64 × 32. */
  platform?: TabBarPlatform
  /** docked: sát đáy, viền trên (mặc định) · floating: viên thuốc nổi cách mép 12, bo tròn, bóng shadow-lg. */
  layout?: "docked" | "floating"
  /** solid: nền bg-primary (mặc định) · glass: nền alpha-white-80 và backdrop-blur-lg. */
  material?: "solid" | "glass"
  /** Kiểu mục (Figma Tab bar item style). Mặc định: docked iOS plain, còn lại filled (gợi ý của Figma). */
  itemStyle?: TabBarItemStyle
  /** Màu mục đang chọn: neutral (mặc định) hoặc brand (như màu tint iOS). */
  tone?: TabBarTone
  /** Nút hành động chính cạnh thanh (Figma showAction): thường là Fab md. */
  action?: React.ReactNode
}

/**
 * Thanh tab đáy màn hình di động: 3 đến 5 TabBarItem, tuỳ chọn nút hành động. Đáy chừa vùng an toàn
 * (env(safe-area-inset-bottom)) thay cho khối home indicator của Figma.
 * A11y: nav cần `aria-label` (ví dụ "Điều hướng chính"); mục đang ở trang hiện tại nhận aria-current="page".
 */
function TabBar({
  platform = "ios",
  layout = "docked",
  material = "solid",
  itemStyle,
  tone = "neutral",
  action,
  className,
  children,
  ...props
}: TabBarProps) {
  const style = itemStyle ?? (layout === "docked" && platform === "ios" ? "plain" : "filled")
  const ctx = React.useMemo(() => ({ platform, itemStyle: style, tone }), [platform, style, tone])
  const surface = material === "glass" ? "bg-alpha-white-80 backdrop-blur-lg" : "bg-primary"
  const docked = layout === "docked"
  return (
    <TabBarContext.Provider value={ctx}>
      <nav
        data-slot="tab-bar"
        data-platform={platform}
        data-layout={layout}
        data-material={material}
        className={cn(
          "w-full",
          docked
            ? ["border-t border-secondary px-md pt-xs pb-[env(safe-area-inset-bottom)]", surface]
            : // Nổi: không có vùng an toàn thì vẫn cách đáy 8.
              "px-xl pt-md pb-[max(var(--spacing-md),env(safe-area-inset-bottom))]",
          className,
        )}
        {...props}
      >
        <div data-slot="tab-bar-bar" className={cn("flex items-center", docked ? "gap-md" : "gap-lg")}>
          <ul
            data-slot="tab-bar-items"
            className={cn(
              "flex min-w-0 flex-1",
              !docked && [
                "rounded-full p-xs inset-ring inset-ring-(--color-border-secondary)",
                surface,
                material === "solid" && "shadow-lg",
              ],
            )}
          >
            {children}
          </ul>
          {action}
        </div>
      </nav>
    </TabBarContext.Provider>
  )
}

type TabBarItemProps = useRender.ComponentProps<"a"> & {
  /** Icon 24 (Figma slot icon). */
  icon: React.ReactNode
  /** Nhãn luôn hiện (Figma: không dùng icon trơn). */
  label: React.ReactNode
  /** Mục đang chọn: thêm aria-current="page". */
  selected?: boolean
  /** Số đếm trên icon (Figma showBadge): Count badge md đỏ. Đặt `badgeLabel` để đọc đủ nghĩa. */
  badge?: number
  /** Tên đọc kèm số đếm, ví dụ "3 thông báo chưa đọc". Mặc định đọc số trơn trong ngoặc. */
  badgeLabel?: string
  /** Chấm đỏ trên icon (Figma showDot); đặt `dotLabel` (ví dụ "có tin mới") để người đọc màn hình biết. */
  dot?: boolean
  dotLabel?: string
  /** Ghi đè kiểu và màu của TabBar cho riêng mục này. */
  itemStyle?: TabBarItemStyle
  tone?: TabBarTone
}

const SELECTED_TEXT = { neutral: "text-primary", brand: "text-(--color-text-brand-secondary)" }
const SELECTED_ICON = { neutral: "text-fg-primary", brand: "text-fg-brand-primary" }
const FILLED_BG = { neutral: "bg-tertiary forced-highlight", brand: "bg-brand-primary forced-highlight" }
const SOLID = {
  neutral: "bg-inverse-solid forced-highlight text-(--color-text-primary-on-inverse) [&_[data-slot=tab-bar-icon]]:text-(--color-text-primary-on-inverse)",
  brand: "bg-brand-solid forced-highlight text-(--color-text-on-brand-solid) [&_[data-slot=tab-bar-icon]]:text-(--color-text-on-brand-solid)",
}

/** Mục của TabBar: liên kết có icon 24 và nhãn; đổi thẻ bằng `render` (ví dụ Link của Next). */
function TabBarItem({
  icon,
  label,
  selected = false,
  badge,
  badgeLabel,
  dot = false,
  dotLabel,
  itemStyle,
  tone,
  render,
  className,
  ...props
}: TabBarItemProps) {
  const bar = React.useContext(TabBarContext)
  const locale = useLocale()
  const style = itemStyle ?? bar.itemStyle
  const t = tone ?? bar.tone
  const ios = bar.platform === "ios"
  // Nền khi chọn: iOS cả mục; Android chỉ chỉ báo viên thuốc quanh icon.
  const selectedBg = selected && style !== "plain" ? (style === "solid" ? SOLID[t] : FILLED_BG[t]) : ""
  const iconBox = (
    <span
      data-slot="tab-bar-icon"
      className={cn(
        "relative flex shrink-0 items-center justify-center [&_svg]:size-6",
        selected ? SELECTED_ICON[t] : "text-fg-quaternary",
        ios ? "size-6" : ["h-8 w-16 rounded-full", selectedBg],
      )}
    >
      {icon}
      {badge != null ? (
        <CountBadge
          count={badge}
          size="md"
          aria-hidden
          className={cn("absolute -top-[5px]", ios ? "start-3.5" : "start-[34px]")}
        />
      ) : null}
      {dot && badge == null ? (
        <Dot size="md" color="error" aria-hidden className={cn("absolute -top-px", ios ? "start-[18px]" : "start-[38px]")} />
      ) : null}
    </span>
  )
  const extra = [badge != null ? (badgeLabel ?? withLocaleDigits(`(${badge})`, locale)) : null, dot && badge == null ? dotLabel : null].filter(Boolean)
  return (
    <li data-slot="tab-bar-item" className="flex min-w-0 flex-1">
      {useRender({
        defaultTagName: "a",
        render,
        props: mergeProps<"a">(
          {
            "aria-current": selected ? "page" : undefined,
            className: cn(
              "flex min-w-0 flex-1 flex-col items-center font-medium outline-none select-none",
              "focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring)",
              ios
                ? ["min-h-[50px] justify-center gap-xxs rounded-full p-xs text-xxs", selected && "font-semibold", selectedBg]
                : "min-h-20 gap-xs rounded-md pt-xl pb-2xl text-xs",
              // Android solid: nhãn mục chọn vẫn text-primary (chỉ viên thuốc đổi màu), theo Figma.
              selected ? (!ios && style === "solid" ? "text-primary" : SELECTED_TEXT[t]) : "text-tertiary",
              style === "solid" && selected && ios && SOLID[t],
              className,
            ),
            children: (
              <>
                {iconBox}
                <span
                  data-slot="tab-bar-label"
                  // plain chỉ đổi màu và độ đậm khi chọn: tương phản cao mất màu nên thêm gạch chân.
                  className={cn("max-w-full truncate leading-4", selected && style === "plain" && "forced-colors:underline")}
                  onPointerEnter={titleWhenCut}
                >
                  {asWritten(label)}
                </span>
                {extra.length ? <span suppressHydrationWarning className="sr-only">{` ${extra.join(", ")}`}</span> : null}
              </>
            ),
          },
          props,
        ),
      })}
    </li>
  )
}

export { TabBar, TabBarItem }
export type { TabBarProps, TabBarItemProps, TabBarPlatform, TabBarItemStyle, TabBarTone }
