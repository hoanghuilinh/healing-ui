import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Icon ứng dụng mẫu (Figma "Company logo", style badge): ô vuông màu bo 25%, sáng dần xuống đáy, viền và bóng nổi, hình trắng ở giữa.
// Màu cố định, không đổi theo dark mode như logo thật. Cỡ do ô chứa đặt cho con đầu tiên của nó, nên thay cả component bằng
// <img alt=""> của logo thật thì không phải sửa gì thêm.

const COLORS = {
  black: "bg-(--color-neutral-950)",
  blue: "bg-(--color-blue-600)",
  green: "bg-(--color-green-700)",
  indigo: "bg-(--color-indigo-700)",
  pink: "bg-(--color-pink-600)",
  purple: "bg-(--color-purple-600)",
  sky: "bg-(--color-sky-600)",
  violet: "bg-(--color-violet-700)",
}

export type AppIconColor = keyof typeof COLORS

type AppIconProps = React.ComponentProps<"span"> & { color: AppIconColor }

export function AppIcon({ color, className, ...props }: AppIconProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="app-icon"
      className={cn(
        "flex size-12 items-center justify-center rounded-[25%] bg-linear-to-b from-transparent to-(--color-white)/12 text-fg-white shadow-xs-skeuomorphic [&>svg]:size-[62%]",
        COLORS[color],
        className
      )}
      {...props}
    />
  )
}
