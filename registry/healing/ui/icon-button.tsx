"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"
import {
  buttonVariants,
  TACTILE_TONE,
  type ButtonVariantProps,
  type TactileTone,
} from "@/registry/healing/ui/button-variants"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { Dot } from "@/registry/healing/ui/dot"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Icon button (16830:14762). Bảng ánh xạ: docs/mapping/icon-button.md.
// Dùng chung buttonVariants với Button (màu, viền, bóng, focus); chỉ đổi khung thành hình vuông,
// padding đều theo token --button-padding-icon-{size}.

type IconButtonSize = NonNullable<ButtonVariantProps["size"]>
type IconButtonHierarchy = NonNullable<ButtonVariantProps["hierarchy"]>
type DangerHierarchy = "primary" | "secondary" | "secondary-subtle" | "tertiary"

/** Như Button: tone="danger" chỉ đi với bốn hierarchy. */
type IconButtonTone =
  | { hierarchy?: DangerHierarchy; tone?: "default" | "danger" }
  | {
      hierarchy: Exclude<IconButtonHierarchy, DangerHierarchy | "tactile">
      tone?: "default"
    }
  /** Figma Tactile icon button: tròn; tone default (brand), neutral (gray), success (green), danger (red). */
  | { hierarchy: "tactile"; tone?: TactileTone }

// Màu icon riêng của Icon button (Figma gắn biến fg-* cho icon; Button để icon theo màu chữ).
// Nền đậm (primary, primary-neutral, primary + danger) và overlay giữ như Button: icon theo màu chữ, mờ 0,6.
// hover và active cùng biến *_hover; focused, disabled như default.
// Viết đủ từng class (không ghép chuỗi) để Tailwind quét thấy.
const ICON_COLOR: Partial<Record<IconButtonHierarchy, string>> = {
  secondary:
    "[&_[data-slot=button-icon]]:text-fg-quaternary hover:[&_[data-slot=button-icon]]:text-fg-quaternary-hover active:[&_[data-slot=button-icon]]:text-fg-quaternary-hover",
  "secondary-brand":
    "[&_[data-slot=button-icon]]:text-fg-brand-secondary hover:[&_[data-slot=button-icon]]:text-fg-brand-secondary-hover active:[&_[data-slot=button-icon]]:text-fg-brand-secondary-hover",
  "secondary-subtle":
    "[&_[data-slot=button-icon]]:text-fg-quaternary hover:[&_[data-slot=button-icon]]:text-fg-quaternary-hover active:[&_[data-slot=button-icon]]:text-fg-quaternary-hover",
  tertiary:
    "[&_[data-slot=button-icon]]:text-fg-quaternary hover:[&_[data-slot=button-icon]]:text-fg-quaternary-hover active:[&_[data-slot=button-icon]]:text-fg-quaternary-hover",
  "tertiary-brand":
    "[&_[data-slot=button-icon]]:text-fg-brand-secondary hover:[&_[data-slot=button-icon]]:text-fg-brand-secondary-hover active:[&_[data-slot=button-icon]]:text-fg-brand-secondary-hover",
  elevated:
    "[&_[data-slot=button-icon]]:text-fg-quaternary hover:[&_[data-slot=button-icon]]:text-fg-quaternary-hover active:[&_[data-slot=button-icon]]:text-fg-quaternary-hover",
  glass:
    "[&_[data-slot=button-icon]]:text-fg-secondary hover:[&_[data-slot=button-icon]]:text-fg-secondary-hover active:[&_[data-slot=button-icon]]:text-fg-secondary-hover",
}
// tone="danger" trên nền nhạt: fg-error-secondary, hover và active fg-error-primary.
const ICON_DANGER =
  "[&_[data-slot=button-icon]]:text-fg-error-secondary hover:[&_[data-slot=button-icon]]:text-fg-error-primary active:[&_[data-slot=button-icon]]:text-fg-error-primary"

// Khung vuông: rộng bằng chiều cao, padding đều. Figma bật Clip content: Count badge số dài bị cắt (FB-37, chấp nhận).
const SQUARE: Record<IconButtonSize, string> = {
  "2xs": "w-(--control-height-2xs) p-(--button-padding-icon-2xs)",
  xs: "w-(--control-height-xs) p-(--button-padding-icon-xs)",
  sm: "w-(--control-height-sm) p-(--button-padding-icon-sm)",
  md: "w-(--control-height-md) p-(--button-padding-icon-md)",
  lg: "w-(--control-height-lg) p-(--button-padding-icon-lg)",
  xl: "w-(--control-height-xl) p-(--button-padding-icon-xl)",
}

// Dot 8 px: lệch phải và lên trên icon 2 px (right = top = padding - 2).
const DOT_POS: Record<IconButtonSize, string> = {
  "2xs":
    "top-[calc(var(--button-padding-icon-2xs)-2px)] right-[calc(var(--button-padding-icon-2xs)-2px)]",
  xs: "top-[calc(var(--button-padding-icon-xs)-2px)] right-[calc(var(--button-padding-icon-xs)-2px)]",
  sm: "top-[calc(var(--button-padding-icon-sm)-2px)] right-[calc(var(--button-padding-icon-sm)-2px)]",
  md: "top-[calc(var(--button-padding-icon-md)-2px)] right-[calc(var(--button-padding-icon-md)-2px)]",
  lg: "top-[calc(var(--button-padding-icon-lg)-2px)] right-[calc(var(--button-padding-icon-lg)-2px)]",
  xl: "top-[calc(var(--button-padding-icon-xl)-2px)] right-[calc(var(--button-padding-icon-xl)-2px)]",
}

// Count badge: neo mép trái như Figma (số dài giãn sang phải), top = padding - 3.
// left = padding + icon - 8; 2xs kéo vào 2 px để một chữ số không bị cắt.
const COUNT_POS: Record<IconButtonSize, string> = {
  "2xs":
    "top-[calc(var(--button-padding-icon-2xs)-3px)] left-[calc(var(--button-padding-icon-2xs)+6px)]",
  xs: "top-[calc(var(--button-padding-icon-xs)-3px)] left-[calc(var(--button-padding-icon-xs)+8px)]",
  sm: "top-[calc(var(--button-padding-icon-sm)-3px)] left-[calc(var(--button-padding-icon-sm)+12px)]",
  md: "top-[calc(var(--button-padding-icon-md)-3px)] left-[calc(var(--button-padding-icon-md)+12px)]",
  lg: "top-[calc(var(--button-padding-icon-lg)-3px)] left-[calc(var(--button-padding-icon-lg)+12px)]",
  xl: "top-[calc(var(--button-padding-icon-xl)-3px)] left-[calc(var(--button-padding-icon-xl)+12px)]",
}

type IconButtonProps = Omit<
  ButtonRootProps,
  "className" | "children" | "aria-label"
> &
  IconButtonTone & {
    className?: string
    size?: IconButtonSize
    /** Icon từ @healing-icons/react (bắt buộc). 16 px ở 2xs, xs; 20 px từ sm. */
    icon: React.ReactNode
    /** Tên đọc của nút, thành aria-label (bắt buộc). Chấm, số đếm phải nằm trong tên này. */
    accessibleLabel: string
    /** Chấm đỏ báo có mới (Figma: showDot). */
    dot?: boolean
    /** Số đếm: có số là hiện Count badge (Figma: showBadge). Trên 99 ghi 99+. */
    count?: number
    /** Đang xử lý: spinner thay icon, chặn bấm, vẫn giữ focus; tên giữ nguyên. */
    loading?: boolean
    /** Tooltip hiện accessibleLabel khi rê chuột, focus (mặc định true). Chuỗi: hiện chữ đó. false: tắt, khi đã bọc Tooltip riêng. */
    tooltip?: boolean | string
  }

/**
 * Nút chỉ có icon. A11y: `accessibleLabel` thành aria-label; icon, chấm, số đếm ẩn với trình đọc màn hình.
 */
function IconButton({
  className,
  size = "md",
  hierarchy,
  tone,
  icon,
  accessibleLabel,
  dot = false,
  count,
  loading = false,
  disabled,
  focusableWhenDisabled,
  type = "button",
  tooltip = true,
  ...props
}: IconButtonProps) {
  const button = (
    <ButtonRoot
      data-slot="icon-button"
      type={type}
      aria-label={accessibleLabel}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || focusableWhenDisabled}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      data-tactile-tone={hierarchy === "tactile" ? TACTILE_TONE[tone ?? "default"] : undefined}
      className={cn(
        buttonVariants({ size, hierarchy, tone }),
        "overflow-hidden",
        tone === "danger"
          ? hierarchy !== "primary" && hierarchy !== "tactile" && ICON_DANGER
          : ICON_COLOR[hierarchy ?? "primary"],
        SQUARE[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <SpinnerGraphic size="inline" data-slot="button-icon" />
      ) : (
        <span
          data-slot="button-icon"
          className="inline-flex"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      {dot && count === undefined ? (
        <Dot
          size="md"
          color="error"
          ring
          aria-hidden="true"
          className={cn("absolute", DOT_POS[size])}
        />
      ) : null}
      {count !== undefined ? (
        <CountBadge
          count={count}
          size="sm"
          color="error"
          type="solid"
          ring
          aria-hidden="true"
          className={cn("absolute", COUNT_POS[size])}
        />
      ) : null}
    </ButtonRoot>
  )
  if (tooltip === false) return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{tooltip === true ? accessibleLabel : tooltip}</TooltipContent>
    </Tooltip>
  )
}

export { IconButton }
export type { IconButtonProps, IconButtonSize }
