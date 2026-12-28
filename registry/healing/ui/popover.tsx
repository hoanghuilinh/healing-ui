"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Popover theo Figma Popover 15676:183 (docs/mapping/popover.md).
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
  // Phía theo hướng chữ: viết từ phải sang trái thì mũi tên là hình soi gương, nên xoay ngược lại.
  "data-[side=inline-end]:-start-1.5 data-[side=inline-end]:border-s data-[side=inline-end]:border-b rtl:data-[side=inline-end]:-rotate-45",
  "data-[side=inline-start]:-end-1.5 data-[side=inline-start]:border-e data-[side=inline-start]:border-t rtl:data-[side=inline-start]:-rotate-45",
]

type PopoverContentProps = PopoverPrimitive.Popup.Props &
  Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "positionMethod" | "sticky"> & {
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
  positionMethod,
  sticky,
  arrow = false,
  children,
  ...props
}: PopoverContentProps) {
  const dir = usePortalDir()
  return (
    <PopoverPrimitive.Portal dir={dir}>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset ?? (arrow ? 12 : 8)}
        positionMethod={positionMethod}
        sticky={sticky}
        className="isolate z-50 print:hidden"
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
  // Mô tả đặt trong header (thói quen từ shadcn) thì xuống hàng riêng dưới tiêu đề.
  return (
    <div
      data-slot="popover-header"
      className={cn(
        "flex flex-wrap items-center gap-x-md gap-y-lg *:data-[slot=popover-description]:order-last *:data-[slot=popover-description]:min-w-0 *:data-[slot=popover-description]:basis-full",
        className
      )}
      {...props}
    />
  )
}

/** Tiêu đề: Text sm Semibold text-primary; là tên của khung (aria-labelledby). */
function PopoverTitle({ className, children, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("min-w-0 flex-1 text-sm font-semibold text-primary", className)}
      {...props}
    >
      {asWritten(children)}
    </PopoverPrimitive.Title>
  )
}

/** Mô tả: Text sm text-tertiary; nối aria-describedby. */
function PopoverDescription({ className, children, ...props }: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("text-sm text-tertiary", className)}
      {...props}
    >
      {asWritten(children)}
    </PopoverPrimitive.Description>
  )
}

type PopoverCloseProps = PopoverPrimitive.Close.Props & {
  /** Tên đọc khi không có children (nút X). Mặc định "Close". */
  accessibleLabel?: string
}

/**
 * Đóng khung. Không có children và không có render: CloseButton 3xs (24 px, style base) như Figma.
 * Có render (ví dụ Button Cancel ở chân): đóng bằng nút đó.
 */
function PopoverClose({ className, children, render, accessibleLabel, ...props }: PopoverCloseProps) {
  if (children != null || render != null) {
    return <PopoverPrimitive.Close data-slot="popover-close" className={className} render={render} {...props}>{children}</PopoverPrimitive.Close>
  }
  return (
    <PopoverPrimitive.Close
      data-slot="popover-close"
      render={<CloseButton size="3xs" accessibleLabel={accessibleLabel} className={cn("shrink-0 self-start", className)} />}
      {...props}
    />
  )
}

/** Chân: các nút canh phải, cách 8 px; nút chính đặt cuối (Figma footer, slot actions). Chữ dài không vừa một hàng thì nút chính lên trên. */
function PopoverFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="popover-footer" className={cn("flex flex-wrap-reverse items-center justify-end gap-md", className)} {...props} />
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
