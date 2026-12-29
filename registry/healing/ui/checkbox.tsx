"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import CheckIcon from "@healing-icons/react/outline/check"
import MinusIcon from "@healing-icons/react/outline/minus"
import { cva } from "class-variance-authority"

import { CheckboxSizeContext } from "@/registry/healing/lib/choice-size"
import { FieldPart, FieldScopeContext, FieldSide } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"

// Checkbox theo Figma Checkbox 1097:63652 và .Checkbox base 1097:63886 (docs/mapping/checkbox.md).
// Chỉ là ô vuông: nhãn, mô tả, lỗi dùng Field ngang
// (Figma text=true, controlPosition). Hành vi, ARIA của Base UI Checkbox (span role checkbox + input ẩn).

const checkboxVariants = cva(
  [
    "group/checkbox peer relative inline-flex shrink-0 cursor-pointer items-center justify-center outline-none",
    "bg-primary inset-ring inset-ring-(--color-border-control) hover:inset-ring-(--color-border-control-hover)",
    "transition-[background-color,box-shadow] duration-100 motion-reduce:transition-none",
    // Vùng bấm rộng hơn ô (WCAG 2.5.8): vô hình, không đổi hình.
    "after:absolute after:-inset-x-xl after:-inset-y-md after:content-['']",
    // Đã chọn hoặc chọn một phần: nền brand-control, bóng skeuomorphic, bỏ viền.
    "data-checked:bg-brand-control data-checked:inset-ring-0 data-checked:shadow-xs-skeuomorphic data-checked:hover:bg-brand-control-hover data-checked:forced-highlight",
    "data-indeterminate:bg-brand-control data-indeterminate:inset-ring-0 data-indeterminate:shadow-xs-skeuomorphic data-indeterminate:hover:bg-brand-control-hover data-indeterminate:forced-highlight",
    // Focus chỉ khi dùng phím (khác Input: bấm chuột đã thấy kết quả).
    "focus-visible:shadow-focus-ring data-checked:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic data-indeterminate:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
    // Lỗi: aria-invalid trên ô hoặc Field cha đang lỗi (Base UI đặt data-invalid).
    "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover) aria-invalid:focus-visible:shadow-focus-ring-error",
    "data-invalid:inset-ring-(--color-border-error) data-invalid:hover:inset-ring-(--color-border-error-hover) data-invalid:focus-visible:shadow-focus-ring-error",
    "aria-invalid:data-checked:bg-error-solid aria-invalid:data-checked:hover:bg-error-solid-hover aria-invalid:data-checked:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    "aria-invalid:data-indeterminate:bg-error-solid aria-invalid:data-indeterminate:hover:bg-error-solid-hover aria-invalid:data-indeterminate:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    "data-invalid:data-checked:bg-error-solid data-invalid:data-checked:hover:bg-error-solid-hover data-invalid:data-checked:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    "data-invalid:data-indeterminate:bg-error-solid data-invalid:data-indeterminate:hover:bg-error-solid-hover data-invalid:data-indeterminate:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    // Khoá: cả ô mờ 50%; chưa chọn thì nền bg-tertiary. Nhãn không mờ (Figma).
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off data-disabled:data-unchecked:bg-tertiary",
    "data-readonly:cursor-default data-readonly:hover-off",
    // Trong Field ngang có FieldContent (canh trên): lùi 2 px để giữa dòng nhãn đầu. Nhãn cùng cỡ
    // luôn cao hơn ô 4 px (sm 16/20, md 20/24, lg 24/28), như Figma khung Input pad-top 2.
    "group-has-[>[data-slot=field-content]]/field:mt-xxs",
  ],
  {
    variants: {
      size: {
        sm: "size-4 rounded-xs [&_svg]:size-3",
        md: "size-5 rounded-sm [&_svg]:size-3.5",
        lg: "size-6 rounded-md [&_svg]:size-4",
      },
    },
    defaultVariants: { size: "sm" },
  }
)

// Nét icon theo Figma (1,67 · 2 · 2,4 px trên icon 12 · 14 · 16 px), đổi sang đơn vị viewBox 18 của @healing-icons.
const STROKE = { sm: 2.5, md: 2.57, lg: 2.7 } as const

type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className"> & {
  className?: string
  /** sm (mặc định, như Figma) · md · lg: ô 16, 20, 24 px. Trong CheckboxGroup mặc định theo size của nhóm. */
  size?: "sm" | "md" | "lg"
}

/**
 * Ô chọn. checked, defaultChecked, onCheckedChange, indeterminate, disabled, required, name, value như Base UI.
 * Lỗi: aria-invalid hoặc đặt trong Field đang lỗi. Nhãn: đặt trong Field orientation="horizontal" với FieldLabel.
 */
function Checkbox({
  className,
  size: sizeProp,
  checked,
  defaultChecked,
  onCheckedChange,
  inputRef,
  ref,
  ...props
}: CheckboxProps) {
  // Đánh dấu xong thì dòng biến mất (việc đã làm): focus sang dòng kế.
  const [own] = useKeepFocus(ref)
  const field = useFormValue(inputRef, checked, defaultChecked, false)
  const groupSize = React.useContext(CheckboxSizeContext)
  const size = sizeProp ?? groupSize ?? "sm"
  const bare = React.useContext(FieldScopeContext)?.kind === "choices"
  const box = (
    <CheckboxPrimitive.Root
      ref={own}
      data-slot="checkbox"
      data-size={size}
      className={cn(checkboxVariants({ size }), className)}
      {...props}
      checked={field.value}
      onCheckedChange={field.change(onCheckedChange)}
      inputRef={field.ref}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-fg-on-brand-control group-aria-invalid/checkbox:text-fg-white group-data-invalid/checkbox:text-fg-white"
      >
        <CheckIcon aria-hidden="true" strokeWidth={STROKE[size]} className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon aria-hidden="true" strokeWidth={STROKE[size]} className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
  // Đặt thẳng trong nhóm, không có FieldItem bao: vẫn phải có id và tên riêng.
  return bare ? <FieldPart>{box}</FieldPart> : <FieldSide auto="box">{box}</FieldSide>
}

export { Checkbox, CheckboxSizeContext, checkboxVariants }
export type { CheckboxProps }
