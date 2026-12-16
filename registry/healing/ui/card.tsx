import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Card theo Figma Card 16463:944 (style 6 × size 4 × selected × state) và Card header 1211:169,
// docs/mapping/card.md (Claude tự duyệt theo A13). Prop style của Figma đổi tên variant (style là prop của React).
// size đặt ở Card, phần con lấy padding qua biến CSS: --card-pad (thân), header và footer dọc ít hơn 4.

type CardVariant = "outline" | "elevated" | "filled" | "plain" | "tinted" | "brand"
type CardSize = "xs" | "sm" | "md" | "lg"

/** Padding 12, 16, 20, 24; bo radius-lg, xl, 2xl, 3xl (Figma 01/12/2026). */
const SIZE: Record<CardSize, string> = {
  xs: "rounded-lg [--card-pad:12px] [--card-gap:8px]",
  sm: "rounded-xl [--card-pad:16px] [--card-gap:12px]",
  md: "rounded-2xl [--card-pad:20px] [--card-gap:12px]",
  lg: "rounded-3xl [--card-pad:24px] [--card-gap:12px]",
}

/** Nền, viền, bóng; hover chỉ khi interactive (cả thẻ bấm được). */
const VARIANT: Record<CardVariant, { base: string; hover: string }> = {
  outline: { base: "border border-secondary bg-primary", hover: "hover:border-(--color-border-primary-hover)" },
  elevated: { base: "border border-secondary bg-primary shadow-sm", hover: "hover:shadow-md" },
  filled: { base: "bg-secondary", hover: "hover:bg-(--color-bg-secondary-hover)" },
  plain: { base: "bg-primary", hover: "hover:shadow-sm" },
  tinted: { base: "bg-brand-primary", hover: "hover:bg-(--color-bg-brand-secondary)" },
  brand: {
    base: "bg-brand-solid text-(--color-text-on-brand-solid) [--card-fg:var(--color-text-on-brand-solid)] [&_svg]:text-(--color-fg-on-brand-solid)",
    hover: "",
  },
}

type CardProps = React.ComponentProps<"div"> & {
  /** outline · elevated · filled · plain · tinted · brand (Figma style). */
  variant?: CardVariant
  /** xs · sm · md · lg: padding 12, 16, 20, 24. */
  size?: CardSize
  /** Thẻ đang chọn trong nhóm lựa chọn: viền border-brand 2 px (filled, plain chuyển nền bg-primary). Không có ở brand. */
  selected?: boolean
  /** Cả thẻ bấm được (một liên kết chính trong CardTitle): bật hover và vòng focus. */
  interactive?: boolean
}

function Card({ variant = "outline", size = "md", selected = false, interactive = false, className, ...props }: CardProps) {
  const v = VARIANT[variant]
  const isSelected = selected && variant !== "brand"
  return (
    <div
      data-slot="card"
      data-variant={variant}
      data-size={size}
      data-selected={isSelected ? "" : undefined}
      className={cn(
        "relative flex flex-col overflow-hidden text-primary",
        SIZE[size],
        v.base,
        interactive && [v.hover, variant === "elevated" ? "has-focus-visible:shadow-focus-ring-shadow-sm" : "has-focus-visible:shadow-focus-ring"],
        isSelected && "border-2 border-(--color-border-brand)",
        isSelected && (variant === "filled" || variant === "plain") && "bg-primary",
        className
      )}
      {...props}
    />
  )
}

type CardHeaderProps = React.ComponentProps<"div"> & {
  /** Đường kẻ dưới header (Figma showDivider, mặc định bật). */
  divider?: boolean
}

/** Tiêu đề, mô tả bên trái; CardAction bên phải. */
function CardHeader({ divider = true, className, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "flex items-start gap-2xl px-(--card-pad) py-[calc(var(--card-pad)-4px)]",
        divider && "border-b border-secondary",
        className
      )}
      {...props}
    />
  )
}

type CardTitleProps = React.ComponentProps<"h3"> & {
  /** Cấp heading (mặc định h3) để Card có tên đúng cấu trúc trang. */
  level?: 2 | 3 | 4 | 5 | 6
}

/** Text md Semibold. Card bấm được: đặt một liên kết ở đây, vùng bấm phủ cả thẻ (after:absolute inset-0). */
function CardTitle({ level = 3, className, ...props }: CardTitleProps) {
  const Heading = `h${level}` as const
  return (
    <Heading
      data-slot="card-title"
      className={cn(
        "text-md font-semibold text-(--card-fg,var(--color-text-primary))",
        "[&_a]:outline-none [&_a]:after:absolute [&_a]:after:inset-0 [&_a]:after:content-['']",
        className
      )}
      {...props}
    />
  )
}

/** Text sm Regular text-tertiary, cách tiêu đề 2. */
function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("mt-xxs text-sm text-(--card-fg,var(--color-text-tertiary))", className)}
      {...props}
    />
  )
}

/** Vùng tiêu đề, mô tả co giãn trong CardHeader. */
function CardHeading({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-heading" className={cn("flex min-w-0 flex-1 flex-col", className)} {...props} />
}

/** Nút, menu ở góc phải header (Figma Menu icon-simple, Button). */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("relative z-10 flex shrink-0 items-center gap-md", className)} {...props} />
}

/** Thân thẻ: padding và khoảng cách theo size. */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col gap-(--card-pad) p-(--card-pad) text-sm text-secondary [[data-variant=brand]_&]:text-inherit", className)}
      {...props}
    />
  )
}

/** Nút cuối thẻ, căn phải, có đường kẻ trên. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "relative z-10 mt-auto flex items-center justify-end gap-(--card-gap) border-t border-secondary px-(--card-pad) py-[calc(var(--card-pad)-4px)]",
        className
      )}
      {...props}
    />
  )
}

export { Card, CardHeader, CardHeading, CardTitle, CardDescription, CardAction, CardContent, CardFooter }
export type { CardProps, CardHeaderProps, CardTitleProps, CardVariant, CardSize }
