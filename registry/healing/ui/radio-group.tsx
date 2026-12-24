"use client"

import * as React from "react"
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cva } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"
import { choiceGroupVariants, Field, FieldItemSize } from "@/registry/healing/ui/field"

// Radio group theo Figma Radio group 17010:4043 và Radio 16736:120066 (docs/mapping/radio-group.md).
// Cùng khuôn với CheckboxGroup: Field.Root bọc Fieldset vẽ thành
// Base UI RadioGroup (role radiogroup, mũi tên đổi lựa chọn); mỗi lựa chọn là FieldItem chứa RadioGroupItem
// và FieldLabel. Nhãn nhóm FieldLegend, gợi ý, lỗi FieldDescription, FieldError đặt cuối.

const radioGroupItemVariants = cva(
  [
    "group/radio peer relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full outline-none",
    "bg-primary inset-ring inset-ring-(--color-border-control) hover:inset-ring-(--color-border-control-hover)",
    "transition-[background-color,box-shadow] duration-100 motion-reduce:transition-none",
    // Vùng bấm rộng hơn vòng (WCAG 2.5.8): vô hình, không đổi hình.
    "after:absolute after:-inset-x-xl after:-inset-y-md after:content-['']",
    // Đã chọn: nền brand-control, bóng skeuomorphic, bỏ viền (Figma .Radio base checked=true).
    "data-checked:bg-brand-control data-checked:inset-ring-0 data-checked:shadow-xs-skeuomorphic data-checked:hover:bg-brand-control-hover data-checked:forced-highlight",
    // Focus chỉ khi dùng phím, như Checkbox.
    "focus-visible:shadow-focus-ring data-checked:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
    // Lỗi: aria-invalid trên vòng hoặc Field cha đang lỗi (Base UI đặt data-invalid).
    "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover) aria-invalid:focus-visible:shadow-focus-ring-error",
    "data-invalid:inset-ring-(--color-border-error) data-invalid:hover:inset-ring-(--color-border-error-hover) data-invalid:focus-visible:shadow-focus-ring-error",
    "aria-invalid:data-checked:bg-error-solid aria-invalid:data-checked:hover:bg-error-solid-hover aria-invalid:data-checked:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    "data-invalid:data-checked:bg-error-solid data-invalid:data-checked:hover:bg-error-solid-hover data-invalid:data-checked:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic",
    // Khoá: cả vòng mờ 50%; chưa chọn thì nền bg-tertiary. Nhãn không mờ (Figma).
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off data-disabled:data-unchecked:bg-tertiary",
    "data-readonly:cursor-default data-readonly:hover-off",
    // Trong FieldItem có FieldContent (canh trên): lùi 2 px để giữa dòng nhãn đầu, như Checkbox.
    "group-has-[>[data-slot=field-content]]/field:mt-xxs",
  ],
  {
    variants: {
      // Vòng 16, 20, 24 px; chấm 6, 8, 10 px (Figma Check).
      size: {
        sm: "size-4 [&_[data-slot=radio-group-indicator]]:size-1.5",
        md: "size-5 [&_[data-slot=radio-group-indicator]]:size-2",
        lg: "size-6 [&_[data-slot=radio-group-indicator]]:size-2.5",
      },
    },
    defaultVariants: { size: "sm" },
  }
)

/** Cỡ mặc định cho các RadioGroupItem bên trong (RadioGroup đặt). Prop size của từng mục vẫn ưu tiên hơn. */
const RadioSizeContext = React.createContext<"sm" | "md" | "lg" | undefined>(undefined)

// Cỡ chữ gợi ý, lỗi của nhóm (Figma .Hint text): sm 12 px, md 14 px.
const HINT = { sm: "sm", md: "md" } as const

type RadioGroupProps = Omit<RadioGroupPrimitive.Props, "className" | "render"> & {
  className?: string
  /** vertical (mặc định) · horizontal · responsive (dọc dưới 768 px, ngang từ 768 px). */
  orientation?: "vertical" | "horizontal" | "responsive"
  /** sm (mặc định) · md: vòng 16, 20 px; nhãn Text sm, md; gợi ý 12, 14 px. Truyền xuống mọi RadioGroupItem, FieldItem. */
  size?: "sm" | "md"
  /** Lỗi: mọi vòng viền lỗi (mục đã chọn nền đỏ), FieldError hiện. */
  invalid?: boolean
}

/**
 * Nhóm chọn đúng một: value, defaultValue, onValueChange, name, required, disabled, readOnly như Base UI.
 * Con: FieldLegend, các FieldItem (RadioGroupItem value + FieldLabel), FieldDescription, FieldError.
 */
function RadioGroup({
  className,
  orientation = "vertical",
  size = "sm",
  invalid,
  disabled,
  name,
  children,
  ...props
}: RadioGroupProps) {
  return (
    <Field name={name} invalid={invalid} disabled={disabled} size={HINT[size]} className="w-auto gap-0">
      <FieldItemSize size={size}>
        <RadioSizeContext.Provider value={size}>
          <FieldsetPrimitive.Root
            data-slot="radio-group"
            data-orientation={orientation}
            data-size={size}
            disabled={disabled}
            className={cn(choiceGroupVariants({ orientation }), className)}
            render={<RadioGroupPrimitive disabled={disabled} {...props} />}
          >
            {children}
          </FieldsetPrimitive.Root>
        </RadioSizeContext.Provider>
      </FieldItemSize>
    </Field>
  )
}

type RadioGroupItemProps = Omit<RadioPrimitive.Root.Props, "className"> & {
  className?: string
  /** sm (mặc định) · md · lg: vòng 16, 20, 24 px. Trong RadioGroup mặc định theo size của nhóm. */
  size?: "sm" | "md" | "lg"
}

/** Một lựa chọn (Figma Radio, text=false): value bắt buộc; disabled, readOnly như Base UI. Nhãn: FieldItem + FieldLabel. */
function RadioGroupItem({ className, size: sizeProp, ...props }: RadioGroupItemProps) {
  const groupSize = React.useContext(RadioSizeContext)
  const size = sizeProp ?? groupSize ?? "sm"
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      data-size={size}
      className={cn(radioGroupItemVariants({ size }), className)}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="rounded-full bg-fg-on-brand-control group-aria-invalid/radio:bg-fg-white group-data-invalid/radio:bg-fg-white"
      />
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem, RadioSizeContext, radioGroupItemVariants }
export type { RadioGroupItemProps, RadioGroupProps }
