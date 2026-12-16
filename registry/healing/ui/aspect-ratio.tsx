import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Aspect ratio theo Figma 15237:8467 (docs/mapping/aspect-ratio.md, Claude tự duyệt theo A13, 17/12/2026).
// Như shadcn: khung giữ tỉ lệ bằng CSS aspect-ratio, nội dung (img, video, iframe) phủ kín.
// Figma bo góc 12 (radius-xl) và cắt phần tràn; đặt rounded="none" khi khung nằm sát mép thẻ.

type AspectRatioProps = React.ComponentProps<"div"> & {
  /** Tỉ lệ rộng / cao, ví dụ 16 / 9. Figma có 2.39/1, 2/1, 16/9, 3/2, 2/3, 1/1. Mặc định 1. */
  ratio?: number
  /** Bo góc: xl (12 px, mặc định như Figma) hoặc none. */
  rounded?: "xl" | "none"
}

function AspectRatio({ className, ratio = 1, rounded = "xl", style, ...props }: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ "--ratio": ratio, ...style } as React.CSSProperties}
      className={cn(
        "relative aspect-(--ratio) w-full overflow-hidden",
        rounded === "xl" && "rounded-xl",
        "[&>img]:absolute [&>img]:inset-0 [&>img]:size-full [&>img]:object-cover [&>video]:absolute [&>video]:inset-0 [&>video]:size-full [&>video]:object-cover [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:size-full",
        className
      )}
      {...props}
    />
  )
}

export { AspectRatio }
export type { AspectRatioProps }
