"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { XmarkIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"

// Popover theo Figma Popover 15676:183 (docs/mapping/popover.md, Claude tự duyệt theo CLAUDE.md A13 ngày 16/12/2026).
// Khung shadcn (Base UI Popover): Root, Trigger, Content (Portal + Positioner + Popup), Title, Description.
// Thêm theo Figma: PopoverHeader (tiêu đề + nút đóng cùng hàng), PopoverClose, PopoverFooter, prop arrow.

function Popover(props: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger(props: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

// Mũi tên: hình vuông 12 px xoay 45°, tâm nằm trên mép khung; viền border-secondary ở hai cạnh ngoài,
// nền bg-primary che đoạn viền của khung (Figma lớp Arrow cover).
const ARROW = [
  "absolute size-3 rotate-45 border-secondary bg-primary",
  "data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l",
  "data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b",
  "data-[side=left]:-right-1.5 data-[side=left]:border-t data-[side=left]:border-r",
  "data-[side=right]:-left-1.5 data-[side=right]:border-b data-[side=right]:border-l",
  "data-[side=inline-end]:-left-1.5 data-[side=inline-end]:border-b data-[side=inline-end]:border-l",
  "data-[side=inline-start]:-right-1.5 data-[side=inline-start]:border-t data-[side=inline-start]:border-r",
]

type PopoverContentProps = PopoverPrimitive.Popup.Props &
  Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & {
    /** Mũi tên chỉ về nút mở (Figma arrow). Cạnh nào do side quyết định. Mặc định false. */
    arrow?: boolean
  }

/** Khung nổi: rộng 320, padding 12, các phần cách 10 px; nền bg-primary, viền border-secondary, shadow-lg. */
function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset,
  arrow = false,
  children,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset ?? (arrow ? 12 : 8)}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "relative flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-lg rounded-xl border border-secondary bg-primary p-xl text-sm text-primary shadow-lg outline-none",
            "origin-(--transform-origin) transition-[opacity,scale] duration-150 motion-reduce:transition-none",
            "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            className
          )}
          {...props}
        >
          {children}
          {arrow ? <PopoverPrimitive.Arrow data-slot="popover-arrow" className={cn(ARROW)} /> : null}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

/** Hàng đầu: PopoverTitle và (tuỳ chọn) PopoverClose, canh giữa theo chiều dọc. */
function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="popover-header" className={cn("flex items-center gap-md", className)} {...props} />
}

/** Tiêu đề: Text sm Semibold text-primary; là tên của khung (aria-labelledby). */
function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("min-w-0 flex-1 text-sm font-semibold text-primary", className)}
      {...props}
    />
  )
}

/** Mô tả: Text sm text-tertiary; nối aria-describedby. */
function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("text-sm text-tertiary", className)}
      {...props}
    />
  )
}

type PopoverCloseProps = PopoverPrimitive.Close.Props & {
  /** Tên đọc khi không có children (nút X). Mặc định "Close". */
  accessibleLabel?: string
}

/**
 * Đóng khung. Không có children và không có render: nút X 24 px (Figma Close button 3xs, style base).
 * Có render (ví dụ Button Cancel ở chân): đóng bằng nút đó.
 */
function PopoverClose({ className, children, render, accessibleLabel = "Close", ...props }: PopoverCloseProps) {
  if (children != null || render != null) {
    return <PopoverPrimitive.Close data-slot="popover-close" className={className} render={render} {...props}>{children}</PopoverPrimitive.Close>
  }
  return (
    <PopoverPrimitive.Close
      data-slot="popover-close"
      aria-label={accessibleLabel}
      className={cn(
        "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-(--button-radius-sm) p-xs text-fg-quaternary outline-none",
        "transition-[background-color,color,box-shadow] duration-100 motion-reduce:transition-none",
        "hover:bg-primary-hover hover:text-fg-quaternary-hover focus-visible:bg-primary focus-visible:shadow-focus-ring",
        "disabled:opacity-50 [&_svg]:size-4",
        className
      )}
      {...props}
    >
      <XmarkIcon aria-hidden="true" />
    </PopoverPrimitive.Close>
  )
}

/** Chân: các nút canh phải, cách 8 px; nút chính đặt cuối (Figma footer, slot actions). */
function PopoverFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="popover-footer" className={cn("flex items-center justify-end gap-md", className)} {...props} />
}

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
export type { PopoverCloseProps, PopoverContentProps }
