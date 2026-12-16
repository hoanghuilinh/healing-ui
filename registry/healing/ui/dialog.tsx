"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Dialog theo Figma Dialog 15547:11590, Base dialog 18924:12587, Dialog header 13966:13708, Dialog footer 13966:13772
// (docs/mapping/dialog.md, Claude tự duyệt theo A13, 16/12/2026). Khung shadcn (Base UI Dialog).
// Hình Figma: lớp phủ bg-overlay mờ 70% (lớp con opacity 70 trong Figma), blur 8; khung kính alpha-white-50 blur 20, padding 4, bo 20; bên trong bo 16, nền bg-primary.
// Header, footer có đường kẻ border-secondary, padding 16 × 20; nút X là Close button 3xs cách góc 16.

type DialogSize = "sm" | "md" | "lg" | "xl"

function Dialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

type DialogCloseProps = DialogPrimitive.Close.Props & {
  /** Tên đọc khi không có children (nút X). Mặc định "Close". */
  accessibleLabel?: string
}

/** Đóng hộp thoại. Không có children và render: CloseButton 3xs. Có render (Button Huỷ ở chân): đóng bằng nút đó. */
function DialogClose({ className, children, render, accessibleLabel = "Close", ...props }: DialogCloseProps) {
  if (children != null || render != null) {
    return <DialogPrimitive.Close data-slot="dialog-close" className={className} render={render} {...props}>{children}</DialogPrimitive.Close>
  }
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      render={<CloseButton size="3xs" accessibleLabel={accessibleLabel} className={className} />}
      {...props}
    />
  )
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay/70 backdrop-blur-md",
        "transition-opacity duration-150 motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

// Rộng theo Figma: width-sm 384, width-md 448, width-xl 576, width-3xl 768; màn hẹp thì cách mép 16.
const WIDTH: Record<DialogSize, string> = {
  sm: "w-(--width-sm)",
  md: "w-(--width-md)",
  lg: "w-(--width-xl)",
  xl: "w-(--width-3xl)",
}

type DialogContentProps = DialogPrimitive.Popup.Props & {
  /** sm 384 · md 448 · lg 576 · xl 768 px. Mặc định md (Figma: "thường dùng md"). */
  size?: DialogSize
  /** Nút X góc trên phải (Figma showClose). Mặc định true. */
  showCloseButton?: boolean
  /** Tên đọc của nút X. Mặc định "Close". */
  closeLabel?: string
}

function DialogContent({
  className,
  children,
  size = "md",
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-size={size}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 outline-none",
          "rounded-3xl bg-alpha-white-50 p-xs backdrop-blur-xl",
          "transition-[opacity,scale] duration-150 motion-reduce:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
          WIDTH[size],
          className
        )}
        {...props}
      >
        <div
          data-slot="dialog-container"
          className="relative flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl bg-primary text-sm text-primary"
        >
          {children}
          {showCloseButton ? <DialogClose accessibleLabel={closeLabel} className="absolute top-2xl right-2xl" /> : null}
        </div>
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

type DialogHeaderProps = React.ComponentProps<"div"> & {
  /** left: chữ căn trái (mặc định) · center: căn giữa. */
  alignment?: "left" | "center"
  /** Đường kẻ dưới header (Figma showDivider). Mặc định true. */
  divider?: boolean
  /** Icon nổi bật hoặc Avatar phía trên tiêu đề (Figma type), cách chữ 12. */
  icon?: React.ReactNode
}

/** Phần đầu: icon (tuỳ chọn), DialogTitle, DialogDescription cách nhau 2. Chừa phải 56 px cho nút X như Figma alignment inline. */
function DialogHeader({ className, alignment = "left", divider = true, icon, children, ...props }: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      data-alignment={alignment}
      className={cn(
        "flex shrink-0 flex-col gap-xxs py-2xl",
        alignment === "center" ? "items-center px-14 text-center" : "pr-14 pl-3xl",
        divider && "border-b border-secondary",
        className
      )}
      {...props}
    >
      {icon != null ? <div data-slot="dialog-icon" className="mb-lg flex">{icon}</div> : null}
      {children}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-md font-semibold text-primary", className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm text-tertiary", className)}
      {...props}
    />
  )
}

/** Nội dung giữa: padding 20 ngang như header, cuộn khi dài (header, footer đứng yên). */
function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn("min-h-0 flex-1 overflow-y-auto px-3xl py-2xl", className)}
      {...props}
    />
  )
}

type DialogFooterProps = React.ComponentProps<"div"> & {
  /** Đường kẻ trên footer (Figma showDivider). Mặc định true. */
  divider?: boolean
  /** horizontal: nút ôm chữ, canh phải (mặc định, Figma basic) · vertical: xếp dọc rộng hết, nút chính trên cùng (Figma stretch). */
  orientation?: "horizontal" | "vertical"
}

/** Chân: 1 đến 3 Button md, nút chính đặt cuối; padding 16 × 20, nút cách 12. Dưới 768 px (tablet) tự xếp dọc rộng hết. */
function DialogFooter({ className, divider = true, orientation = "horizontal", ...props }: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      data-orientation={orientation}
      className={cn(
        "flex shrink-0 flex-col-reverse gap-xl px-3xl py-2xl *:w-full",
        orientation === "horizontal" && "tablet:flex-row tablet:justify-end tablet:*:w-auto",
        divider && "border-t border-secondary",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogClose,
}
export type { DialogContentProps, DialogHeaderProps, DialogFooterProps, DialogCloseProps, DialogSize }
