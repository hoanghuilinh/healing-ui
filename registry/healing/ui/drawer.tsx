"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"

import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Figma: Drawer 17022:6965, Drawer header 13951:5846, Drawer footer 13951:5884 (docs/mapping/drawer.md, Claude tự duyệt theo A13).
// Hành vi: Base UI Drawer (Dialog có vuốt để đóng): khoá focus, Esc đóng, bấm nền đóng, trả focus về nút mở.
// Hình: default dính cạnh, viền trong border-secondary_alt, shadow-xl; floating cách mép 8, bo 16.

type DrawerSide = "right" | "left" | "bottom" | "top"
type DrawerSize = "sm" | "md" | "lg"
type DrawerType = "default" | "floating"

const SWIPE: Record<DrawerSide, "right" | "left" | "down" | "up"> = { right: "right", left: "left", bottom: "down", top: "up" }

const SideContext = React.createContext<DrawerSide>("right")

type DrawerProps = Omit<DrawerPrimitive.Root.Props, "swipeDirection"> & {
  /** Cạnh trượt ra: right (mặc định, như Figma) · left · bottom · top. Vuốt về phía cạnh này để đóng. */
  side?: DrawerSide
}

function Drawer({ side = "right", ...props }: DrawerProps) {
  return (
    <SideContext.Provider value={side}>
      <DrawerPrimitive.Root data-slot="drawer" swipeDirection={SWIPE[side]} {...props} />
    </SideContext.Provider>
  )
}

function DrawerTrigger(props: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

type DrawerCloseProps = DrawerPrimitive.Close.Props & {
  /** Tên đọc khi không có children (nút X). Mặc định "Close". */
  accessibleLabel?: string
}

/** Đóng ngăn kéo. Không có children và render: Close button 3xs. Có render (Button Huỷ ở chân): đóng bằng nút đó. */
function DrawerClose({ className, children, render, accessibleLabel = "Close", ...props }: DrawerCloseProps) {
  if (children != null || render != null) {
    return (
      <DrawerPrimitive.Close data-slot="drawer-close" className={className} render={render} {...props}>
        {children}
      </DrawerPrimitive.Close>
    )
  }
  return (
    <DrawerPrimitive.Close
      data-slot="drawer-close"
      render={<CloseButton size="3xs" accessibleLabel={accessibleLabel} className={className} />}
      {...props}
    />
  )
}

// Rộng theo Figma: sm 384 (width-sm), md 448 (width-md), lg 576 (width-xl); màn hẹp chừa 24 để thấy nền.
const WIDTH: Record<DrawerSize, string> = {
  sm: "w-(--width-sm)",
  md: "w-(--width-md)",
  lg: "w-(--width-xl)",
}

const PLACE: Record<DrawerSide, { viewport: string; popup: string; hidden: string; swipe: string }> = {
  right: {
    viewport: "justify-end",
    popup: "h-full max-w-[calc(100vw-24px)]",
    hidden: "data-starting-style:translate-x-[calc(100%+8px)] data-ending-style:translate-x-[calc(100%+8px)]",
    swipe: "translate-x-[var(--drawer-swipe-movement-x,0px)]",
  },
  left: {
    viewport: "justify-start",
    popup: "h-full max-w-[calc(100vw-24px)]",
    hidden: "data-starting-style:-translate-x-[calc(100%+8px)] data-ending-style:-translate-x-[calc(100%+8px)]",
    swipe: "translate-x-[var(--drawer-swipe-movement-x,0px)]",
  },
  bottom: {
    viewport: "items-end",
    popup: "max-h-[calc(100dvh-24px)] w-full",
    hidden: "data-starting-style:translate-y-[calc(100%+8px)] data-ending-style:translate-y-[calc(100%+8px)]",
    swipe: "translate-y-[var(--drawer-swipe-movement-y,0px)]",
  },
  top: {
    viewport: "items-start",
    popup: "max-h-[calc(100dvh-24px)] w-full",
    hidden: "data-starting-style:-translate-y-[calc(100%+8px)] data-ending-style:-translate-y-[calc(100%+8px)]",
    swipe: "translate-y-[var(--drawer-swipe-movement-y,0px)]",
  },
}

// default: dính cạnh, viền phía trong; floating: cách mép 8, bo 16, viền quanh.
const EDGE: Record<DrawerSide, string> = {
  right: "border-l",
  left: "border-r",
  bottom: "border-t rounded-t-2xl",
  top: "border-b rounded-b-2xl",
}

type DrawerContentProps = DrawerPrimitive.Popup.Props & {
  /** Rộng khi ở cạnh trái, phải: sm 384 · md 448 (mặc định) · lg 576. */
  size?: DrawerSize
  /** default (dính cạnh, mặc định) · floating (cách mép 8, bo 16; hợp app nền xám, dashboard). */
  type?: DrawerType
  /** Nút X góc trên phải (Figma showClose). Mặc định true. */
  showCloseButton?: boolean
  /** Tên đọc của nút X. Mặc định "Close". */
  closeLabel?: string
}

function DrawerContent({
  className,
  children,
  size = "md",
  type = "default",
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: DrawerContentProps) {
  const side = React.useContext(SideContext)
  const p = PLACE[side]
  const horizontal = side === "left" || side === "right"
  return (
    <DrawerPrimitive.Portal data-slot="drawer-portal">
      <DrawerPrimitive.Backdrop
        data-slot="drawer-overlay"
        className={cn(
          "fixed inset-0 z-50 bg-overlay/70 backdrop-blur-md opacity-[calc(1-var(--drawer-swipe-progress,0))]",
          "transition-opacity duration-300 ease-out motion-reduce:transition-none data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0",
        )}
      />
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        className={cn("fixed inset-0 z-50 flex", p.viewport, type === "floating" && "p-md")}
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-content"
          data-side={side}
          data-type={type}
          data-size={size}
          className={cn(
            "relative flex flex-col overflow-hidden border-(--color-border-secondary-alt) bg-primary text-sm text-primary shadow-xl outline-none",
            "transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none data-swiping:duration-0 data-swiping:select-none",
            p.popup,
            p.swipe,
            p.hidden,
            horizontal && WIDTH[size],
            type === "floating" ? "rounded-2xl border" : EDGE[side],
            className,
          )}
          {...props}
        >
          {children}
          {showCloseButton ? (
            <DrawerClose accessibleLabel={closeLabel} className="absolute top-[calc(var(--spacing-3xl)+2px)] right-3xl" />
          ) : null}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  )
}

type DrawerHeaderProps = React.ComponentProps<"div"> & {
  /** Đường kẻ dưới (Figma showDivider). Mặc định true. */
  divider?: boolean
}

/** Phần đầu: DrawerTitle, DrawerDescription cách 4; padding 20, chừa phải cho nút X. Cao 68 (chỉ tiêu đề) hoặc 92. */
function DrawerHeader({ className, divider = true, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex shrink-0 flex-col gap-xs py-3xl pr-14 pl-3xl", divider && "border-b border-secondary", className)}
      {...props}
    />
  )
}

/** Tiêu đề là h2 (Figma: Text lg Medium), Drawer nối aria-labelledby. */
function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return <DrawerPrimitive.Title data-slot="drawer-title" className={cn("text-lg font-medium text-primary", className)} {...props} />
}

function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
  return <DrawerPrimitive.Description data-slot="drawer-description" className={cn("text-sm text-tertiary", className)} {...props} />
}

/**
 * Nội dung giữa (Figma slot content): lề 24 (16 dưới 768 px), các khối cách 24, cuộn khi dài.
 * Chọn được chữ bằng chuột mà không kéo đóng ngăn (Base UI Drawer.Content).
 */
function DrawerBody({ className, ...props }: DrawerPrimitive.Content.Props) {
  return (
    <DrawerPrimitive.Content
      data-slot="drawer-body"
      className={cn("flex min-h-0 flex-1 flex-col gap-4xl overflow-y-auto overscroll-contain p-2xl tablet:p-4xl", className)}
      {...props}
    />
  )
}

type DrawerFooterProps = React.ComponentProps<"div"> & {
  /** stretch: nút chia đều bề ngang (mặc định, Figma stretch) · end: nút ôm chữ canh phải (Figma basic). */
  layout?: "stretch" | "end"
}

/** Chân: 1 đến 3 Button md, nút chính đặt cuối; padding 20, nút cách 16, đường kẻ trên. */
function DrawerFooter({ className, layout = "stretch", ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      data-layout={layout}
      className={cn(
        "flex shrink-0 gap-2xl border-t border-secondary p-3xl",
        layout === "stretch" ? "*:flex-1" : "justify-end",
        className,
      )}
      {...props}
    />
  )
}

export { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerBody, DrawerFooter, DrawerClose }
export type { DrawerProps, DrawerContentProps, DrawerHeaderProps, DrawerFooterProps, DrawerCloseProps, DrawerSide, DrawerSize, DrawerType }
