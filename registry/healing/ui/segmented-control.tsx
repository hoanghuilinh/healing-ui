"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { FieldPart, FieldSide, onLeave, useFieldGroup, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { InlineText, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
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

// Cao mục 26, 30, 34, 38 (thanh 32 đến 44 như Button, Input cùng size). Chữ sm (lg: md); icon 16 (xs, sm), 20 (md, lg); icon của component khác
// nằm trong mục (Badge) giữ cỡ của nó.
const ITEM_SIZE: Record<SegmentedControlSize, string> = {
  xs: "h-6.5 px-sm text-sm before:w-17 data-[icon-only]:w-6.5 [&_:where(svg:not(&_[data-slot]:not([data-slot=segmented-control-item-content],[data-slot=spinner],&)_svg))]:size-4",
  sm: "h-7.5 px-md text-sm before:w-16 data-[icon-only]:w-7.5 [&_:where(svg:not(&_[data-slot]:not([data-slot=segmented-control-item-content],[data-slot=spinner],&)_svg))]:size-4",
  md: "h-8.5 px-lg text-sm before:w-15 data-[icon-only]:w-8.5 [&_:where(svg:not(&_[data-slot]:not([data-slot=segmented-control-item-content],[data-slot=spinner],&)_svg))]:size-5",
  lg: "h-9.5 px-lg text-md before:w-15 data-[icon-only]:w-9.5 [&_:where(svg:not(&_[data-slot]:not([data-slot=segmented-control-item-content],[data-slot=spinner],&)_svg))]:size-5",
}

const ITEM_TYPE: Record<SegmentedControlType, string> = {
  default: cn(
    "text-quaternary hover:bg-primary-hover hover:text-secondary-hover",
    "data-checked:bg-primary data-checked:text-secondary data-checked:shadow-sm data-checked:inset-ring data-checked:inset-ring-(--color-border-secondary)",
    // Biến thể data-checked không cộng độ ưu tiên nên màu khi trỏ vào mục đang chọn phải ghi riêng.
    "data-checked:hover:bg-primary-hover data-checked:hover:text-secondary",
    // Màu icon; icon có class màu riêng, icon của component khác giữ nguyên.
    "[--segment-icon:var(--color-fg-quaternary)] data-checked:[--segment-icon:var(--color-fg-secondary)] [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=segmented-control-item-content],[data-slot=spinner],&)_svg))]:text-(--segment-icon)",
    "focus-visible:shadow-focus-ring data-checked:focus-visible:shadow-focus-ring-shadow-sm",
    // text-disabled trùng màu với chữ của mục chưa chọn nên không báo được là khoá: mờ 50% như hai loại nằm trên ảnh.
    "data-disabled:opacity-50 data-disabled:hover:text-quaternary data-disabled:data-checked:hover:bg-primary data-disabled:data-checked:hover:text-secondary"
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
function SegmentedControl({
  className,
  size = "xs",
  type = "default",
  value,
  defaultValue,
  onValueChange,
  onBlur,
  ref,
  ...props
}: SegmentedControlProps) {
  const ctx = React.useMemo(() => ({ size, type }), [size, type])
  const field = useFormValue<unknown, HTMLDivElement>(ref, value, defaultValue, null)
  const own = useGroupRef(field.ref)
  useFieldGroup()
  return (
    <Ctx.Provider value={ctx}>
      <FieldSide auto="entry">
        <RadioGroupPrimitive
          data-slot="segmented-control"
          data-size={size}
          data-type={type}
          className={cn(
            // Lưới 1fr: mọi mục rộng bằng mục dài nhất, chữ dài không lấn vào padding (flex-1 chia đều theo tổng nên lấn).
            // minmax(0, 1fr) và max-w-full: khung hẹp thì các mục cùng hẹp lại, chữ có dấu ba chấm.
            "inline-grid w-fit max-w-full auto-cols-[1fr] grid-flow-col items-center gap-xxs rounded-(--segmented-control-radius) border p-xxs print:break-inside-avoid",
            "has-data-icon-only:auto-cols-auto has-data-icon-only:justify-start",
            TRACK[type],
            className
          )}
          {...props}
          value={field.value}
          onValueChange={field.change(onValueChange)}
          ref={own}
          onBlur={onLeave(onBlur)}
        />
      </FieldSide>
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
    <FieldPart>
      <RadioPrimitive.Root
        data-slot="segmented-control-item"
        data-icon-only={iconOnly ? "" : undefined}
        className={cn(
          "relative inline-flex min-w-0 cursor-pointer flex-col items-center justify-center rounded-(--segmented-control-radius-item) font-medium whitespace-nowrap outline-none transition-colors select-none",
          // Rộng tối thiểu 80, kể cả đệm, bằng một thanh cao 0 (before:w ở ITEM_SIZE) chứ không phải min-width: khung hẹp thì
          // thanh co theo, mục không tràn ra ngoài. Thanh xếp sau chữ: đường chân của mục vẫn là đường chân chữ.
          "before:order-last before:h-0 before:max-w-full before:content-[''] data-[icon-only]:px-0 data-[icon-only]:before:hidden",
          "data-checked:font-semibold data-checked:forced-highlight data-disabled:cursor-not-allowed data-disabled:hover:bg-transparent",
          "[&_svg]:shrink-0",
          ITEM_SIZE[size],
          ITEM_TYPE[type],
          className
        )}
        {...props}
      >
        <span
          data-slot="segmented-control-item-content"
          className="inline-flex max-w-full items-center gap-xs"
        >
          <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
        </span>
      </RadioPrimitive.Root>
    </FieldPart>
  )
}

export { SegmentedControl, SegmentedControlItem }
export type { SegmentedControlProps, SegmentedControlItemProps, SegmentedControlSize, SegmentedControlType }
