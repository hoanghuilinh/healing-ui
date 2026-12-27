import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

/** Nền ô cờ cho màu trong suốt: trắng và đen 10%, giống nhau ở giao diện sáng, tối (Figma) và tương phản cao để màu nhìn không bị lệch. */
const COLOR_CHECKER =
  "bg-(--color-white) bg-[repeating-conic-gradient(color-mix(in_srgb,var(--color-black)_10%,transparent)_0_25%,transparent_0_50%)] bg-size-[8px_8px]"

/**
 * Ô màu (Figma Color swatch): tròn, viền trong alpha-black-10 để màu sáng vẫn thấy mép; nền ô cờ khi trong suốt.
 * color nhận mọi giá trị của background: mã màu, biến CSS, gradient.
 */
function ColorSwatch({
  color,
  className,
  ...props
}: React.ComponentProps<"span"> & { color: string }) {
  return (
    <span
      data-slot="color-swatch"
      aria-hidden
      className={cn(
        // Tương phản cao: giữ nguyên màu của ô (màu là nội dung), chỉ đổi viền sang màu hệ thống.
        "forced-color-adjust-none forced-colors:after:inset-ring-[CanvasText]",
        "relative inline-block size-5 shrink-0 overflow-hidden rounded-full",
        COLOR_CHECKER,
        "after:absolute after:inset-0 after:rounded-full after:inset-ring after:inset-ring-(--color-alpha-black-10) after:content-['']",
        className
      )}
      {...props}
    >
      <span className="absolute inset-0" style={{ background: color }} />
    </span>
  )
}

export { COLOR_CHECKER, ColorSwatch }
