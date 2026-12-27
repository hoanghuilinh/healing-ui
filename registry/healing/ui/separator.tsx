import * as React from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Separator theo Figma Separator 19170:207, gộp Divider 1252:126874 (docs/mapping/separator.md).
// Không children: đường trơn (Base UI Separator).
// Có children: đường, nội dung, đường (Divider single-line) hoặc dải nền (Divider background-fill).

type SeparatorTone = "default" | "subtle" | "strong" | "brand"
type SeparatorVariant = "line" | "band"
type SeparatorAlign = "center" | "start"

/** Màu đường: fill của khung 1 px như Figma. */
const TONE: Record<SeparatorTone, string> = {
  default: "bg-(--color-border-secondary)",
  subtle: "bg-(--color-border-tertiary)",
  strong: "bg-(--color-border-primary)",
  brand: "bg-(--color-border-brand)",
}

type SeparatorProps = Omit<
  React.ComponentProps<typeof SeparatorPrimitive>,
  "children" | "className"
> & {
  className?: string
  /** default (border-secondary) · subtle · strong · brand. */
  tone?: SeparatorTone
  /** Đường chỉ để trang trí: role="none", trình đọc bỏ qua. Không dùng khi có children. */
  decorative?: boolean
  /** Nội dung giữa đường (chữ, tiêu đề, nút). Chỉ cho hướng ngang. */
  children?: React.ReactNode
  /** Có children: line (hai đường hai bên) hoặc band (dải nền bg-secondary). */
  variant?: SeparatorVariant
  /** Có children: nội dung ở giữa hoặc đầu hàng. */
  align?: SeparatorAlign
}

function Separator({
  orientation = "horizontal",
  tone = "default",
  decorative = false,
  children,
  variant = "line",
  align = "center",
  className,
  ...props
}: SeparatorProps) {
  const hasContent = children != null && children !== false

  if (!hasContent) {
    return (
      <SeparatorPrimitive
        data-slot="separator"
        data-tone={tone}
        orientation={orientation}
        {...(decorative ? { role: "none", "aria-hidden": true } : {})}
        className={cn(
          "shrink-0",
          orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
          TONE[tone],
          className
        )}
        {...props}
      />
    )
  }

  // Có nội dung: khung là div thường (role separator không được chứa nút có focus),
  // hai đường aria-hidden, nội dung đọc và Tab bình thường.
  const line = (
    <span aria-hidden className={cn("h-px min-w-4 flex-1", TONE[tone])} />
  )
  // render, style dạng hàm của Base UI chỉ dùng cho đường trơn.
  const { render, style, ...divProps } = props
  void render

  return (
    <div
      data-slot="separator"
      data-variant={variant}
      data-tone={tone}
      className={cn(
        "flex w-full items-center gap-md text-sm font-medium text-tertiary",
        variant === "band" && "bg-secondary forced-edge",
        // band giữa: Divider background-fill (bo 8, đệm dọc 8). band đầu hàng: solid-text-divider
        // (vuông góc, đệm 20 và 6, chữ Text xs Medium viết hoa).
        variant === "band" &&
          (align === "center"
            ? "justify-center rounded-md px-md py-md"
            : "rounded-none px-3xl py-sm text-xs uppercase"),
        className
      )}
      style={typeof style === "function" ? undefined : style}
      {...(divProps as React.ComponentProps<"div">)}
    >
      {variant === "line" && align === "center" && line}
      <span data-slot="separator-content" className="flex shrink-0 items-center gap-md">
        {asWritten(children)}
      </span>
      {variant === "line" && line}
    </div>
  )
}

export { Separator }
export type { SeparatorProps, SeparatorTone, SeparatorVariant, SeparatorAlign }
