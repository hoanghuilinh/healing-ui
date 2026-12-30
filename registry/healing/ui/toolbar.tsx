"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"

import {
  asWritten,
  InlineText,
  ONE_LINE,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Rich text editor toolbar (9291:557668: khe 2, nút Rich text editor icon 32 bo radius-sm, đường chia 12),
// Rich text editor floating toolbar (9291:557669: thẻ bo radius-xl, bg-primary, viền border-secondary, shadow-lg, đệm 6).
// Base UI Toolbar (APG Toolbar: một điểm Tab, phím mũi tên đi giữa các nút). shadcn không có.
// Bảng ánh xạ: docs/mapping/toolbar.md.

type ToolbarVariant = "plain" | "floating"

type ToolbarProps = ToolbarPrimitive.Root.Props & {
  /** plain: không khung (thanh định dạng trên ô soạn) · floating: thẻ nổi (khi bôi chọn chữ, thao tác hàng loạt). */
  variant?: ToolbarVariant
}

/** Thanh công cụ role="toolbar": Tab vào một lần, ← → (hoặc ↑ ↓ khi dọc) đi giữa các nút. Cần aria-label. */
function Toolbar({ variant = "plain", orientation = "horizontal", className, ...props }: ToolbarProps) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      data-variant={variant}
      orientation={orientation}
      className={cn(
        // Ngang: khung hẹp thì xuống dòng, không tràn trang.
        orientation === "vertical" ? "flex w-fit flex-col items-center gap-xxs" : "flex w-fit max-w-full flex-wrap items-center gap-xxs",
        variant === "floating" && "rounded-xl bg-primary p-sm shadow-lg inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      {...props}
    />
  )
}

/** Nhóm nút liền nhau (khe 2). */
function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn("flex max-w-full flex-wrap items-center gap-xxs in-data-[orientation=vertical]:flex-col", className)}
      {...props}
    />
  )
}

/** Đường chia nhóm (Figma Divider wrapper 12 × 32: vạch 1 × 20 border-secondary). */
function ToolbarSeparator({ className, ...props }: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn(
        "shrink-0 bg-(--color-border-secondary)",
        "data-[orientation=vertical]:ms-[5px] data-[orientation=vertical]:me-sm data-[orientation=vertical]:h-5 data-[orientation=vertical]:w-px",
        "data-[orientation=horizontal]:mt-[5px] data-[orientation=horizontal]:mb-sm data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-5",
        className
      )}
      {...props}
    />
  )
}

const PRESSED = [
  "data-pressed:bg-active data-pressed:text-primary data-pressed:hover:bg-secondary-hover data-pressed:forced-highlight",
  "[&_[data-slot=toolbar-icon]]:text-fg-quaternary hover:[&_[data-slot=toolbar-icon]]:text-fg-quaternary-hover",
  "data-pressed:[&_[data-slot=toolbar-icon]]:text-fg-secondary",
].join(" ")

type ToolbarButtonProps = Omit<ToolbarPrimitive.Button.Props, "children"> & {
  /** Nút chỉ có icon (Figma Rich text editor icon): vuông 32, icon 20. Cần accessibleLabel. */
  icon?: React.ReactNode
  /** Tên đọc của nút chỉ có icon; cũng là chữ tooltip. */
  accessibleLabel?: string
  /** Tooltip: true hiện accessibleLabel, chuỗi hiện chữ đó, false tắt. Mặc định true (khi có icon). */
  tooltip?: boolean | string
  /** Nút bật tắt (aria-pressed), ví dụ In đậm. Đặt pressed hoặc defaultPressed để bật chế độ này. */
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  children?: React.ReactNode
}

/** Nút trong Toolbar: chỉ icon (vuông 32) hoặc có chữ (cao 32); có pressed thì là nút bật tắt. */
function ToolbarButton({
  icon,
  accessibleLabel,
  tooltip = true,
  pressed,
  defaultPressed,
  onPressedChange,
  className,
  children,
  render,
  ...props
}: ToolbarButtonProps) {
  const iconOnly = icon !== undefined && children === undefined
  const isToggle = pressed !== undefined || defaultPressed !== undefined
  const button = (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      aria-label={iconOnly ? accessibleLabel : undefined}
      render={
        render ??
        (isToggle ? <TogglePrimitive pressed={pressed} defaultPressed={defaultPressed} onPressedChange={onPressedChange} /> : undefined)
      }
      className={cn(
        buttonVariants({ size: "xs", hierarchy: "tertiary" }),
        PRESSED,
        iconOnly ? "w-(--control-height-xs) rounded-(--button-radius-sm) p-sm [&_svg]:size-5" : "max-w-full",
        className
      )}
      {...props}
    >
      {icon !== undefined ? (
        <span data-slot="toolbar-icon" className="inline-flex" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children !== undefined ? <span className={cn(ONE_LINE, "px-xxs")} onPointerEnter={titleWhenCut}>{asWritten(children)}</span> : null}
    </ToolbarPrimitive.Button>
  )
  if (!iconOnly || tooltip === false) return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{tooltip === true ? accessibleLabel : tooltip}</TooltipContent>
    </Tooltip>
  )
}

/** Liên kết trong Toolbar (cùng điểm Tab, phím mũi tên). */
function ToolbarLink({ className, children, ...props }: ToolbarPrimitive.Link.Props) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn(buttonVariants({ size: "xs", hierarchy: "tertiary" }), "max-w-full", className)}
      {...props}
    >
      <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
    </ToolbarPrimitive.Link>
  )
}

export { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator }
export type { ToolbarButtonProps, ToolbarProps, ToolbarVariant }
