"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { withDefaults } from "@/registry/healing/lib/element"
import { asWritten, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"

// Figma FAB (16516:718). Bảng ánh xạ: docs/mapping/fab.md.
// Bóng: shadow-lg chồng shadow-xs-skeuomorphic; focus chỉ còn focus-ring-shadow-xs-skeuomorphic như Figma.
const fabVariants = cva(
  [
    "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
    "transition-[background-color,color,box-shadow,opacity] duration-100 outline-none motion-reduce:transition-none",
    "shadow-[var(--shadow-lg),var(--shadow-xs-skeuomorphic)] focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
    "data-disabled:pointer-events-none data-disabled:opacity-50",
    "[&_svg]:shrink-0 forced-edge hover:forced-hover forced-colors:before:hidden",
    RIM,
  ],
  {
    variants: {
      size: {
        sm: "h-10 gap-md rounded-(--button-radius-xl) text-sm [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-6",
        md: "h-14 gap-xl rounded-(--button-radius-2xl) text-md [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-6",
        lg: "h-24 gap-2xl rounded-(--fab-radius) text-display-xs [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-9",
      },
      kind: {
        brand: [
          "bg-brand-solid text-on-brand-solid hover:bg-brand-solid-hover forced-action",
          "before:bg-(image:--gradient-skeuomorphic-border) before:p-xxs",
          RIM_GRADIENT,
        ],
        secondary:
          "bg-brand-primary text-brand-secondary before:border before:border-brand-subtle hover:bg-primary-hover [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=spinner],&)_svg))]:text-fg-brand-primary",
      },
      extended: {
        false: "",
        true: "max-w-full",
      },
    },
    compoundVariants: [
      { size: "sm", extended: false, className: "w-10" },
      { size: "md", extended: false, className: "w-14" },
      { size: "lg", extended: false, className: "w-24" },
      { size: "sm", extended: true, className: "px-2xl" },
      { size: "md", extended: true, className: "px-3xl" },
      { size: "lg", extended: true, className: "px-5xl" },
    ],
    defaultVariants: { size: "sm", kind: "brand", extended: false },
  }
)

type FabProps = Omit<ButtonRootProps, "className" | "children"> &
  Omit<VariantProps<typeof fabVariants>, "extended"> & {
    className?: string
    /** Icon (bắt buộc), trang trí: aria-hidden. */
    icon: React.ReactElement
    /** Chữ bên phải icon (FAB mở rộng). Có chữ thì chữ là tên đọc. */
    children?: React.ReactNode
  }

/**
 * Nút nổi cho hành động chính của màn hình (Figma FAB).
 * Không có chữ thì bắt buộc aria-label. Vị trí (fixed, góc dưới phải) do nơi dùng đặt qua className.
 */
function Fab({ icon, size, kind, children, className, ...props }: FabProps) {
  const extended = children != null && children !== false
  return (
    <ButtonRoot
      data-slot="fab"
      data-kind={kind ?? "brand"}
      data-size={size ?? "sm"}
      data-extended={extended ? "" : undefined}
      className={cn(fabVariants({ size, kind, extended }), className)}
      {...props}
    >
      {withDefaults(icon, { "aria-hidden": true })}
      {extended && <span className={ONE_LINE} onPointerEnter={titleWhenCut}>{asWritten(children)}</span>}
    </ButtonRoot>
  )
}

export { Fab, fabVariants }
export type { FabProps }
