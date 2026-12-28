"use client"

import * as React from "react"

import { useLabels } from "@/registry/healing/lib/labels"
import { asWritten, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"
import {
  SOCIAL_BRAND,
  SOCIAL_LOGO_COLOR,
  SOCIAL_LOGO_MONO,
  SOCIAL_NAME,
  type SocialNetwork,
} from "@/registry/healing/ui/social-logos"

// Figma Social button (1256:130788), Social button group (18277:4675). Bảng ánh xạ: docs/mapping/social-button.md.

type SocialButtonTheme = "brand" | "color" | "gray"
type SocialButtonSize = "md" | "lg"

const BASE = cn(
  "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--button-radius-md) text-sm font-semibold whitespace-nowrap select-none",
  "transition-[background-color,color,box-shadow] duration-100 outline-none motion-reduce:transition-none",
  "data-disabled:pointer-events-none data-disabled:opacity-50 forced-edge hover:forced-hover forced-colors:before:hidden",
  RIM
)
const SIZE: Record<SocialButtonSize, { text: string; icon: string; logo: string }> = {
  md: { text: "h-10 max-w-full gap-md px-xl", icon: "size-10", logo: "size-4" },
  lg: { text: "h-11 max-w-full gap-lg px-2xl text-md", icon: "size-11", logo: "size-5" },
}
// Nút trắng (theme color, gray; brand của Google, GitHub): như Button secondary.
const WHITE = cn(
  "bg-primary text-secondary before:border before:border-primary hover:bg-primary-hover hover:text-secondary-hover",
  "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic data-disabled:not-focus-visible:shadow-xs"
)
// Nút màu hãng: nền từ biến --social-*, viền gradient border-overlay 1 px.
const SOLID = cn(
  "bg-(--social-bg) text-(--social-text) hover:bg-(--social-bg-hover) focus-visible:shadow-focus-ring",
  // Tương phản cao: như mọi nút phụ, nền Canvas và chữ, logo theo màu hệ thống.
  "forced-colors:bg-[Canvas] forced-colors:[&_[data-slot=social-logo]]:text-inherit!",
  "before:bg-(image:--gradient-overlay-border) before:p-px",
  RIM_GRADIENT
)

type SocialLogoProps = React.ComponentProps<"svg"> & {
  social: SocialNetwork
  /** color: màu hãng (logo một màu như GitHub ăn màu fg-primary) · mono: một màu theo màu chữ. */
  variant?: "color" | "mono"
}

/** Logo mạng xã hội 24 × 24 (Figma Social icon), trang trí: aria-hidden. */
function SocialLogo({ social, variant = "color", className, ...props }: SocialLogoProps) {
  const paths = (variant === "color" ? SOCIAL_LOGO_COLOR : SOCIAL_LOGO_MONO)[social]
  const usesCurrent = variant === "color" && paths.every((p) => p.fill === "currentColor")
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      data-slot="social-logo"
      className={cn("shrink-0", usesCurrent && "text-fg-primary", className)}
      {...props}
    >
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill} fillRule={p.evenOdd ? "evenodd" : undefined} clipRule={p.evenOdd ? "evenodd" : undefined} />
      ))}
    </svg>
  )
}

const LABELS = {
  signIn: (network: string) => `Sign in with ${network}`,
  group: "Sign in options",
}

type SocialButtonProps = Omit<ButtonRootProps, "className" | "children"> & {
  className?: string
  /** Mạng xã hội. */
  social: SocialNetwork
  /** brand (mặc định): màu hãng · color: nút trắng logo màu · gray: nút trắng logo xám. */
  theme?: SocialButtonTheme
  /** md 40 (mặc định) · lg 44. */
  size?: SocialButtonSize
  /** Chỉ logo, nút vuông (Figma showSupportingText=false). Tên đọc: aria-label hoặc chữ mặc định. */
  iconOnly?: boolean
  /** Chữ trên nút. Mặc định "Sign in with <hãng>". */
  children?: React.ReactNode
}

function SocialButton({
  social,
  theme = "brand",
  size = "md",
  iconOnly = false,
  children,
  className,
  style,
  ...props
}: SocialButtonProps) {
  const labels = useLabels("social-button", LABELS)
  const brand = SOCIAL_BRAND[social]
  const solid = theme === "brand" && brand.bg != null
  const label = children ?? labels.signIn(SOCIAL_NAME[social])
  const logoVariant = theme === "gray" ? "mono" : theme === "color" ? "color" : brand.logo
  return (
    <ButtonRoot
      data-slot="social-button"
      data-social={social}
      data-theme={theme}
      aria-label={iconOnly && typeof label === "string" && !props["aria-label"] ? label : undefined}
      className={cn(BASE, iconOnly ? SIZE[size].icon : SIZE[size].text, solid ? SOLID : WHITE, className)}
      style={
        solid
          ? ({ "--social-bg": brand.bg, "--social-bg-hover": brand.bgHover, "--social-text": brand.text, ...style } as unknown as React.CSSProperties)
          : style
      }
      {...props}
    >
      <SocialLogo
        social={social}
        variant={logoVariant}
        className={cn(SIZE[size].logo, theme === "gray" && "text-fg-quaternary")}
        style={solid && brand.logoColor ? { color: brand.logoColor } : undefined}
      />
      {!iconOnly && <span className={ONE_LINE} onPointerEnter={titleWhenCut}>{asWritten(label)}</span>}
    </ButtonRoot>
  )
}

type SocialButtonGroupProps = React.ComponentProps<"div"> & {
  /** buttons (mặc định): xếp dọc, nút có chữ, rộng đầy · icons: xếp ngang, nút chỉ logo chia đều bề ngang. */
  layout?: "buttons" | "icons"
  /** Khoảng cách theo cỡ nút: md (mặc định) khe dọc 10 · lg 12; kiểu icons luôn 12. */
  size?: SocialButtonSize
}

/** Nhóm nút đăng nhập (Figma Social button group): role group, tên mặc định "Sign in options". */
function SocialButtonGroup({ layout = "buttons", size = "md", className, ...props }: SocialButtonGroupProps) {
  const labels = useLabels("social-button", LABELS)
  return (
    <div
      role="group"
      aria-label={props["aria-labelledby"] ? undefined : labels.group}
      data-slot="social-button-group"
      data-layout={layout}
      className={cn(
        "flex w-full",
        layout === "buttons"
          ? cn("flex-col [&>[data-slot=social-button]]:w-full", size === "md" ? "gap-lg" : "gap-xl")
          : "gap-xl [&>[data-slot=social-button]]:w-auto [&>[data-slot=social-button]]:flex-1",
        className
      )}
      {...props}
    />
  )
}

export { SocialButton, SocialButtonGroup, SocialLogo }
export type { SocialButtonGroupProps, SocialButtonProps, SocialButtonSize, SocialButtonTheme, SocialLogoProps, SocialNetwork }
