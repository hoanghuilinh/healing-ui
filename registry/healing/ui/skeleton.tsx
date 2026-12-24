import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Skeleton theo Figma Skeleton 15674:50 (shape × size) và Skeleton text 18851:201 (lines × size),
// docs/mapping/skeleton.md. Khối trang trí: aria-hidden; vùng chứa đặt aria-busy.
// Nhấp nháy bằng animate-pulse (2 giây một nhịp, dưới 3 lần mỗi giây); giảm chuyển động thì đứng yên.

type SkeletonShape = "line" | "circle" | "rectangle" | "square" | "pill"
type SkeletonSize = "sm" | "md" | "lg"
type SkeletonTextSize = "xs" | "sm" | "md" | "lg" | "xl"

const BASE = "block shrink-0 bg-tertiary motion-safe:animate-pulse forced-edge"

/** Cỡ đo từ Figma. line, pill, rectangle là rộng mặc định: ghi đè bằng className (w-full, w-40). */
const SHAPE_SIZE: Record<SkeletonShape, Record<SkeletonSize, string>> = {
  line: { sm: "h-2 w-30", md: "h-3 w-50", lg: "h-4 w-70" },
  circle: { sm: "size-6", md: "size-10", lg: "size-14" },
  // square: bo theo Avatar shape=rounded (6, 10, 14 px).
  square: { sm: "size-6 rounded-sm", md: "size-10 rounded-lg", lg: "size-14 rounded-[14px]" },
  pill: { sm: "h-6 w-16", md: "h-10 w-24", lg: "h-12 w-30" },
  rectangle: { sm: "h-20 w-30", md: "h-35 w-60", lg: "h-50 w-90" },
}

const SHAPE_RADIUS: Record<SkeletonShape, string> = {
  line: "rounded-full",
  circle: "rounded-full",
  square: "",
  pill: "rounded-full",
  rectangle: "rounded-md",
}

type SkeletonProps = React.ComponentProps<"span"> & {
  /** line (dòng chữ lẻ) · circle (avatar tròn, icon) · square (avatar rounded, Featured icon) · pill (Button, Badge) · rectangle (ảnh, biểu đồ). */
  shape?: SkeletonShape
  /** sm · md · lg theo Figma. */
  size?: SkeletonSize
}

function Skeleton({ shape = "line", size = "sm", className, ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden
      data-slot="skeleton"
      data-shape={shape}
      className={cn(BASE, SHAPE_RADIUS[shape], SHAPE_SIZE[shape][size], className)}
      {...props}
    />
  )
}

/** Dòng cao đúng line-height của Text xs đến xl; thanh xám căn giữa dòng. */
const TEXT_SIZE: Record<SkeletonTextSize, { line: string; bar: string }> = {
  xs: { line: "h-4", bar: "h-2" },
  sm: { line: "h-5", bar: "h-2.5" },
  md: { line: "h-6", bar: "h-3" },
  lg: { line: "h-7", bar: "h-3.5" },
  xl: { line: "h-7.5", bar: "h-4" },
}

type SkeletonTextProps = React.ComponentProps<"span"> & {
  /** Số dòng; nhiều dòng thì dòng cuối ngắn 60%. */
  lines?: number
  /** xs · sm · md · lg · xl: theo text style của chữ sẽ hiện. */
  size?: SkeletonTextSize
}

function SkeletonText({ lines = 1, size = "xs", className, ...props }: SkeletonTextProps) {
  const s = TEXT_SIZE[size]
  return (
    <span
      aria-hidden
      data-slot="skeleton-text"
      className={cn("flex w-full max-w-80 flex-col", className)}
      {...props}
    >
      {Array.from({ length: Math.max(1, lines) }, (_, i) => (
        <span key={i} className={cn("flex items-center", s.line)}>
          <span
            data-slot="skeleton"
            data-shape="line"
            className={cn(
              BASE,
              "rounded-full",
              s.bar,
              lines > 1 && i === lines - 1 ? "w-3/5" : "w-full"
            )}
          />
        </span>
      ))}
    </span>
  )
}

export { Skeleton, SkeletonText }
export type { SkeletonProps, SkeletonTextProps, SkeletonShape, SkeletonSize, SkeletonTextSize }
