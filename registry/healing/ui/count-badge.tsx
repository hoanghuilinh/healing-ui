import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { LabelDigits } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Count badge (18532:4469). Bảng ánh xạ: docs/mapping/count-badge.md.
// Rộng tự giãn theo chữ, tối thiểu bằng chiều cao: 1 chữ số là hình tròn, "99+" giãn ngang.
const countBadgeVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap forced-edge print:break-inside-avoid",
  {
    variants: {
      size: {
        sm: "h-(--control-height-5xs) min-w-(--control-height-5xs) px-xs text-xxs",
        md: "h-(--control-height-4xs) min-w-(--control-height-4xs) px-sm text-xs",
        lg: "h-(--control-height-3xs) min-w-(--control-height-3xs) px-sm text-sm",
      },
      color: { error: "", brand: "", gray: "" },
      type: { solid: "", soft: "" },
      ring: {
        // showRing: viền tách 2 px màu nền, nằm ngoài, không đổi kích thước (đặt chồng lên icon, avatar).
        true: "ring-2 ring-(--color-bg-primary) forced-colors:border",
        false: "",
      },
    },
    compoundVariants: [
      {
        type: "solid",
        color: "error",
        className: "bg-(--color-bg-error-solid) text-(--color-text-white)",
      },
      {
        type: "solid",
        color: "brand",
        className: "bg-(--color-bg-brand-solid) text-(--color-text-on-brand-solid)",
      },
      {
        type: "solid",
        color: "gray",
        className:
          "bg-(--color-bg-inverse-solid) text-(--color-text-primary-on-inverse)",
      },
      // soft như Badge soft: nền utility 100, chữ 700, không viền.
      {
        type: "soft",
        color: "error",
        className: "bg-utility-red-100 text-utility-red-700",
      },
      {
        type: "soft",
        color: "brand",
        className: "bg-utility-brand-100 text-utility-brand-700",
      },
      {
        type: "soft",
        color: "gray",
        className: "bg-utility-neutral-100 text-utility-neutral-700",
      },
    ],
    defaultVariants: {
      size: "sm",
      color: "error",
      type: "solid",
      ring: false,
    },
  }
)

type CountBadgeProps = Omit<React.ComponentProps<"span">, "children" | "color"> &
  VariantProps<typeof countBadgeVariants> & {
    /** Số đếm. Lớn hơn `max` thì hiện `max+` (Figma: "số trên 99 ghi 99+"). */
    count: number
    /** Mặc định 99. */
    max?: number
  }

/**
 * Số đếm dạng viên tròn trên icon, tab, mục điều hướng.
 * A11y: không đọc số trơn. Badge trang trí thì thêm `aria-hidden` và đặt `aria-label` đủ nghĩa
 * ở phần tử chứa ("3 thông báo chưa đọc"); số đổi theo thời gian thực thì `aria-live` ở vùng chứa.
 */
function CountBadge({
  className,
  size,
  color,
  type,
  ring,
  count,
  max = 99,
  ...props
}: CountBadgeProps) {
  return (
    <span
      suppressHydrationWarning
      data-slot="count-badge"
      className={cn(countBadgeVariants({ size, color, type, ring }), className)}
      {...props}
    >
      {count > max ? (
        <bdi suppressHydrationWarning>
          <LabelDigits>{`${max}+`}</LabelDigits>
        </bdi>
      ) : (
        <LabelDigits>{count}</LabelDigits>
      )}
    </span>
  )
}

export { CountBadge, countBadgeVariants }
export type { CountBadgeProps }
