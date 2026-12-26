"use client"

import { cn } from "@/registry/healing/lib/utils"
import { IconButton, type IconButtonProps } from "@/registry/healing/ui/icon-button"

// Figma: Button utility (8003:526508). Bảng ánh xạ: docs/mapping/button-utility.md.
// Nút icon nhỏ cho thanh công cụ, hàng bảng, trình soạn thảo, nút trong ô nhập. Dựng trên IconButton
// (cùng màu, viền, bóng, focus, tooltip); khác ở thang cỡ dưới control (20, 24, 28, 32) và chỉ ba hierarchy.

type ButtonUtilitySize = "4xs" | "3xs" | "2xs" | "xs"
type ButtonUtilityHierarchy = "secondary" | "tertiary" | "elevated"

// Cỡ, đệm, icon theo Figma: 4xs 20 (đệm 2), 3xs 24 (đệm 4), 2xs 28 (đệm 6), xs 32 (đệm 6, icon 20). Bo 6 mọi cỡ.
const SIZE: Record<ButtonUtilitySize, { base: "2xs" | "xs"; className: string }> = {
  "4xs": { base: "2xs", className: "size-5 p-xxs" },
  "3xs": { base: "2xs", className: "size-6 p-xs" },
  "2xs": { base: "2xs", className: "" },
  xs: { base: "xs", className: "p-sm [&_svg]:size-5" },
}

type ButtonUtilityProps = Omit<IconButtonProps, "size" | "hierarchy" | "tone" | "dot" | "count"> & {
  /** 4xs 20 · 3xs 24 · 2xs 28 (thường dùng) · xs 32. Mặc định 2xs. */
  size?: ButtonUtilitySize
  /** secondary: nền, viền, bóng · tertiary: phẳng (thanh công cụ, hàng bảng) · elevated: nổi trên canvas, bản đồ. */
  hierarchy?: ButtonUtilityHierarchy
}

/**
 * Nút icon nhỏ, luôn có tên (`accessibleLabel`) và tooltip. Nhiều nút liền nhau: đặt trong role="group" có aria-label; cả hàng một điểm Tab thì dùng Toolbar.
 * Cỡ 4xs (20) dưới vùng bấm 24: chỉ dùng khi tâm cách nút khác ít nhất 24 px.
 */
function ButtonUtility({ size = "2xs", hierarchy = "secondary", className, ...props }: ButtonUtilityProps) {
  const s = SIZE[size]
  return (
    <IconButton
      data-slot="button-utility"
      data-size={size}
      size={s.base}
      hierarchy={hierarchy}
      className={cn("rounded-(--button-radius-sm)", s.className, className)}
      {...props}
    />
  )
}

export { ButtonUtility }
export type { ButtonUtilityProps, ButtonUtilitySize, ButtonUtilityHierarchy }
