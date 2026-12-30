"use client"

import XmarkIcon from "@healing-icons/react/outline/xmark"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

// Close button theo Figma 2763:420129 (docs/mapping/close-button.md).
// Nút X đóng Dialog, Drawer, Toast, Alert, Popover. Màu, viền, focus dùng chung buttonVariants (base là tertiary,
// overlay và overlay-light như Button); khung riêng vì thang size dài hơn Icon button (5xs 16 đến xl 48) và icon xl là 24.

const LABELS = {
  close: "Close",
  remove: (name?: string) => (name ? `Remove ${name}` : "Remove"),
}

type CloseButtonSize = "5xs" | "4xs" | "3xs" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl"
type CloseButtonVariant = "base" | "dark-background" | "overlay" | "overlay-light"

// Cạnh, padding, bo góc, icon theo Figma: 16 20 24 28 32 36 40 44 48; icon 12 (5xs, 4xs), 16 (3xs đến xs), 20 (sm đến lg), 24 (xl).
// Bo góc dùng token của nút (--button-radius-*) để mode ultra-rounded đổi được như Button.
const SIZE: Record<CloseButtonSize, string> = {
  "5xs": "size-4 p-xxs rounded-(--button-radius-xs) [&_svg]:size-3",
  "4xs": "size-5 p-xs rounded-(--button-radius-xs) [&_svg]:size-3",
  "3xs": "size-6 p-xs rounded-(--button-radius-sm) [&_svg]:size-4",
  "2xs": "size-7 p-sm rounded-(--button-radius-sm) [&_svg]:size-4",
  xs: "size-8 p-md rounded-(--button-radius-md) [&_svg]:size-4",
  sm: "size-9 p-md rounded-(--button-radius-md) [&_svg]:size-5",
  md: "size-10 p-lg rounded-(--button-radius-lg) [&_svg]:size-5",
  lg: "size-11 p-xl rounded-(--button-radius-xl) [&_svg]:size-5",
  xl: "size-12 p-xl rounded-(--button-radius-xl) [&_svg]:size-6",
}

const VARIANT: Record<CloseButtonVariant, string> = {
  // Icon fg-quaternary, hover fg-quaternary_hover; nền như Button tertiary.
  base: cn(
    buttonVariants({ hierarchy: "tertiary", size: null }),
    "text-fg-quaternary hover:text-fg-quaternary-hover active:text-fg-quaternary-hover"
  ),
  // Trên nền đậm: trong suốt, icon trắng mờ 70%; hover nền overlay-ghost (không đổi theo giao diện), viền gradient overlay, icon rõ hẳn.
  "dark-background": cn(
    buttonVariants({ hierarchy: "overlay-ghost", size: null }),
    "hover:bg-overlay-ghost-hover hover:backdrop-blur-none focus-visible:bg-overlay-ghost-hover focus-visible:backdrop-blur-none active:bg-overlay-ghost-hover active:backdrop-blur-none",
    "text-fg-white [&_svg]:opacity-70 hover:[&_svg]:opacity-100 focus-visible:[&_svg]:opacity-100 forced-colors:[&_svg]:opacity-100"
  ),
  overlay: buttonVariants({ hierarchy: "overlay", size: null }),
  "overlay-light": buttonVariants({ hierarchy: "overlay-light", size: null }),
}

type CloseButtonProps = Omit<ButtonRootProps, "children"> & {
  /** 5xs 16 px đến xl 48 px. Mặc định md (40 px) như Figma gợi ý. */
  size?: CloseButtonSize
  /** base (nền sáng) · dark-background (nền đậm) · overlay (trên ảnh) · overlay-light (trên ảnh sáng). */
  variant?: CloseButtonVariant
  /** close (mặc định): đóng, đọc là "Close" · remove: gỡ một mục khỏi danh sách, đọc là "Remove" kèm target. */
  action?: "close" | "remove"
  /** Tên mục bị gỡ (action="remove"), ví dụ "Design": đọc là "Remove Design". */
  target?: string
  /** Tên đọc của nút, thay cho tên lấy theo action. */
  accessibleLabel?: string
}

function CloseButton({
  className,
  size = "md",
  variant = "base",
  action = "close",
  target,
  accessibleLabel,
  ...props
}: CloseButtonProps) {
  const labels = useLabels("close-button", LABELS)
  return (
    <ButtonRoot
      data-slot="close-button"
      data-size={size}
      data-variant={variant}
      aria-label={accessibleLabel ?? (action === "remove" ? labels.remove(target) : labels.close)}
      className={cn(VARIANT[variant], SIZE[size], className)}
      {...props}
    >
      <XmarkIcon aria-hidden="true" />
    </ButtonRoot>
  )
}

export { CloseButton }
export type { CloseButtonProps, CloseButtonSize, CloseButtonVariant }
