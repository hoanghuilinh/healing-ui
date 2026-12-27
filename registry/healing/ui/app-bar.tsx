import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Navigation bar (14391:111, iOS) và Top app bar (16516:663, Android) gộp thành một component (cùng vai trò
// thanh đầu màn hình, chỉ khác hình thức). Bảng ánh xạ: docs/mapping/app-bar.md. Status bar của Figma là khung máy, không vẽ.

type AppBarPlatform = "ios" | "android"
type AppBarVariant = "default" | "large-title" | "inline-large" | "small" | "center-aligned" | "medium" | "large"
type AppBarMaterial = "none" | "solid" | "secondary" | "glass" | "fade" | "overlay"

type AppBarProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** ios: Navigation bar (thanh 56, nút 44, chữ căn giữa) · android: Top app bar (thanh 64, nút 40, chữ căn trái). */
  platform?: AppBarPlatform
  /**
   * iOS: default (tiêu đề giữa; có subtitle là title-2-line) · large-title (tiêu đề lớn dưới hàng nút) · inline-large (tiêu đề lớn
   * cùng hàng nút). Android: small · center-aligned · medium (tiêu đề 24 dưới hàng nút) · large (tiêu đề 30).
   * Mặc định: default (iOS), small (Android).
   */
  variant?: AppBarVariant
  /**
   * Nền. iOS: none (trong suốt), solid, secondary, glass (kính mờ), fade (dải mờ dần cho nội dung cuộn dưới thanh), overlay (đặt
   * trên ảnh, chữ trắng). Android: solid (mặc định), secondary (đã cuộn, Figma scrolled=true).
   */
  material?: AppBarMaterial
  /** Tiêu đề màn: thẻ h1 (đổi bằng `titleAs` khi trang đã có h1). */
  title: React.ReactNode
  /** h1 (mặc định) · h2 · div, hoặc một component nhận className: trong Drawer truyền DrawerTitle để tiêu đề đặt tên cho hộp thoại. */
  titleAs?: React.ElementType<{ className?: string; children?: React.ReactNode }>
  /** Phụ đề (iOS default thành title-2-line, large-title có dòng phụ). */
  subtitle?: React.ReactNode
  /** Nút trái: Quay lại, menu, Avatar. iOS dùng IconButton size lg (44), Android size md (40). */
  leading?: React.ReactNode
  /** Nút phải: 1 đến 3 IconButton, hoặc Button chữ (Done). */
  trailing?: React.ReactNode
  /** Cạnh tiêu đề lớn (iOS large-title, Figma titleActions): Avatar, nút. */
  titleActions?: React.ReactNode
  /** Dưới tiêu đề (Figma accessory): Search bar, Segmented control, Tabs; lề ngang 16, dưới 8. */
  accessory?: React.ReactNode
  /** Đường kẻ dưới border-secondary (Figma showDivider); bật khi đã cuộn. */
  divider?: boolean
  /**
   * Thanh ở đầu thẻ modal (Figma hasModal): đặt trong Drawer type sheet, detent large. Đệm quanh hàng nút rộng hơn, và là thẻ
   * div: header đứng ngoài main là vùng đầu của cả trang (banner), không phải của hộp thoại.
   */
  modal?: boolean
}

const MATERIAL: Record<AppBarMaterial, string> = {
  none: "bg-transparent",
  solid: "bg-primary",
  secondary: "bg-secondary",
  glass: "bg-alpha-white-80 backdrop-blur-lg",
  // Dải bg-primary giữ đặc tới 60% rồi trong suốt dần (thanh Liquid Glass iOS 26).
  fade: "bg-linear-to-b from-(--color-bg-primary) from-60% to-(--color-bg-primary-fade-end) backdrop-blur-lg forced-colors:bg-[Canvas]",
  // Trên ảnh, video: phủ đen 60% tới 80% rồi trong suốt; chữ trắng.
  overlay:
    "bg-linear-to-b from-(--color-bg-overlay-control) from-80% to-(--color-alpha-black-0) forced-colors:bg-[Canvas] text-(--color-text-white) [&_[data-slot=app-bar-subtitle]]:text-(--color-text-white)",
}

/**
 * Thanh đầu màn hình di động: nút trái, tiêu đề, nút phải; tuỳ chọn tiêu đề lớn, phụ đề, phần dưới (accessory).
 * iOS: tiêu đề căn giữa màn; tiêu đề dài dùng hết khoảng giữa hai bên nút rồi mới cắt một dòng, vẫn đọc đủ tên.
 * A11y: header (modal: div); tiêu đề là h1 của màn; nút chỉ có icon cần accessibleLabel.
 */
function AppBar({
  platform = "ios",
  variant,
  material,
  title,
  titleAs: Title = "h1",
  subtitle,
  leading,
  trailing,
  titleActions,
  accessory,
  divider = false,
  modal = false,
  className,
  ...props
}: AppBarProps) {
  const Bar = (modal ? "div" : "header") as "header"
  const ios = platform === "ios"
  const v = variant ?? (ios ? "default" : "small")
  const m = material ?? (ios ? "none" : "solid")
  const overlay = m === "overlay"

  const titleText = (cls: string) => (
    <Title data-slot="app-bar-title" className={cn("max-w-full min-w-0 truncate", !overlay && "text-primary", cls)}>
      {asWritten(title)}
    </Title>
  )
  const sub = (cls: string) =>
    subtitle != null ? (
      <p data-slot="app-bar-subtitle" className={cn("max-w-full min-w-0 truncate", cls)}>
        {asWritten(subtitle)}
      </p>
    ) : null

  let body: React.ReactNode
  if (ios && v === "large-title") {
    body = (
      <div className={cn("flex flex-col gap-sm px-2xl pb-2xl", modal && "pt-2xl")}>
        <div className="flex h-11 items-center justify-between gap-md">
          <div className="flex items-center gap-md">{leading}</div>
          <div className="flex items-center justify-end gap-md">{trailing}</div>
        </div>
        <div className="flex items-center gap-xl">
          <div className="flex min-w-0 flex-1 flex-col">
            {titleText("text-display-xs font-bold")}
            {sub("text-sm font-medium text-secondary")}
          </div>
          {titleActions}
        </div>
      </div>
    )
  } else if (ios && v === "inline-large") {
    body = (
      <div className={cn("flex min-h-14 items-center gap-md px-2xl py-sm", modal && "py-xl")}>
        {leading}
        <div className="flex min-w-0 flex-1 flex-col">{titleText("text-display-xs font-bold")}</div>
        <div className="flex shrink-0 items-center justify-end gap-md">{trailing}</div>
      </div>
    )
  } else if (ios) {
    // default, title-2-line: hai bên nút chia đều phần còn lại nên tiêu đề nằm giữa màn; tiêu đề dài thì lấn hết chỗ trống tới sát nút.
    body = (
      <div className={cn("flex min-h-14 items-center gap-md px-2xl py-sm", modal && "py-xl")}>
        <div className="flex min-w-max flex-1 items-center gap-md">{leading}</div>
        <div className="flex min-w-0 flex-col items-center text-center">
          {titleText(subtitle != null ? "text-sm font-semibold" : "text-md font-semibold")}
          {sub("text-xs font-medium text-secondary")}
        </div>
        <div className="flex min-w-max flex-1 items-center justify-end gap-md">{trailing}</div>
      </div>
    )
  } else {
    const below = v === "medium" || v === "large"
    body = (
      <>
        <div className="flex h-16 items-center gap-xs px-md">
          {leading}
          {below ? (
            <span className="flex-1" />
          ) : (
            <div className={cn("flex min-w-0 flex-1 flex-col", v === "center-aligned" && "items-center text-center")}>
              {titleText("text-xl font-medium")}
              {sub("text-sm text-secondary")}
            </div>
          )}
          <div className="flex shrink-0 items-center">{trailing}</div>
        </div>
        {below ? (
          // Figma Title area: medium cao 48 đệm dưới 20, large cao 88 đệm dưới 24; chữ bám đáy.
          <div className={cn("flex flex-col justify-end px-2xl", v === "medium" ? "h-12 pb-3xl" : "h-22 pb-4xl")}>
            {titleText(v === "medium" ? "text-display-xs font-medium" : "text-display-sm font-medium")}
            {sub("text-sm text-secondary")}
          </div>
        ) : null}
      </>
    )
  }

  return (
    <Bar
      data-slot="app-bar"
      data-platform={platform}
      data-variant={v}
      data-material={m}
      className={cn("flex w-full flex-col", MATERIAL[m], divider && "border-b border-secondary", className)}
      {...props}
    >
      {body}
      {accessory != null ? (
        <div data-slot="app-bar-accessory" className="px-2xl pb-md">
          {accessory}
        </div>
      ) : null}
    </Bar>
  )
}

export { AppBar }
export type { AppBarProps, AppBarPlatform, AppBarVariant, AppBarMaterial }
