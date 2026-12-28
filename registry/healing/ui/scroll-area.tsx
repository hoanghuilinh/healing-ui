"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"

import { usePrintScroll } from "@/registry/healing/lib/print-scroll"
import { cn } from "@/registry/healing/lib/utils"

// Scroll area theo Figma 13845:91743 (docs/mapping/scroll-area.md).
// Base UI ScrollArea như shadcn: vùng cuộn tự vẽ thanh cuộn, viewport tự có tabindex 0 khi tràn (cuộn bằng phím).
// Rãnh rộng 12, 16, 20 (size sm, md, lg), đệm 8 hai đầu, viền border-secondary phía nội dung; variant default nền bg-primary,
// lighter nền bg-secondary. Thanh kéo 4 px màu utility-neutral-500 (đạt 3:1 với rãnh), hover 600.

type ScrollAreaSize = "sm" | "md" | "lg"
type ScrollAreaVariant = "default" | "lighter"

const ScrollAreaContext = React.createContext<{ size: ScrollAreaSize; variant: ScrollAreaVariant }>({
  size: "sm",
  variant: "default",
})

type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  /** Bề dày rãnh: sm 12, md 16, lg 20 px. Mặc định sm. */
  size?: ScrollAreaSize
  /** default: rãnh bg-primary. lighter: rãnh bg-secondary. */
  variant?: ScrollAreaVariant
  /** Hướng cuộn có thanh: vertical (mặc định), horizontal, both. */
  orientation?: "vertical" | "horizontal" | "both"
  /** Tên vùng cuộn cho trình đọc màn hình (viewport nhận focus khi tràn). */
  "aria-label"?: string
}

const GUTTER: Record<ScrollAreaSize, { v: string; h: string }> = {
  sm: { v: "[--scroll-gutter-y:--spacing(3)]", h: "[--scroll-gutter-x:--spacing(3)]" },
  md: { v: "[--scroll-gutter-y:--spacing(4)]", h: "[--scroll-gutter-x:--spacing(4)]" },
  lg: { v: "[--scroll-gutter-y:--spacing(5)]", h: "[--scroll-gutter-x:--spacing(5)]" },
}

function ScrollArea({
  className,
  children,
  size = "sm",
  variant = "default",
  orientation = "vertical",
  "aria-label": ariaLabel,
  ...props
}: ScrollAreaProps) {
  const value = React.useMemo(() => ({ size, variant }), [size, variant])
  const viewport = React.useRef<HTMLDivElement>(null)
  usePrintScroll(viewport)
  return (
    <ScrollAreaContext.Provider value={value}>
      <ScrollAreaPrimitive.Root
        data-slot="scroll-area"
        className={cn(
          "group/scroll-area relative print-frame flex min-h-0 overflow-hidden print:overflow-clip",
          // Vòng focus của vùng cuộn: vẽ ở khung, phía trong, đè lên cả rãnh (khung cắt phần tràn ra ngoài).
          "after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-[inherit]",
          "has-[>[data-slot=scroll-area-viewport]:focus-visible]:after:inset-ring-2 has-[>[data-slot=scroll-area-viewport]:focus-visible]:after:inset-ring-(--color-focus-ring)",
          className
        )}
        {...props}
      >
        <ScrollAreaPrimitive.Viewport
          ref={viewport}
          data-slot="scroll-area-viewport"
          aria-label={ariaLabel}
          role={ariaLabel ? "region" : undefined}
          className={cn(
            "print-frame-body size-full overscroll-contain rounded-[inherit] outline-none",
            // Base UI ẩn thanh cuộn của máy bằng một thẻ <style>, chính sách bảo mật chặt (CSP) chặn thẻ đó. ::-webkit-scrollbar chỉ
            // dành cho Safari trước 18.2: có nó thì mỗi bước cuộn WebKit tính lại kiểu của cả nội dung bên trong.
            "[scrollbar-width:none] not-supports-[scrollbar-width:none]:[&::-webkit-scrollbar]:hidden",
            // Rãnh đè lên mép vùng cuộn (Base UI đặt absolute): chừa chỗ để nội dung không nằm dưới rãnh. scroll-gutter (tokens)
            // chừa ngay từ HTML của máy chủ; hai class sau cho trình duyệt chưa có animation-timeline.
            "scroll-gutter",
            orientation !== "horizontal" && [GUTTER[size].v, "group-data-has-overflow-y/scroll-area:pe-(--scroll-gutter-y)"],
            orientation !== "vertical" && [GUTTER[size].h, "group-data-has-overflow-x/scroll-area:pb-(--scroll-gutter-x)"]
          )}
        >
          {children}
        </ScrollAreaPrimitive.Viewport>
        {orientation !== "horizontal" ? <ScrollBar orientation="vertical" /> : null}
        {orientation !== "vertical" ? <ScrollBar orientation="horizontal" /> : null}
        <ScrollAreaPrimitive.Corner data-slot="scroll-area-corner" />
      </ScrollAreaPrimitive.Root>
    </ScrollAreaContext.Provider>
  )
}

const TRACK: Record<ScrollAreaSize, { v: string; h: string }> = {
  sm: { v: "w-3", h: "h-3" },
  md: { v: "w-4", h: "h-4" },
  lg: { v: "w-5", h: "h-5" },
}

function ScrollBar({ className, orientation = "vertical", ...props }: ScrollAreaPrimitive.Scrollbar.Props) {
  const { size, variant } = React.useContext(ScrollAreaContext)
  const vertical = orientation === "vertical"
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      // Trong Drawer: kéo thanh cuộn là cuộn, không phải kéo ngăn.
      data-base-ui-swipe-ignore=""
      data-size={size}
      orientation={orientation}
      className={cn(
        // Viền border-secondary vẽ phía trong (Figma stroke inside) để thanh kéo 4 px nằm đúng giữa rãnh; đệm 8 hai đầu rãnh.
        "flex touch-none select-none print:hidden",
        variant === "default" ? "bg-primary" : "bg-secondary",
        vertical
          ? [
              "h-full justify-center py-md shadow-[inset_1px_0_0_var(--color-border-secondary)] forced-colors:border-s",
              "rtl:shadow-[inset_-1px_0_0_var(--color-border-secondary)]",
              TRACK[size].v,
            ]
          : ["w-full flex-col justify-center px-md shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t", TRACK[size].h],
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative shrink-0 rounded-full bg-utility-neutral-500 transition-colors hover:bg-utility-neutral-600 forced-colors:bg-[CanvasText] forced-colors:hover:bg-[Highlight]",
          // Vùng bấm thanh kéo phủ cả bề dày rãnh.
          "before:absolute before:top-1/2 before:[left:50%] before:size-full before:min-h-6 before:min-w-6 before:-translate-1/2 before:content-['']",
          vertical ? "w-1" : "h-1"
        )}
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
export type { ScrollAreaProps, ScrollAreaSize, ScrollAreaVariant }
