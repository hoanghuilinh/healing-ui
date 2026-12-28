"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"

// Không có set Figma: khung dùng chung hình Popover (bo radius-xl, viền border-secondary, bg-primary,
// shadow-lg, đệm 16, rộng 320). Khung shadcn Hover Card (Base UI Preview Card). Bảng ánh xạ: docs/mapping/hover-card.md.

/** Thẻ xem trước khi rê chuột hoặc focus vào liên kết (hồ sơ, trang). Chỉ để xem: không đặt thao tác bắt buộc bên trong. */
function HoverCard(props: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

/** Liên kết mở thẻ (thẻ a). Chờ 600 ms khi rê chuột, đóng sau 300 ms khi rời (delay, closeDelay). */
function HoverCardTrigger(props: PreviewCardPrimitive.Trigger.Props) {
  return <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
}

type HoverCardContentProps = PreviewCardPrimitive.Popup.Props &
  Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  ...props
}: HoverCardContentProps) {
  const dir = usePortalDir()
  return (
    <PreviewCardPrimitive.Portal dir={dir} data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="isolate z-50 print:hidden"
      >
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          className={cn(
            "flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-lg rounded-xl border border-secondary bg-primary p-2xl text-sm text-primary shadow-lg outline-none",
            "origin-(--transform-origin) transition-[opacity,scale] duration-150 motion-reduce:transition-none",
            "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardContent, HoverCardTrigger }
export type { HoverCardContentProps }
