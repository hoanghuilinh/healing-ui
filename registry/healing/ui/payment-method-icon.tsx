import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Payment method icon theo Figma 1142:83268 (docs/mapping/payment-method-icon.md, Claude tự duyệt theo CLAUDE.md A13
// ngày 22/12/2026). Chỉ có hình thẻ trung tính (paymentMethod card, card-dark): logo hãng là nhãn hiệu của họ, dự án
// tự gắn bản được phép dùng qua children.
// A11y (Figma): cạnh chữ cùng nghĩa thì là hình trang trí (mặc định aria-hidden); đứng một mình thì truyền aria-label.

type PaymentMethodIconProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** card (xanh) · card-dark (đen). Bỏ qua khi có children. Mặc định card. */
  method?: "card" | "card-dark"
  /** sm 34 × 24 · md 46 × 32. Mặc định sm. */
  size?: "sm" | "md"
  /** Logo riêng (svg, img), nằm giữa thẻ, cao tối đa bằng thẻ trừ lề. */
  children?: React.ReactNode
}

/** Thẻ trắng có viền chứa hình phương thức thanh toán (Figma Payment method icon). */
function PaymentMethodIcon({
  method = "card",
  size = "sm",
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: PaymentMethodIconProps) {
  return (
    <span
      data-slot="payment-method-icon"
      data-size={size}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={cn(
        // Nền trắng ở cả sáng và tối để logo giữ đúng màu.
        "inline-flex shrink-0 items-center justify-center rounded-xs bg-fg-white inset-ring inset-ring-(--color-border-secondary)",
        size === "sm" ? "h-6 w-8.5 p-xs" : "h-8 w-11.5 p-sm",
        children &&
          "[&>:is(img,svg)]:max-h-full [&>:is(img,svg)]:max-w-full [&>img]:object-contain",
        className
      )}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 16"
          aria-hidden
          className={cn(
            "shrink-0",
            size === "sm" ? "h-3 w-4.5" : "h-4 w-6",
            method === "card-dark"
              ? "text-(--color-neutral-800)"
              : "text-(--color-blue-600)"
          )}
        >
          <rect width="24" height="16" rx="3" fill="currentColor" />
          <rect
            y="4"
            width="24"
            height="3"
            className="fill-(--color-white)"
            opacity="0.45"
          />
          <rect
            x="3"
            y="10.5"
            width="7"
            height="2"
            rx="1"
            className="fill-(--color-white)"
          />
        </svg>
      )}
    </span>
  )
}

export { PaymentMethodIcon }
export type { PaymentMethodIconProps }
