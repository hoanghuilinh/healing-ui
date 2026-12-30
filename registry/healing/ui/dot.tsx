import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"

// Một Dot cho cả hai component Figma (docs/mapping/dot.md):
// Dot công khai (17189:48207: size, color, showRing) và .Dot base (1046:12310: style solid, outline, highlighted).
// Chấm vẽ trên ::before; khung (8, 10, 12 như .Dot) do component cha thêm bằng padding, ví dụ className="p-px".
const variants = cva(
  "inline-flex shrink-0 before:block before:rounded-full before:content-['']",
  {
    variants: {
      size: {
        sm: "before:size-1.5",
        md: "before:size-2",
        lg: "before:size-2.5",
      },
      // Màu chấm là currentColor (utility 500); quầng highlighted cùng màu, bậc 100.
      color: {
        gray: "text-utility-neutral-500 before:ring-utility-neutral-100",
        brand: "text-utility-brand-500 before:ring-utility-brand-100",
        error: "text-utility-red-500 before:ring-utility-red-100",
        warning: "text-utility-yellow-500 before:ring-utility-yellow-100",
        success: "text-utility-green-500 before:ring-utility-green-100",
        slate: "text-utility-slate-500 before:ring-utility-slate-100",
        sky: "text-utility-sky-500 before:ring-utility-sky-100",
        blue: "text-utility-blue-500 before:ring-utility-blue-100",
        indigo: "text-utility-indigo-500 before:ring-utility-indigo-100",
        purple: "text-utility-purple-500 before:ring-utility-purple-100",
        pink: "text-utility-pink-500 before:ring-utility-pink-100",
        orange: "text-utility-orange-500 before:ring-utility-orange-100",
      },
      variant: {
        solid: "before:bg-current",
        outline:
          "before:bg-primary before:inset-ring before:inset-ring-(--color-border-secondary)",
        // Tương phản cao: quầng cùng màu chấm nên bỏ, còn lại như solid.
        highlighted: "before:bg-current forced-colors:before:ring-0",
      },
      ring: {
        // showRing: viền tách 2 px màu nền, khi chấm chồng lên icon, avatar.
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "highlighted", size: "sm", className: "before:ring-3" },
      { variant: "highlighted", size: "md", className: "before:ring-4" },
      { variant: "highlighted", size: "lg", className: "before:ring-[5px]" },
      {
        variant: ["solid", "outline"],
        ring: true,
        className: "before:ring-2 before:ring-(--color-bg-primary)",
      },
    ],
    defaultVariants: {
      size: "sm",
      color: "gray",
      variant: "solid",
      ring: false,
    },
  }
)

/** Class của chấm, đã gộp bằng cn: viền của ring thắng màu của variant. */
const dotVariants = (props?: Parameters<typeof variants>[0]) =>
  cn(variants(props))

type DotProps = Omit<React.ComponentProps<"span">, "children" | "color"> &
  VariantProps<typeof variants>

/** Chấm trạng thái, trang trí (aria-hidden): luôn có chữ đi kèm, màu không mang nghĩa một mình. */
function Dot({ className, size, color, variant, ring, ...props }: DotProps) {
  return (
    <span
      data-slot="dot"
      aria-hidden="true"
      className={cn(dotVariants({ size, color, variant, ring }), className)}
      {...props}
    />
  )
}

export { Dot, dotVariants }
export type { DotProps }
