"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import {
  VISIBLE_CENTER,
  VISIBLE_MAX_HEIGHT,
} from "@/registry/healing/lib/visible-area"
import {
  ColorPicker,
  type ColorPickerProps,
} from "@/registry/healing/ui/color-picker"
import { DialogOverlay, DialogViewport } from "@/registry/healing/ui/dialog"

// Color picker modal theo Figma 12427:142023 (docs/mapping/color-picker.md):
// ColorPicker variant palette trong hộp thoại, giữa màn hình, cách mép 16 ở mobile.
// A11y (Figma): role=dialog, aria-modal; mở thì focus vào ô màu đang chọn, Esc đóng và trả focus về nút mở;
// nút Close chỉ hiện khi focus bằng bàn phím (Figma không có nút đóng).

const LABELS = { title: "Choose a color", close: "Close" }

type ColorPickerModalProps = Omit<ColorPickerProps, "bare" | "title"> & {
  /** Nút mở, ví dụ <Button>. Không có thì điều khiển bằng open. */
  trigger?: React.ReactElement
  /** Tên hộp thoại (trình đọc màn hình). Mặc định "Choose a color". */
  title?: string
  /** Chữ nút đóng (chỉ hiện khi focus bằng bàn phím). Mặc định "Close". */
  closeLabel?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/** Hộp thoại chọn màu đầy đủ (Figma Color picker modal). */
function ColorPickerModal({
  trigger,
  title,
  closeLabel,
  open,
  defaultOpen,
  onOpenChange,
  variant = "palette",
  className,
  ...pickerProps
}: ColorPickerModalProps) {
  const dir = usePortalDir()
  const labels = useLabels("color-picker-modal", LABELS)
  const popupRef = React.useRef<HTMLDivElement>(null)
  return (
    <DialogPrimitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => onOpenChange?.(next)}
    >
      {trigger ? (
        <DialogPrimitive.Trigger
          data-slot="color-picker-modal-trigger"
          render={trigger}
        />
      ) : null}
      <DialogPrimitive.Portal dir={dir}>
        <DialogOverlay />
        <DialogViewport>
          <DialogPrimitive.Popup
            ref={popupRef}
            data-slot="color-picker-modal"
            initialFocus={() =>
              popupRef.current?.querySelector<HTMLElement>(
                "[role=gridcell] [tabindex='0']"
              ) ?? true
            }
            className={cn(
              "fixed left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl shadow-xl outline-none print:hidden",
              VISIBLE_CENTER,
              VISIBLE_MAX_HEIGHT,
              "transition-[opacity,scale] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <DialogPrimitive.Title className="sr-only">
              {title ?? labels.title}
            </DialogPrimitive.Title>
            <ColorPicker variant={variant} {...pickerProps} />
            <DialogPrimitive.Close className="absolute end-md top-md z-3 rounded-md bg-primary px-lg py-sm text-sm font-semibold text-secondary shadow-md outline-none not-focus-visible:sr-only focus-visible:shadow-focus-ring">
              {closeLabel ?? labels.close}
            </DialogPrimitive.Close>
          </DialogPrimitive.Popup>
        </DialogViewport>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { ColorPickerModal }
export type { ColorPickerModalProps }
