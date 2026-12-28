"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cva, type VariantProps } from "class-variance-authority"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { Kbd } from "@/registry/healing/ui/kbd"

// Tooltip theo Figma Tooltip 1052:489 (docs/mapping/tooltip.md).
// Khung shadcn (Base UI Tooltip): Provider, Root, Trigger, Content (Portal + Positioner + Popup + Arrow).
// Thêm theo Figma: variant (style neutral · stroke · overlay), arrow (boolean, cạnh theo side), description, shortcut.

/** Bọc vùng có nhiều tooltip: rê từ tooltip này sang tooltip khác hiện ngay, không chờ lại. Mặc định chờ 500 ms. */
function TooltipProvider({ delay = 500, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />
}

function Tooltip(props: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

/** Phần tử rê chuột hoặc focus để hiện tooltip. Chờ 500 ms khi rê chuột (Figma); focus bằng bàn phím hiện ngay. */
function TooltipTrigger({ delay = 500, ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" delay={delay} {...props} />
}

const tooltipContentVariants = cva(
  [
    "flex w-fit max-w-[min(20rem,calc(100vw-2rem))] flex-col gap-xxs rounded-md px-xl py-md text-xs font-semibold outline-none",
    "origin-(--transform-origin) transition-[opacity,scale] duration-100 motion-reduce:transition-none",
    "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
    "data-instant:transition-none",
  ],
  {
    variants: {
      variant: {
        // Nền đảo theo mode: tối ở Light, sáng ở Dark.
        neutral: "bg-inverse-solid text-primary-on-inverse shadow-lg [--tooltip-arrow:var(--color-bg-inverse-solid)]",
        // Cùng họ Popover: nền bg-primary, viền trong 1 px border-secondary.
        stroke:
          "bg-primary text-primary shadow-lg inset-ring inset-ring-(--color-border-secondary) [--tooltip-arrow:var(--color-bg-primary)]",
        // Trên ảnh, video: nền đen 60% + blur, chữ trắng, không bóng.
        overlay: "bg-overlay-control text-white backdrop-blur-lg [--tooltip-arrow:var(--color-bg-overlay-control)]",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
)

type TooltipVariant = NonNullable<VariantProps<typeof tooltipContentVariants>["variant"]>

// Mũi tên: tam giác 12 × 6 px (Figma lớp Arrow), đỉnh chỉ vào trigger. Vẽ cho popup nằm trên trigger rồi xoay theo side.
const ARROW = [
  // Tương phản cao: mũi tên tô đặc theo màu viền khung.
  "absolute h-1.5 w-3 text-(--tooltip-arrow) forced-colors:text-[CanvasText]",
  "data-[side=top]:-bottom-1.5",
  "data-[side=bottom]:-top-1.5 data-[side=bottom]:rotate-180",
  "data-[side=left]:-right-[9px] data-[side=left]:-rotate-90",
  "data-[side=inline-start]:-end-[9px] data-[side=inline-start]:-rotate-90 rtl:data-[side=inline-start]:rotate-90",
  "data-[side=right]:-left-[9px] data-[side=right]:rotate-90",
  "data-[side=inline-end]:-start-[9px] data-[side=inline-end]:rotate-90 rtl:data-[side=inline-end]:-rotate-90",
]

function TooltipArrow({ variant }: { variant: TooltipVariant }) {
  return (
    <TooltipPrimitive.Arrow data-slot="tooltip-arrow" className={cn(ARROW)}>
      <svg viewBox="0 0 12 6" className="block size-full overflow-visible" aria-hidden="true">
        {variant === "stroke" ? (
          <>
            {/* Che đoạn viền khung dưới mũi tên rồi kẻ hai cạnh xiên bằng border-secondary. */}
            <path d="M0 -1H12V0L6 6L0 0Z" fill="currentColor" />
            <path d="M0 0L6 6L12 0" fill="none" stroke="var(--color-border-secondary)" strokeWidth="1" />
          </>
        ) : (
          <path d="M0 0H12L6 6Z" fill="currentColor" />
        )}
      </svg>
    </TooltipPrimitive.Arrow>
  )
}

type TooltipContentProps = Omit<TooltipPrimitive.Popup.Props, "className"> &
  Pick<TooltipPrimitive.Portal.Props, "container"> &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & {
    className?: string
    /** neutral (mặc định): nền đảo theo mode · stroke: nền sáng có viền · overlay: trên ảnh, video (Figma style). */
    variant?: TooltipVariant
    /** Mũi tên chỉ vào trigger (Figma arrow). Cạnh do side quyết định, góc do align (start, end). Mặc định false. */
    arrow?: boolean
    /** Dòng mô tả dưới nhãn (Figma supportingText). Có mô tả thì khung rộng 320 px, padding 12 px. */
    description?: React.ReactNode
    /** Phím tắt sau nhãn, ví dụ "⌘K" (Figma showShortcut, shortcut). Trigger nên có aria-keyshortcuts. */
    shortcut?: React.ReactNode
  }

/** Khung tooltip: nhãn Text xs Semibold; cao 32 px một dòng, rộng theo chữ tới 320 px rồi xuống dòng. */
function TooltipContent({
  className,
  variant = "neutral",
  arrow = false,
  description,
  shortcut,
  side = "top",
  sideOffset,
  align = "center",
  alignOffset = 0,
  container,
  children,
  ...props
}: TooltipContentProps) {
  const dir = usePortalDir()
  const content =
    shortcut != null ? (
      <span data-slot="tooltip-label" className="flex items-center gap-md">
        <span className="min-w-0 flex-1">{asWritten(children)}</span>
        {/* Chip Figma: cao 18, viền 1 px cùng màu chữ, padding 4; -1 px trên dưới để dòng nhãn giữ cao 16 như Figma. */}
        <Kbd
          data-slot="tooltip-shortcut"
          className="-my-px h-4.5 min-w-0 gap-0 border border-current px-xs font-medium text-current inset-ring-0"
        >
          {shortcut}
        </Kbd>
      </span>
    ) : (
      asWritten(children)
    )
  return (
    <TooltipPrimitive.Portal dir={dir} container={container}>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset ?? (arrow ? 10 : 4)}
        className="isolate z-50 print:hidden"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          data-variant={variant}
          role="tooltip"
          className={cn(tooltipContentVariants({ variant }), description != null && "w-80 py-xl", className)}
          {...props}
        >
          {content}
          {description != null ? (
            <span
              data-slot="tooltip-description"
              className={cn("font-medium", variant === "stroke" && "text-tertiary")}
            >
              {asWritten(description)}
            </span>
          ) : null}
          {arrow ? <TooltipArrow variant={variant} /> : null}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, tooltipContentVariants }
export type { TooltipContentProps, TooltipVariant }
