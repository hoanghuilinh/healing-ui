import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import {
  asWritten,
  ONE_LINE,
  SHARE_ROW,
} from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Badge duo (13866:11440). Bảng ánh xạ: docs/mapping/badge-duo.md.
// Hai phần chung một viền: nhãn (nền màu, viết hoa) và giá trị (nền trắng, font mono).
// Viền Figma (stroke trong, 1 px) vẽ bằng outline lệch vào trong: nằm trên nền hai phần con, không đổi chiều cao 20.
// gray dùng nền 100, viền 300 (ba màu kia 50, 200) để nhãn tách khỏi phần giá trị nền trắng.
const badgeDuoVariants = cva(
  "inline-flex w-fit max-w-full shrink-0 overflow-hidden rounded-sm text-xs font-medium whitespace-nowrap outline -outline-offset-1",
  {
    variants: {
      color: {
        brand: "outline-utility-brand-200",
        error: "outline-utility-red-200",
        success: "outline-utility-green-200",
        gray: "outline-utility-neutral-300",
      },
    },
    defaultVariants: { color: "brand" },
  }
)

const LABEL: Record<NonNullable<BadgeDuoProps["color"]>, string> = {
  brand: "bg-utility-brand-50 text-utility-brand-700",
  error: "bg-utility-red-50 text-utility-red-700",
  success: "bg-utility-green-50 text-utility-green-700",
  gray: "bg-utility-neutral-100 text-utility-neutral-700",
}

type BadgeDuoProps = Omit<React.ComponentProps<"span">, "color" | "children"> &
  VariantProps<typeof badgeDuoVariants> & {
    /** Phần trái, có màu; hiển thị viết hoa (text style Uppercase/Text xs-Medium). */
    label: React.ReactNode
    /** Phần phải, nền trắng, font mono cho số thẳng cột. */
    value: React.ReactNode
  }

function BadgeDuo({ className, color, label, value, ...props }: BadgeDuoProps) {
  const c = color ?? "brand"
  return (
    <span
      data-slot="badge-duo"
      data-color={c}
      className={cn(badgeDuoVariants({ color: c }), className)}
      {...props}
    >
      {/* Viết hoa bằng CSS: chữ gốc giữ nguyên để trình đọc màn hình không đánh vần. */}
      <span
        className={cn(SHARE_ROW, ONE_LINE, "px-md py-xxs uppercase", LABEL[c])}
      >
        {asWritten(label)}
      </span>
      <span
        className={cn(
          SHARE_ROW,
          ONE_LINE,
          "bg-primary px-md py-xxs font-mono text-utility-neutral-700"
        )}
      >
        {asWritten(value)}
      </span>
    </span>
  )
}

const BADGE_DUO_COLORS = ["brand", "error", "success", "gray"] as const

export { BadgeDuo, badgeDuoVariants, BADGE_DUO_COLORS }
export type { BadgeDuoProps }
