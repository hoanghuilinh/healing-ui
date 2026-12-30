import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"

// Không có hình Figma. Như shadcn Marker: dòng trạng thái, ghi chú hệ thống, dòng có kẻ dưới, hoặc
// nhãn ngăn (ngày) giữa hội thoại. Màu, cỡ theo token Healing: chữ Text sm text-tertiary, icon 16 fg-quaternary,
// đường ngăn border-secondary (như Separator có chữ).

const markerVariants = cva(
  [
    "group/marker relative flex w-full min-h-4 items-center gap-md text-start text-sm text-tertiary",
    // Icon 16; icon có class cỡ riêng, icon của component khác (Link, Badge) giữ nguyên.
    "[&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=marker-],&)_svg))]:size-4",
    // Marker là link hoặc nút (render): gạch chân, đậm màu khi rê; vòng focus như Link.
    "[a]:underline [a]:underline-offset-3 [a]:hover:text-secondary [button]:cursor-pointer [button]:hover:text-secondary",
    "outline-none focus-visible:shadow-focus-ring [a]:rounded-xs [button]:rounded-xs",
  ],
  {
    variants: {
      variant: {
        default: "",
        // Dòng có kẻ dưới, giữ canh trái như default.
        border: "pb-md shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
        // Nhãn giữa hai đường (ngày, mốc): đường trang trí bằng pseudo-element, chữ đọc như nội dung thường.
        separator:
          "before:h-px before:min-w-0 before:flex-1 before:bg-(--color-border-secondary) after:h-px after:min-w-0 after:flex-1 after:bg-(--color-border-secondary)",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

type MarkerProps = useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>

/** Dòng đánh dấu trong hội thoại. role="status" cho trạng thái đang chạy; render={<a />} hoặc <button /> khi bấm được. */
function Marker({ className, variant = "default", render, ...props }: MarkerProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ className: cn(markerVariants({ variant }), className) }, props),
    render,
    state: { slot: "marker", variant },
  })
}

/** Icon trang trí (aria-hidden): 16 px, fg-quaternary. */
function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn("flex size-4 shrink-0 items-center justify-center text-fg-quaternary [&_svg]:size-4", className)}
      {...props}
    />
  )
}

/** Chữ của marker; trong separator thì ôm chữ, canh giữa. */
function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center",
        "*:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-secondary",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerIcon, MarkerContent, markerVariants }
export type { MarkerProps }
