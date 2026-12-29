"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cva } from "class-variance-authority"

import { FieldSide } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"

// Switch theo Figma Switch 1102:4208 và .Switch base 122:3294 (docs/mapping/switch.md).
// Chỉ là công tắc: nhãn, mô tả, lỗi dùng Field ngang như Checkbox
// (Figma text=true, controlPosition). Hành vi, ARIA của Base UI Switch (role switch, aria-checked, input ẩn).
// Figma type default · ultra · glossy là prop variant (type trùng thuộc tính type của thẻ button).

type SwitchSize = "sm" | "md" | "lg"
type SwitchVariant = "default" | "ultra" | "glossy"

// Rãnh: bo tròn, padding 2. Tắt nền bg-tertiary; bật nền brand-control, bóng skeuomorphic, bỏ viền.
const switchVariants = cva(
  [
    "group/switch peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-xxs outline-none print:break-inside-avoid",
    "bg-tertiary hover:bg-tertiary-hover",
    "transition-[background-color,box-shadow] duration-150 motion-reduce:transition-none",
    // Vùng bấm tối thiểu 24 px (WCAG 2.5.8) cho cỡ sm cao 20: vô hình, không đổi hình.
    "after:absolute after:-inset-xxs after:content-['']",
    "data-checked:bg-brand-control data-checked:shadow-xs-skeuomorphic data-checked:inset-ring-0 data-checked:hover:bg-brand-control-hover data-checked:forced-highlight",
    // Focus chỉ khi dùng phím.
    "focus-visible:shadow-focus-ring data-checked:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
    // Lỗi (aria-invalid hoặc Field cha lỗi): tắt viền border-error; bật nền error-solid.
    "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover) aria-invalid:focus-visible:shadow-focus-ring-error",
    "data-invalid:inset-ring-(--color-border-error) data-invalid:hover:inset-ring-(--color-border-error-hover) data-invalid:focus-visible:shadow-focus-ring-error",
    "aria-invalid:data-checked:bg-error-solid aria-invalid:data-checked:hover:bg-error-solid-hover aria-invalid:data-checked:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    "data-invalid:data-checked:bg-error-solid data-invalid:data-checked:hover:bg-error-solid-hover data-invalid:data-checked:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    // Khoá: cả công tắc mờ 50%; nhãn không mờ (Figma).
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off data-readonly:cursor-default data-readonly:hover-off",
  ],
  {
    variants: {
      variant: {
        // Viền rãnh border-primary: dưới 3:1 khi tắt, chọn hình nhẹ như Figma; cần chặt hơn thì dùng ultra.
        default: "inset-ring inset-ring-(--color-border-primary) hover:inset-ring-(--color-border-primary-hover)",
        // AA nghiêm hơn: viền border-control và ký hiệu I/O trong rãnh.
        ultra: "inset-ring inset-ring-(--color-border-control) hover:inset-ring-(--color-border-control-hover)",
        // Rãnh viền như default; núm có viền và chấm (tắt bg-quaternary, bật brand-control).
        glossy: "inset-ring inset-ring-(--color-border-primary) hover:inset-ring-(--color-border-primary-hover)",
      },
      size: {
        sm: "h-5",
        md: "h-6",
        lg: "h-7",
      },
    },
    compoundVariants: [
      { variant: ["default", "glossy"], size: "sm", class: "w-9" },
      { variant: ["default", "glossy"], size: "md", class: "w-11" },
      { variant: ["default", "glossy"], size: "lg", class: "w-13" },
      { variant: "ultra", size: "sm", class: "w-10" },
      { variant: "ultra", size: "md", class: "w-12" },
      { variant: "ultra", size: "lg", class: "w-14" },
    ],
    defaultVariants: { variant: "default", size: "sm" },
  }
)

// Núm: tròn (ultra là viên thuốc rộng hơn); bật thì trượt về cuối dòng một đoạn = rộng rãnh - núm - 4.
const THUMB: Record<SwitchVariant, Record<SwitchSize, string>> = {
  default: {
    sm: "size-4 group-data-checked/switch:translate-x-4 rtl:group-data-checked/switch:-translate-x-4",
    md: "size-5 group-data-checked/switch:translate-x-5 rtl:group-data-checked/switch:-translate-x-5",
    lg: "size-6 group-data-checked/switch:translate-x-6 rtl:group-data-checked/switch:-translate-x-6",
  },
  glossy: {
    sm: "size-4 group-data-checked/switch:translate-x-4 rtl:group-data-checked/switch:-translate-x-4",
    md: "size-5 group-data-checked/switch:translate-x-5 rtl:group-data-checked/switch:-translate-x-5",
    lg: "size-6 group-data-checked/switch:translate-x-6 rtl:group-data-checked/switch:-translate-x-6",
  },
  ultra: {
    sm: "h-4 w-6 group-data-checked/switch:translate-x-3 rtl:group-data-checked/switch:-translate-x-3",
    md: "h-5 w-7.5 group-data-checked/switch:translate-x-3.5 rtl:group-data-checked/switch:-translate-x-3.5",
    lg: "h-6 w-8.75 group-data-checked/switch:translate-x-4.25 rtl:group-data-checked/switch:-translate-x-4.25",
  },
}

const THUMB_BASE = [
  "pointer-events-none relative z-1 flex items-center justify-center rounded-full",
  "bg-fg-control-thumb-off group-data-checked/switch:bg-fg-on-brand-control",
  "group-aria-invalid/switch:group-data-checked/switch:bg-fg-white group-data-invalid/switch:group-data-checked/switch:bg-fg-white",
  "transition-transform duration-150 ease-out motion-reduce:transition-none",
].join(" ")

// glossy: núm bóng xs, viền toggle-border (tắt) hoặc toggle-slim-border_pressed (bật), lỗi toggle-slim-border_error.
const THUMB_VARIANT: Record<SwitchVariant, string> = {
  default: "shadow-sm",
  ultra: "shadow-sm",
  glossy: [
    "shadow-xs inset-ring inset-ring-(--color-toggle-border)",
    "group-data-checked/switch:inset-ring-(--color-toggle-slim-border-pressed)",
    "group-aria-invalid/switch:group-data-checked/switch:inset-ring-(--color-toggle-slim-border-error) group-data-invalid/switch:group-data-checked/switch:inset-ring-(--color-toggle-slim-border-error)",
  ].join(" "),
}

// Chấm trong núm glossy: 6, 8, 10 px. Tắt: nền bg-quaternary, không viền. Bật: nền brand-control viền border-brand (lỗi: error-solid, border-error).
const GLOSSY_DOT: Record<SwitchSize, string> = { sm: "size-1.5", md: "size-2", lg: "size-2.5" }
// Ký hiệu ultra: vùng trống cạnh núm (rộng rãnh - núm - 4); O tắt (6 hoặc 7 px), I bật (cao 6 hoặc 7 px).
const ULTRA_SLOT: Record<SwitchSize, string> = { sm: "w-3", md: "w-3.5", lg: "w-4.25" }
const ULTRA_MARK: Record<SwitchSize, string> = { sm: "size-1.5", md: "size-1.5", lg: "size-1.75" }
const ULTRA_BAR: Record<SwitchSize, string> = { sm: "h-1.5", md: "h-1.5", lg: "h-1.75" }
// Icon trong núm (Figma showIcon, chỉ type default): 12 px (sm, md), 16 px (lg).
const ICON: Record<SwitchSize, string> = { sm: "[&_svg]:size-3", md: "[&_svg]:size-3", lg: "[&_svg]:size-4" }

type SwitchProps = Omit<SwitchPrimitive.Root.Props, "className"> & {
  className?: string
  /** sm (mặc định, như Figma) · md · lg: rãnh 36 × 20, 44 × 24, 52 × 28 (ultra rộng thêm 4). */
  size?: SwitchSize
  /** default · ultra (viền border-control, ký hiệu I/O: nên dùng khi cần tương phản 3:1) · glossy (núm có viền, chấm). */
  variant?: SwitchVariant
  /** Icon trong núm, nói tên thiết lập (không dùng dấu tích, dấu x). Chỉ variant default. */
  icon?: React.ReactNode
}

/**
 * Công tắc bật tắt có hiệu lực ngay. checked, defaultChecked, onCheckedChange, disabled, required, name, value như Base UI.
 * Lỗi: aria-invalid hoặc đặt trong Field đang lỗi. Nhãn: Field orientation="horizontal" với FieldLabel; không có nhãn
 * nhìn thấy thì cần aria-label.
 */
function Switch({
  className,
  size = "sm",
  variant = "default",
  icon,
  checked,
  defaultChecked,
  onCheckedChange,
  inputRef,
  ref,
  ...props
}: SwitchProps) {
  const [own] = useKeepFocus(ref)
  const field = useFormValue(inputRef, checked, defaultChecked, false)
  return (
    <FieldSide auto="box">
      <SwitchPrimitive.Root
        ref={own}
        data-slot="switch"
        data-size={size}
        data-variant={variant}
        className={cn(switchVariants({ variant, size }), className)}
        {...props}
        checked={field.value}
        onCheckedChange={field.change(onCheckedChange)}
        inputRef={field.ref}
      >
        {variant === "ultra" ? (
          <>
            <span
              aria-hidden="true"
              className={cn("absolute inset-y-0 end-xxs flex items-center justify-center group-data-checked/switch:hidden", ULTRA_SLOT[size])}
            >
              <span
                className={cn(
                  "rounded-full inset-ring inset-ring-(--color-border-control) group-hover/switch:inset-ring-(--color-border-control-hover)",
                  ULTRA_MARK[size]
                )}
              />
            </span>
            <span
              aria-hidden="true"
              className={cn("absolute inset-y-0 start-xxs hidden items-center justify-center group-data-checked/switch:flex", ULTRA_SLOT[size])}
            >
              <span
                className={cn(
                  "w-px bg-fg-on-brand-control group-aria-invalid/switch:bg-fg-white group-data-invalid/switch:bg-fg-white",
                  ULTRA_BAR[size]
                )}
              />
            </span>
          </>
        ) : null}
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className={cn(THUMB_BASE, THUMB[variant][size], THUMB_VARIANT[variant], ICON[size])}
        >
          {variant === "glossy" ? (
            <span
              aria-hidden="true"
              className={cn(
                "block rounded-full bg-quaternary forced-colors:group-data-checked/switch:bg-[Highlight]! group-data-checked/switch:bg-brand-control group-data-checked/switch:inset-ring group-data-checked/switch:inset-ring-(--color-border-brand)",
                "group-aria-invalid/switch:group-data-checked/switch:bg-error-solid group-aria-invalid/switch:group-data-checked/switch:inset-ring-(--color-border-error)",
                "group-data-invalid/switch:group-data-checked/switch:bg-error-solid group-data-invalid/switch:group-data-checked/switch:inset-ring-(--color-border-error)",
                GLOSSY_DOT[size]
              )}
            />
          ) : null}
          {variant === "default" && icon ? (
            <span
              aria-hidden="true"
              // Tương phản cao: núm là màu chữ nên icon lấy màu nền của rãnh.
              className="flex text-fg-quaternary forced-colors:text-[Canvas]! forced-colors:group-data-checked/switch:text-[Highlight]! group-data-checked/switch:text-fg-brand-primary group-aria-invalid/switch:group-data-checked/switch:text-fg-error-primary group-data-invalid/switch:group-data-checked/switch:text-fg-error-primary"
            >
              {icon}
            </span>
          ) : null}
        </SwitchPrimitive.Thumb>
      </SwitchPrimitive.Root>
    </FieldSide>
  )
}

export { Switch, switchVariants }
export type { SwitchProps, SwitchSize, SwitchVariant }
