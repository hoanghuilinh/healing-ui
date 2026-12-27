import * as React from "react"
import { cva } from "class-variance-authority"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Label theo Figma .Label 17224:2793 (docs/mapping/label.md).
// Thẻ <label> thuần như shadcn; Field dùng chung kiểu chữ, màu này cho FieldLabel.
// Lỗi, khoá đọc từ chỗ đặt (không có prop): Field có data-invalid, data-disabled; control đứng trước mang disabled.

const labelVariants = cva(
  [
    "inline-flex max-w-full items-center font-medium",
    // Khoá: control đứng trước (Checkbox, Radio, Switch có sẵn class peer; thẻ của trình duyệt thì tự thêm) hoặc Field bị
    // khoá. Figma: chữ text-disabled, không mờ cả khối.
    "peer-disabled:cursor-not-allowed peer-data-disabled:cursor-not-allowed in-data-disabled:cursor-not-allowed",
  ],
  {
    variants: {
      size: {
        sm: "gap-xs text-sm",
        md: "gap-sm text-md",
        lg: "gap-sm text-lg",
      },
      surface: {
        default:
          "text-secondary peer-disabled:text-disabled peer-data-disabled:text-disabled in-data-disabled:text-disabled",
        // Nền bg-brand-section (hero, CTA). Figma: chỉ khi không lỗi, không khoá.
        "on-brand": "text-secondary-on-brand",
      },
    },
    defaultVariants: { size: "sm", surface: "default" },
  }
)

const SUBTEXT = {
  default:
    "text-tertiary in-data-disabled:text-disabled [.peer:disabled~*_&]:text-disabled [.peer[data-disabled]~*_&]:text-disabled",
  "on-brand": "text-tertiary-on-brand",
} as const

const REQUIRED = {
  // Trong Field đang lỗi thì đổi màu (Figma invalid=true).
  default: "text-error-required in-data-invalid:text-error-primary",
  "on-brand": "text-secondary-on-brand",
} as const

type LabelBaseProps = Omit<React.ComponentProps<"label">, "children"> & {
  /** sm (mặc định), md, lg: chữ Text sm, md, lg Medium; cao dòng 20, 24, 28. */
  size?: "sm" | "md" | "lg"
  /** on-brand: nhãn trên nền bg-brand-section. */
  surface?: "default" | "on-brand"
  /** Chữ nhãn: là tên đọc của control. */
  children: React.ReactNode
  /** Badge đứng sau nhãn, cùng size với Label (Figma showBadge). Nằm trong thẻ label nên được đọc kèm. */
  badge?: React.ReactNode
}

/** required và subtext không đi cùng nhau (luật Figma: không bật cùng dấu * và chữ phụ Optional). */
type LabelProps = LabelBaseProps &
  (
    | {
        /** Hiện dấu * (aria-hidden). Control vẫn phải mang thuộc tính required. */
        required: true
        subtext?: never
      }
    | {
        required?: false
        /** Chữ phụ sau nhãn, ví dụ "(Optional)"; được đọc kèm tên. */
        subtext?: React.ReactNode
      }
  )

/**
 * Nhãn của trường, của Checkbox, Radio, Switch. Nối control bằng htmlFor (hoặc bọc control bên trong).
 * Help icon và Link không đặt trong Label (nút, liên kết không được nằm trong thẻ label): đặt cạnh Label.
 */
function Label({
  className,
  size = "sm",
  surface = "default",
  required,
  subtext,
  badge,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(labelVariants({ size, surface }), className)}
      {...props}
    >
      {/* Dấu * đi liền sau chữ cuối, kể cả khi nhãn dài xuống dòng. */}
      <span className="min-w-0">
        <span>{asWritten(children)}</span>
        {required && (
          <span
            data-slot="label-required"
            aria-hidden="true"
            className={cn("ms-xxs", REQUIRED[surface])}
          >
            *
          </span>
        )}
      </span>
      {subtext != null && subtext !== false && (
        <span data-slot="label-subtext" className={cn("max-w-full font-normal", SUBTEXT[surface])}>
          {asWritten(subtext)}
        </span>
      )}
      {badge}
    </label>
  )
}

export { Label, labelVariants }
export type { LabelProps }
