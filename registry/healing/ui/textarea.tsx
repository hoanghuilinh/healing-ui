"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cva } from "class-variance-authority"

import { FieldSide } from "@/registry/healing/lib/field-scope"
import { rowsStyle, useFieldSizing } from "@/registry/healing/lib/field-sizing"
import { cn } from "@/registry/healing/lib/utils"

// Textarea theo Figma Textarea 1238:278 (docs/mapping/textarea.md).
// Chỉ một thẻ <textarea>: nhãn, gợi ý, lỗi, bộ đếm đặt bằng Field. Dựng trên Base UI Input (Field.Control)
// nên trong Field tự nối nhãn, mô tả, lỗi. Viền, focus, lỗi, khoá, chỉ đọc giữ giống Input (input.tsx).
// Cao tối thiểu theo Figma (112, 128, 144) rồi cao dần theo chữ (field-sizing-content); kéo dọc được.
// rows lớn hơn mức đó thì chiều cao tối thiểu là số dòng ấy (rowsStyle).

const textareaVariants = cva(
  [
    "block w-full min-w-0 p-xl text-primary outline-none placeholder:text-placeholder",
    "field-sizing-content resize-y disabled:cursor-not-allowed disabled:resize-none [&[readonly]]:resize-none",
    // Trên giấy: đủ chữ dù người dùng đã kéo ô thấp lại. Trình duyệt chưa tự cao theo chữ thì giữ chiều cao đã đo.
    "supports-[field-sizing:content]:print:h-auto!",
  ],
  {
    variants: {
      size: {
        sm: "min-h-[max(--spacing(28),calc(var(--rows,0)*1lh+--spacing(6)))] text-sm",
        md: "min-h-[max(--spacing(32),calc(var(--rows,0)*1lh+--spacing(6)))] text-md",
        lg: "min-h-[max(--spacing(36),calc(var(--rows,0)*1lh+--spacing(6)))] text-md",
      },
      // bare: bỏ viền, nền, bóng, vòng focus (InputGroupTextarea: khung InputGroup vẽ). Không phải prop của Textarea.
      bare: {
        false: [
          "rounded-md bg-primary shadow-xs inset-ring inset-ring-(--color-border-control)",
          "transition-[box-shadow] duration-100 motion-reduce:transition-none",
          "hover:inset-ring-(--color-border-control-hover)",
          // Focus khi bấm chuột cũng hiện (Figma state=focused), như Input.
          "focus:inset-ring-2 focus:inset-ring-(--color-border-brand) focus:shadow-focus-ring-shadow-xs",
          // Lỗi: aria-invalid trên ô hoặc Field cha có data-invalid.
          "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover)",
          "aria-invalid:focus:inset-ring-(--color-border-error) aria-invalid:focus:shadow-focus-ring-error-shadow-xs",
          "in-data-invalid:inset-ring-(--color-border-error) in-data-invalid:hover:inset-ring-(--color-border-error-hover)",
          "in-data-invalid:focus:inset-ring-(--color-border-error) in-data-invalid:focus:shadow-focus-ring-error-shadow-xs",
          // Khoá, chỉ đọc: trỏ vào không đổi viền (hover-off).
          "disabled:opacity-50 disabled:hover-off",
          "[&[readonly]]:bg-secondary [&[readonly]]:shadow-none [&[readonly]]:hover-off [&[readonly]]:focus:shadow-focus-ring",
          "[&[readonly]]:aria-invalid:focus:shadow-focus-ring-error",
        ],
        true: "bg-transparent",
      },
    },
    defaultVariants: { size: "sm", bare: false },
  }
)

type TextareaProps = Omit<React.ComponentProps<"textarea">, "className" | "onChange" | "defaultValue" | "value"> & {
  className?: string
  /** sm (mặc định) · md · lg: cao tối thiểu 112, 128, 144; chữ Text sm, md, md. Trên mobile dùng md (chữ 16 px). */
  size?: "sm" | "md" | "lg"
  value?: string
  defaultValue?: string
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>
  /** Gọi với chữ mới mỗi lần đổi (Base UI). */
  onValueChange?: (value: string) => void
}

/**
 * Ô nhập nhiều dòng. Cao dần theo chữ từ chiều cao tối thiểu; kéo dọc (tắt bằng className="resize-none").
 * Lỗi: aria-invalid hoặc đặt trong Field đang lỗi. Bộ đếm ký tự: FieldDescription aside.
 */
function Textarea({ className, size = "sm", onValueChange, rows, style, ref, ...props }: TextareaProps) {
  const box = useFieldSizing(ref)
  return (
    <FieldSide auto="entry">
      <InputPrimitive
        data-slot="textarea"
        data-size={size}
        render={<textarea ref={box} rows={rows} />}
        style={rowsStyle(rows, style)}
        onValueChange={onValueChange ? (v) => onValueChange(v) : undefined}
        className={cn(textareaVariants({ size }), className)}
        {...(props as Omit<InputPrimitive.Props, "className">)}
      />
    </FieldSide>
  )
}

export { Textarea, textareaVariants }
export type { TextareaProps }
