"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/registry/healing/lib/utils"

// Figma: Segmented control (18271:273), Segmented control item (15671:161). Bảng ánh xạ: docs/mapping/segmented-control.md.
// Hành vi là Base UI RadioGroup: role radiogroup, mỗi mục role radio (aria-checked), mũi tên đổi lựa chọn,
// Tab vào mục đang chọn. Rãnh: padding 2, cách 2, viền 1, bo --segmented-control-radius; mục bo radius-item.

type SegmentedControlSize = "xs" | "sm" | "md" | "lg"
type SegmentedControlType = "default" | "overlay" | "overlay-light"

const Ctx = React.createContext<{ size: SegmentedControlSize; type: SegmentedControlType }>({
  size: "xs",
  type: "default",
})

const TRACK: Record<SegmentedControlType, string> = {
  default: "bg-secondary border-secondary",
  overlay: "bg-overlay-control border-overlay backdrop-blur-lg",
  "overlay-light": "bg-overlay-control-light border-overlay backdrop-blur-lg",
}

// Cao mục 26, 30, 34, 38 (thanh 32 đến 44 như Button, Input cùng size). Chữ sm (lg: md); icon 16 (xs, sm), 20 (md, lg).
const ITEM_SIZE: Record<SegmentedControlSize, string> = {
  xs: "h-6.5 px-sm text-sm data-[icon-only]:w-6.5 [&_svg]:size-4",
  sm: "h-7.5 px-md text-sm data-[icon-only]:w-7.5 [&_svg]:size-4",
  md: "h-8.5 px-lg text-sm data-[icon-only]:w-8.5 [&_svg]:size-5",
  lg: "h-9.5 px-lg text-md data-[icon-only]:w-9.5 [&_svg]:size-5",
}

const ITEM_TYPE: Record<SegmentedControlType, string> = {
  default: cn(
    "text-quaternary [&_svg]:text-fg-quaternary hover:bg-primary-hover hover:text-secondary-hover",
    "data-checked:bg-primary data-checked:text-secondary data-checked:shadow-sm data-checked:inset-ring data-checked:inset-ring-(--color-border-secondary)",
    // Biến thể data-checked không cộng độ ưu tiên nên màu khi trỏ vào mục đang chọn phải ghi riêng.
    "data-checked:hover:bg-primary-hover data-checked:hover:text-secondary data-checked:[&_svg]:text-fg-secondary",
    "focus-visible:shadow-focus-ring data-checked:focus-visible:shadow-focus-ring-shadow-sm",
    "data-disabled:text-disabled data-disabled:hover:text-disabled data-disabled:[&_svg]:text-fg-disabled data-disabled:data-checked:hover:bg-primary"
  ),
  overlay: cn(
    "text-white hover:bg-overlay-control-hover",
    // Mục đang chọn là thẻ sáng chữ đen: trỏ vào vẫn phải sáng, không thì chữ đen nằm trên nền tối.
    "data-checked:bg-overlay-control-light-pressed data-checked:hover:bg-overlay-control-light-hover data-checked:text-black data-checked:shadow-xs",
    "focus-visible:shadow-focus-ring-inverse data-disabled:opacity-50 data-disabled:data-checked:hover:bg-overlay-control-light-pressed"
  ),
  "overlay-light": cn(
    "text-black hover:bg-overlay-control-light",
    "data-checked:bg-overlay-control-light-pressed data-checked:hover:bg-overlay-control-light-hover data-checked:shadow-xs",
    "focus-visible:shadow-focus-ring-inverse data-disabled:opacity-50 data-disabled:data-checked:hover:bg-overlay-control-light-pressed"
  ),
}

type SegmentedControlProps = Omit<RadioGroupPrimitive.Props, "className"> & {
  className?: string
  /** xs · sm · md · lg: cao 32, 36, 40, 44 px như Button, Input cùng size (mặc định xs như Figma, thường dùng md). */
  size?: SegmentedControlSize
  /** default · overlay (trên ảnh, video tối) · overlay-light (trên ảnh sáng). Mặc định default. */
  type?: SegmentedControlType
}

/**
 * Chọn đúng một trong 2 đến 5 lựa chọn: cách xem, kỳ, đơn vị của cùng nội dung. value, defaultValue, onValueChange
 * như Radio group. Đặt aria-label hoặc aria-labelledby. Chia đều bề ngang: className="w-full".
 */
function SegmentedControl({ className, size = "xs", type = "default", ...props }: SegmentedControlProps) {
  const value = React.useMemo(() => ({ size, type }), [size, type])
  return (
    <Ctx.Provider value={value}>
      <RadioGroupPrimitive
        data-slot="segmented-control"
        data-size={size}
        data-type={type}
        className={cn(
          // Lưới 1fr: mọi mục rộng bằng mục dài nhất, chữ dài không lấn vào padding (flex-1 chia đều theo tổng nên lấn).
          "inline-grid w-fit auto-cols-[1fr] grid-flow-col items-center gap-xxs rounded-(--segmented-control-radius) border p-xxs",
          "has-data-icon-only:auto-cols-auto has-data-icon-only:justify-start",
          TRACK[type],
          className
        )}
        {...props}
      />
    </Ctx.Provider>
  )
}

type SegmentedControlItemProps = Omit<RadioPrimitive.Root.Props, "className"> & {
  className?: string
  /** Chỉ icon: mục vuông; bắt buộc aria-label (nên kèm Tooltip). */
  iconOnly?: boolean
}

/** Một lựa chọn: chữ, có thể có icon trước chữ hoặc Count badge sau chữ. Rộng tối thiểu 80, bằng mục có chữ dài nhất. */
function SegmentedControlItem({ className, iconOnly, children, ...props }: SegmentedControlItemProps) {
  const { size, type } = React.useContext(Ctx)
  return (
    <RadioPrimitive.Root
      data-slot="segmented-control-item"
      data-icon-only={iconOnly ? "" : undefined}
      className={cn(
        "relative inline-flex min-w-20 cursor-pointer items-center justify-center gap-xs rounded-(--segmented-control-radius-item) font-medium whitespace-nowrap outline-none transition-colors select-none",
        "data-checked:font-semibold data-checked:forced-highlight data-disabled:cursor-not-allowed data-disabled:hover:bg-transparent",
        "data-[icon-only]:min-w-0 data-[icon-only]:px-0 [&_svg]:shrink-0",
        ITEM_SIZE[size],
        ITEM_TYPE[type],
        className
      )}
      {...props}
    >
      {children}
    </RadioPrimitive.Root>
  )
}

export { SegmentedControl, SegmentedControlItem }
export type { SegmentedControlProps, SegmentedControlItemProps, SegmentedControlSize, SegmentedControlType }
