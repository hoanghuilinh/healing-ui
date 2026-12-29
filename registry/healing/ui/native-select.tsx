"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import { cva, type VariantProps } from "class-variance-authority"

import { FieldSide } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { cn } from "@/registry/healing/lib/utils"

// Khung giống SelectTrigger (cùng cỡ, viền, focus, lỗi) nhưng là thẻ <select> của trình duyệt:
// danh sách mở là menu hệ thống (trên điện thoại là bánh xe chọn), không tuỳ biến được.
const nativeSelectVariants = cva(
  [
    "w-full min-w-0 cursor-pointer appearance-none rounded-md bg-primary text-primary shadow-xs outline-none",
    "inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100",
    "hover:inset-ring-(--color-border-control-hover)",
    "focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-border-brand) focus-visible:shadow-focus-ring-shadow-xs",
    "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover)",
    "aria-invalid:focus-visible:inset-ring-(--color-border-error) aria-invalid:focus-visible:shadow-focus-ring-error-shadow-xs",
    "in-data-invalid:inset-ring-(--color-border-error) in-data-invalid:hover:inset-ring-(--color-border-error-hover)",
    "in-data-invalid:focus-visible:inset-ring-(--color-border-error) in-data-invalid:focus-visible:shadow-focus-ring-error-shadow-xs",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover-off",
    // Chưa chọn (option value rỗng đang chọn): text-quaternary, không dùng text-placeholder vì đây là chữ thật (axe đòi 4.5:1).
    "has-[option[value='']:checked]:text-quaternary",
    "[&_option]:bg-primary [&_option]:text-primary",
  ],
  {
    variants: {
      size: {
        xs: "h-(--control-height-xs) ps-md pe-8 text-sm",
        sm: "h-(--control-height-sm) ps-xl pe-9 text-sm",
        md: "h-(--control-height-md) ps-xl pe-10 text-md",
        lg: "h-(--control-height-lg) ps-xl pe-11 text-md",
      },
    },
    defaultVariants: { size: "md" },
  }
)

type NativeSelectSize = NonNullable<VariantProps<typeof nativeSelectVariants>["size"]>

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  /** Cỡ như Select: xs, sm, md (mặc định), lg; cao 32, 36, 40, 44. */
  size?: NativeSelectSize
  /** Số dòng hiện khi là hộp danh sách (thuộc tính size của thẻ select). Prop size là cỡ Figma. */
  htmlSize?: number
}

/**
 * Ô chọn dùng thẻ <select> của trình duyệt. Dùng khi cần gọn nhẹ, gửi form không cần JavaScript, hoặc muốn menu
 * hệ thống trên điện thoại. Cần tìm kiếm, icon trong mục, chọn nhiều đẹp: dùng Select hoặc Combobox.
 * Đặt trong Field để FieldLabel tự gắn nhãn; lỗi: aria-invalid hoặc Field đang lỗi.
 */
function NativeSelect({ className, size = "md", htmlSize, children, ref, ...props }: NativeSelectProps) {
  const { value = props.defaultValue } = props
  const own = useFormReset(ref, (select) => {
    // Trình duyệt đưa danh sách về option có thuộc tính selected, mà React chỉ viết thuộc tính đó lúc mới vẽ: value, defaultValue đổi
    // sau đó thì đánh dấu lại, không thì form nhập lại là về lựa chọn cũ.
    if (value === undefined) return
    const chosen = [value].flat().map(String)
    for (const option of select.options) option.defaultSelected = chosen.includes(option.value)
  })
  return (
    <div
      data-slot="native-select-wrapper"
      className={cn("group/native-select relative w-full has-[select:disabled]:opacity-50", className)}
    >
      <FieldSide auto="entry">
        <FieldPrimitive.Control
          render={<select size={htmlSize} />}
          data-slot="native-select"
          data-size={size}
          className={cn(nativeSelectVariants({ size }), "disabled:opacity-100")}
          {...(props as FieldPrimitive.Control.Props)}
          ref={own}
        >
          {children}
        </FieldPrimitive.Control>
      </FieldSide>
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="native-select-icon"
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-fg-quaternary",
          // Cách mép phải như SelectTrigger: xs 8, sm 10, md, lg 12.
          size === "xs" ? "end-md size-4" : size === "sm" ? "end-lg size-4" : size === "lg" ? "end-xl size-5" : "end-xl size-4"
        )}
      />
    </div>
  )
}

/** Một lựa chọn. `value=""` ở mục đầu làm chữ gợi ý (kèm `disabled` nếu không cho chọn lại). */
function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />
}

/** Nhóm lựa chọn có tiêu đề (`label`). */
function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption, nativeSelectVariants }
export type { NativeSelectProps, NativeSelectSize }
