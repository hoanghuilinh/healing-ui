import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"

// Figma: Featured icon (1102:5338). Bảng ánh xạ: docs/mapping/featured-icon.md.
// Khung tròn chứa icon nổi bật: đầu Dialog, Alert, Empty state, mục tính năng.
// Không có type emoji của Figma: thư viện không dùng emoji làm icon.

type FeaturedIconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl"
type FeaturedIconType = "soft" | "solid" | "modern" | "modern-neue" | "gradient" | "halo" | "outline"
type FeaturedIconColor =
  | "brand"
  | "gray"
  | "error"
  | "warning"
  | "success"
  | "slate"
  | "sky"
  | "blue"
  | "indigo"
  | "purple"
  | "pink"
  | "orange"

// Khung 24 · 32 · 40 · 48 · 56 · 80; icon bằng nửa khung.
const FRAME: Record<FeaturedIconSize, string> = {
  xs: "size-6",
  sm: "size-8",
  md: "size-10",
  lg: "size-12",
  xl: "size-14",
  "2xl": "size-20",
}
const ICON: Record<FeaturedIconSize, string> = {
  xs: "[&_svg]:size-3",
  sm: "[&_svg]:size-4",
  md: "[&_svg]:size-5",
  lg: "[&_svg]:size-6",
  xl: "[&_svg]:size-7",
  "2xl": "[&_svg]:size-10",
}
// gradient, halo: đĩa trong 18 · 24 · 28 · 32 · 36 · 52 (halo 2xl 56), icon 12 · 16 · 16 · 20 · 20 · 28.
const DISC: Record<FeaturedIconSize, string> = {
  xs: "size-[18px] [&_svg]:size-3",
  sm: "size-6 [&_svg]:size-4",
  md: "size-7 [&_svg]:size-4",
  lg: "size-8 [&_svg]:size-5",
  xl: "size-9 [&_svg]:size-5",
  "2xl": "size-13 [&_svg]:size-7",
}
const HALO_2XL = "size-14"
// modern-neue: đĩa trong nhỏ hơn khung 6 (xs) hoặc 8.
const NEUE: Record<FeaturedIconSize, string> = {
  xs: "size-[18px]",
  sm: "size-6",
  md: "size-8",
  lg: "size-10",
  xl: "size-12",
  "2xl": "size-18",
}
// outline: vòng trong 18 · 24 · 30 · 36 · 42 · 60, mờ 30%; vòng ngoài bằng khung, mờ 10%; nét 2.
const RING: Record<FeaturedIconSize, string> = {
  xs: "size-[18px]",
  sm: "size-6",
  md: "size-[30px]",
  lg: "size-9",
  xl: "size-[42px]",
  "2xl": "size-15",
}

// Màu theo họ Utility (Figma: gray Neutral, error Red, warning Yellow, success Green).
const COLOR: Record<
  FeaturedIconColor,
  { soft: string; solid: string; fg: string; ring: string; gradientOuter: string; gradientInner: string; halo: string }
> = {
  brand: {
    soft: "bg-utility-brand-100 text-utility-brand-600",
    solid: "bg-utility-brand-600 text-utility-brand-50",
    fg: "text-utility-brand-600",
    ring: "border-utility-brand-600",
    gradientOuter: "bg-utility-brand-50 border-utility-brand-200",
    gradientInner: "bg-utility-brand-600 text-utility-brand-50",
    halo: "from-utility-brand-600/10 to-utility-brand-50/10 [--fi-shadow:var(--color-utility-brand-600)]",
  },
  gray: {
    soft: "bg-utility-neutral-100 text-utility-neutral-600",
    solid: "bg-utility-neutral-600 text-utility-neutral-50",
    fg: "text-utility-neutral-600",
    ring: "border-utility-neutral-600",
    gradientOuter: "bg-utility-neutral-50 border-utility-neutral-200",
    gradientInner: "bg-utility-neutral-600 text-utility-neutral-50",
    halo: "from-utility-neutral-600/10 to-utility-neutral-50/10 [--fi-shadow:var(--color-utility-neutral-600)]",
  },
  error: {
    soft: "bg-utility-red-100 text-utility-red-600",
    solid: "bg-utility-red-600 text-utility-red-50",
    fg: "text-utility-red-600",
    ring: "border-utility-red-600",
    gradientOuter: "bg-utility-red-50 border-utility-red-200",
    gradientInner: "bg-utility-red-600 text-utility-red-50",
    halo: "from-utility-red-600/10 to-utility-red-50/10 [--fi-shadow:var(--color-utility-red-600)]",
  },
  warning: {
    soft: "bg-utility-yellow-100 text-utility-yellow-600",
    solid: "bg-utility-yellow-600 text-utility-yellow-50",
    fg: "text-utility-yellow-600",
    ring: "border-utility-yellow-600",
    gradientOuter: "bg-utility-yellow-50 border-utility-yellow-200",
    gradientInner: "bg-utility-yellow-600 text-utility-yellow-50",
    halo: "from-utility-yellow-600/10 to-utility-yellow-50/10 [--fi-shadow:var(--color-utility-yellow-600)]",
  },
  success: {
    soft: "bg-utility-green-100 text-utility-green-600",
    solid: "bg-utility-green-600 text-utility-green-50",
    fg: "text-utility-green-600",
    ring: "border-utility-green-600",
    gradientOuter: "bg-utility-green-50 border-utility-green-200",
    gradientInner: "bg-utility-green-600 text-utility-green-50",
    halo: "from-utility-green-600/10 to-utility-green-50/10 [--fi-shadow:var(--color-utility-green-600)]",
  },
  slate: {
    soft: "bg-utility-slate-100 text-utility-slate-600",
    solid: "bg-utility-slate-600 text-utility-slate-50",
    fg: "text-utility-slate-600",
    ring: "border-utility-slate-600",
    gradientOuter: "bg-utility-slate-50 border-utility-slate-200",
    gradientInner: "bg-utility-slate-600 text-utility-slate-50",
    halo: "from-utility-slate-600/10 to-utility-slate-50/10 [--fi-shadow:var(--color-utility-slate-600)]",
  },
  sky: {
    soft: "bg-utility-sky-100 text-utility-sky-600",
    solid: "bg-utility-sky-600 text-utility-sky-50",
    fg: "text-utility-sky-600",
    ring: "border-utility-sky-600",
    gradientOuter: "bg-utility-sky-50 border-utility-sky-200",
    gradientInner: "bg-utility-sky-600 text-utility-sky-50",
    halo: "from-utility-sky-600/10 to-utility-sky-50/10 [--fi-shadow:var(--color-utility-sky-600)]",
  },
  blue: {
    soft: "bg-utility-blue-100 text-utility-blue-600",
    solid: "bg-utility-blue-600 text-utility-blue-50",
    fg: "text-utility-blue-600",
    ring: "border-utility-blue-600",
    gradientOuter: "bg-utility-blue-50 border-utility-blue-200",
    gradientInner: "bg-utility-blue-600 text-utility-blue-50",
    halo: "from-utility-blue-600/10 to-utility-blue-50/10 [--fi-shadow:var(--color-utility-blue-600)]",
  },
  indigo: {
    soft: "bg-utility-indigo-100 text-utility-indigo-600",
    solid: "bg-utility-indigo-600 text-utility-indigo-50",
    fg: "text-utility-indigo-600",
    ring: "border-utility-indigo-600",
    gradientOuter: "bg-utility-indigo-50 border-utility-indigo-200",
    gradientInner: "bg-utility-indigo-600 text-utility-indigo-50",
    halo: "from-utility-indigo-600/10 to-utility-indigo-50/10 [--fi-shadow:var(--color-utility-indigo-600)]",
  },
  purple: {
    soft: "bg-utility-purple-100 text-utility-purple-600",
    solid: "bg-utility-purple-600 text-utility-purple-50",
    fg: "text-utility-purple-600",
    ring: "border-utility-purple-600",
    gradientOuter: "bg-utility-purple-50 border-utility-purple-200",
    gradientInner: "bg-utility-purple-600 text-utility-purple-50",
    halo: "from-utility-purple-600/10 to-utility-purple-50/10 [--fi-shadow:var(--color-utility-purple-600)]",
  },
  pink: {
    soft: "bg-utility-pink-100 text-utility-pink-600",
    solid: "bg-utility-pink-600 text-utility-pink-50",
    fg: "text-utility-pink-600",
    ring: "border-utility-pink-600",
    gradientOuter: "bg-utility-pink-50 border-utility-pink-200",
    gradientInner: "bg-utility-pink-600 text-utility-pink-50",
    halo: "from-utility-pink-600/10 to-utility-pink-50/10 [--fi-shadow:var(--color-utility-pink-600)]",
  },
  orange: {
    soft: "bg-utility-orange-100 text-utility-orange-600",
    solid: "bg-utility-orange-600 text-utility-orange-50",
    fg: "text-utility-orange-600",
    ring: "border-utility-orange-600",
    gradientOuter: "bg-utility-orange-50 border-utility-orange-200",
    gradientInner: "bg-utility-orange-600 text-utility-orange-50",
    halo: "from-utility-orange-600/10 to-utility-orange-50/10 [--fi-shadow:var(--color-utility-orange-600)]",
  },
}

// Figma effect style Featured icon/halo-*: bảy lớp bóng 4% màu của icon.
const HALO_SHADOW =
  "shadow-[inset_0_-1px_1px_-0.5px_var(--fi-halo),0_48px_48px_-24px_var(--fi-halo),0_24px_24px_-12px_var(--fi-halo),0_12px_12px_-6px_var(--fi-halo),0_6px_6px_-3px_var(--fi-halo),0_3px_3px_-1.5px_var(--fi-halo),0_1px_1px_0.5px_var(--fi-halo),0_0_0_1px_var(--fi-halo)] [--fi-halo:color-mix(in_srgb,var(--fi-shadow)_4%,transparent)]"
// modern-neue: bóng cố định của Figma (đen 10%, 3%). Viền border-secondary-alt mờ 10% của Figma (gần 1%) bỏ qua.
const NEUE_SHADOW =
  "shadow-[0_1px_2px_color-mix(in_srgb,var(--color-black)_10%,transparent),0_3px_3px_color-mix(in_srgb,var(--color-black)_10%,transparent),1px_8px_5px_color-mix(in_srgb,var(--color-black)_3%,transparent),inset_0_-2px_2px_color-mix(in_srgb,var(--color-black)_10%,transparent)]"

type FeaturedIconProps = Omit<React.ComponentProps<"span">, "color" | "children"> & {
  /** Mặc định md (40). Figma mặc định xs; thường dùng md. */
  size?: FeaturedIconSize
  /** Mặc định soft. */
  type?: FeaturedIconType
  /** Mặc định brand. */
  color?: FeaturedIconColor
  /** Icon từ @healing-icons/react. solid và cỡ xs, sm nên dùng icon fill. */
  children: React.ReactNode
  /** Khi icon mang nghĩa duy nhất (không có chữ bên cạnh): tên đọc, gắn role="img". Không có thì icon ẩn với trình đọc. */
  accessibleLabel?: string
  /** type gradient: lớp mờ dần ở mép (Figma showGradientMask). Mặc định true. */
  gradientMask?: boolean
}

function FeaturedIcon({
  size = "md",
  type = "soft",
  color = "brand",
  children,
  accessibleLabel,
  gradientMask = true,
  className,
  ...props
}: FeaturedIconProps) {
  const c = COLOR[color]
  const a11y = accessibleLabel ? { role: "img", "aria-label": accessibleLabel } : { "aria-hidden": true }
  const base = "relative inline-flex shrink-0 items-center justify-center rounded-full print:break-inside-avoid"

  let body: React.ReactNode = children
  let frame = ""
  if (type === "soft") frame = cn(c.soft, "forced-edge")
  else if (type === "solid")
    frame = cn(c.solid, "forced-edge shadow-xs-skeuomorphic", RIM, RIM_GRADIENT, "before:bg-(image:--gradient-skeuomorphic-border) before:p-xxs")
  else if (type === "modern") frame = cn("border border-primary bg-primary shadow-xs-skeuomorphic", c.fg)
  else if (type === "modern-neue") {
    frame = cn("border border-primary bg-primary-alt", c.fg)
    body = (
      <span className={cn("inline-flex items-center justify-center rounded-full bg-primary-alt", NEUE_SHADOW, NEUE[size])}>
        {children}
      </span>
    )
  } else if (type === "gradient") {
    body = (
      <>
        <span
          data-slot="featured-icon-background"
          className={cn(
            "absolute inset-0 rounded-full border",
            c.gradientOuter,
            gradientMask && "[mask-image:radial-gradient(closest-side,black_72%,rgb(0_0_0/0.35))]",
          )}
        />
        <span className={cn("relative inline-flex items-center justify-center rounded-full", c.gradientInner, DISC[size])}>
          {children}
        </span>
      </>
    )
  } else if (type === "halo") {
    frame = cn("bg-linear-to-b", c.halo)
    body = (
      <span
        className={cn(
          "inline-flex forced-edge items-center justify-center rounded-full bg-primary",
          c.fg,
          HALO_SHADOW,
          DISC[size],
          size === "2xl" && HALO_2XL,
        )}
      >
        {children}
      </span>
    )
  } else if (type === "outline") {
    frame = c.fg
    body = (
      <>
        <span className={cn("absolute inset-0 rounded-full border-2 opacity-10", c.ring)} />
        <span className={cn("absolute rounded-full border-2 opacity-30", c.ring, RING[size])} />
        {children}
      </>
    )
  }

  return (
    <span
      data-slot="featured-icon"
      data-type={type}
      data-size={size}
      className={cn(base, FRAME[size], type !== "gradient" && type !== "halo" && ICON[size], frame, className)}
      {...a11y}
      {...props}
    >
      {body}
    </span>
  )
}

export { FeaturedIcon }
export type { FeaturedIconColor, FeaturedIconProps, FeaturedIconSize, FeaturedIconType }
