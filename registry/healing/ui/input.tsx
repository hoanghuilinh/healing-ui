"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cva, type VariantProps } from "class-variance-authority"

import { FieldSide } from "@/registry/healing/lib/field-scope"
import { cn } from "@/registry/healing/lib/utils"

// Input theo Figma Input 1090:57817, type default (docs/mapping/input.md).
// Chỉ một thẻ <input>: nhãn, chữ gợi ý, lỗi đặt ngoài (Label, Field); icon, tiền tố, nút là Input group.
// Viền 1px vẽ bằng inset-ring (không đổi kích thước khi focus lên 2px).

const inputVariants = cva(
  [
    "w-full min-w-0 rounded-md bg-primary text-primary shadow-xs outline-none",
    "inset-ring inset-ring-(--color-border-control) placeholder:text-placeholder",
    "transition-[box-shadow] duration-100",
    "hover:inset-ring-(--color-border-control-hover)",
    // Focus khi bấm chuột cũng hiện (Figma state=focused), không chỉ focus-visible.
    "focus:inset-ring-2 focus:inset-ring-(--color-border-brand) focus:shadow-focus-ring-shadow-xs",
    // Lỗi: aria-invalid trên ô hoặc Field cha có data-invalid. Không có icon (icon thuộc Input group).
    "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover)",
    "aria-invalid:focus:inset-ring-(--color-border-error) aria-invalid:focus:shadow-focus-ring-error-shadow-xs",
    "in-data-invalid:inset-ring-(--color-border-error) in-data-invalid:hover:inset-ring-(--color-border-error-hover)",
    "in-data-invalid:focus:inset-ring-(--color-border-error) in-data-invalid:focus:shadow-focus-ring-error-shadow-xs",
    // Khoá, chỉ đọc: trỏ vào không đổi viền (hover-off).
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover-off",
    // Chỉ đọc: thuộc tính readonly (variant read-only: khớp cả ô disabled nên không dùng).
    "[&[readonly]]:bg-secondary [&[readonly]]:shadow-none [&[readonly]]:hover-off [&[readonly]]:focus:shadow-focus-ring",
    "[&[readonly]]:aria-invalid:focus:shadow-focus-ring-error",
  ],
  {
    variants: {
      size: {
        // Cao đúng 32, 36 dù dòng chữ cao 20 hay 24: máy cảm ứng đổi chữ của ô thành 16/24 (typography.css).
        xs: "px-md py-[calc((var(--control-height-xs)-1lh)/2)] text-sm",
        sm: "px-xl py-[calc((var(--control-height-sm)-1lh)/2)] text-sm",
        md: "px-xl py-md text-md",
        lg: "px-xl py-lg text-md",
      },
    },
    defaultVariants: { size: "md" },
  }
)

type InputProps = Omit<InputPrimitive.Props, "className" | "size"> &
  VariantProps<typeof inputVariants> & {
    className?: string
    /** Số ký tự rộng của ô (thuộc tính size của thẻ input). Prop size là cỡ Figma. */
    htmlSize?: number
  }

/**
 * Ô nhập một dòng. size xs, sm, md (mặc định), lg: cao 32, 36, 40, 44.
 * Lỗi: aria-invalid (kèm aria-describedby trỏ tới chữ lỗi) hoặc đặt trong Field đang lỗi.
 */
function Input({ className, size, htmlSize, ...props }: InputProps) {
  return (
    <FieldSide auto="entry">
      <InputPrimitive
        data-slot="input"
        data-size={size ?? "md"}
        size={htmlSize}
        className={cn(inputVariants({ size }), className)}
        {...props}
      />
    </FieldSide>
  )
}

export { Input, inputVariants }
export type { InputProps }
