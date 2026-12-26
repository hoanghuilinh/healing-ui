import type { ComponentProps } from "react"

import { cn } from "@/registry/healing/lib/utils"

/** Nội dung rộng nhất 1280, canh giữa trang. Đặt cho cả phần thân trang để thẳng hàng với thanh đầu. */
export const HEADER_CONTAINER =
  "mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding)"

type HeaderRowProps = ComponentProps<"div"> & {
  /** Đường kẻ dưới, chạy hết bề ngang trang. Mặc định có. */
  divider?: boolean
}

// Một hàng của thanh đầu ứng dụng, cao 64.
export function HeaderRow({
  divider = true,
  className,
  ...props
}: HeaderRowProps) {
  return (
    <div
      className={cn(
        divider &&
          "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
      )}
    >
      <div
        className={cn(
          HEADER_CONTAINER,
          "flex h-16 items-center gap-2xl",
          className
        )}
        {...props}
      />
    </div>
  )
}
