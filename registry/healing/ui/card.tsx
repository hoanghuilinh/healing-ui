import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Card theo Figma Card 16463:944 (style 6 × size 4 × selected × state) và Card header 1211:169,
// docs/mapping/card.md. Prop style của Figma đổi tên variant (style là prop của React).
// size đặt ở Card, phần con lấy padding qua biến CSS: --card-pad (thân), header và footer dọc ít hơn 4.

type CardVariant = "outline" | "elevated" | "filled" | "plain" | "tinted" | "brand"
type CardSize = "xs" | "sm" | "md" | "lg"

/** Padding 12, 16, 20, 24; bo radius-lg, xl, 2xl, 3xl (Figma). */
const SIZE: Record<CardSize, string> = {
  xs: "rounded-lg [--card-pad:12px] [--card-gap:8px]",
  sm: "rounded-xl [--card-pad:16px] [--card-gap:12px]",
  md: "rounded-2xl [--card-pad:20px] [--card-gap:12px]",
  lg: "rounded-3xl [--card-pad:24px] [--card-gap:12px]",
}

// Trên nền brand: nút trong suốt ở góc header (menu ⋮) có chữ, icon màu trắng như Figma, rê chuột thì sáng lên. Phần có nền riêng (Badge, Featured
// icon, nút khác) giữ màu của nó; icon đặt thẳng trong thẻ theo màu chữ.
const ON_BRAND = [
  "[&_:is([data-slot=card-action],[data-slot=card-corner-action])_[data-hierarchy=tertiary]]:text-(--color-text-on-brand-solid) [&_:is([data-slot=card-action],[data-slot=card-corner-action])_[data-hierarchy=tertiary]_[data-slot=button-icon]]:text-(--color-fg-on-brand-solid)",
  "[&_:is([data-slot=card-action],[data-slot=card-corner-action])_[data-hierarchy=tertiary]]:hover:bg-overlay-ghost-hover [&_:is([data-slot=card-action],[data-slot=card-corner-action])_[data-hierarchy=tertiary]]:active:bg-overlay-ghost-hover",
  "[&_:is([data-slot=card-action],[data-slot=card-corner-action])_[data-hierarchy=tertiary]]:focus-visible:bg-overlay-ghost-hover [&_:is([data-slot=card-action],[data-slot=card-corner-action])_[data-hierarchy=tertiary]]:focus-visible:shadow-focus-ring-inverse",
]

/** Nền, viền, bóng; hover chỉ khi interactive (cả thẻ bấm được). */
const VARIANT: Record<CardVariant, { base: string | string[]; hover: string }> = {
  outline: { base: "border border-secondary bg-primary [--card-bw:1px]", hover: "hover:border-(--color-border-primary-hover)" },
  elevated: { base: "border border-secondary bg-primary shadow-sm [--card-bw:1px]", hover: "hover:shadow-md" },
  filled: { base: "bg-secondary forced-edge", hover: "hover:bg-(--color-bg-secondary-hover)" },
  plain: { base: "bg-primary forced-edge", hover: "hover:shadow-sm" },
  tinted: { base: "bg-brand-primary forced-edge", hover: "hover:bg-(--color-bg-brand-secondary)" },
  brand: {
    base: [
      "bg-brand-solid text-(--color-text-on-brand-solid) [--card-fg:var(--color-text-on-brand-solid)] [&_[data-slot=card-footer]]:border-(--color-bg-brand-solid-hover) [&_[data-slot=card-header]]:border-(--color-bg-brand-solid-hover)",
      ...ON_BRAND,
    ],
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
        // Trên giấy thẻ không bị chia đôi: thẻ nằm trong lưới rơi vào mép tờ thì Chrome in mất chữ, mất nút ở cuối thẻ. Thẻ dài hơn một tờ vẫn
        // sang tờ sau: overflow-clip thay cho hidden, vì khung flex có hidden thì Firefox cắt ngang dòng chữ ở mép tờ.
        "relative flex flex-col overflow-hidden text-primary print:break-inside-avoid print:overflow-clip",
        // Thẻ chứa bảng: rộng theo bảng để không cắt mất cột, chia được giữa hai hàng của bảng.
        "print:has-[[data-slot=table-container]]:break-inside-auto print:has-[[data-slot=table-container]]:w-fit print:has-[[data-slot=table-container]]:min-w-full print:has-[[data-slot=table-container]]:overflow-visible",
        SIZE[size],
        v.base,
        interactive && [v.hover, "hover:forced-hover", variant === "elevated" ? "has-focus-visible:shadow-focus-ring-shadow-sm" : "has-focus-visible:shadow-focus-ring"],
        // Figma: viền chọn 2 px vẽ đè (stroke không chiếm chỗ), thẻ không đổi cỡ khi chọn.
        isSelected &&
          "border-0 [--card-bw:0px] after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-[inherit] after:border-2 after:border-(--color-border-brand)",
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
        // Figma breakpoint mobile: CardAction wrap xuống dòng riêng, menu vẫn cạnh tiêu đề.
        "flex items-start gap-2xl px-(--card-pad) py-[calc(var(--card-pad)-4px)] max-tablet:flex-wrap",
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
function CardTitle({ level = 3, className, children, ...props }: CardTitleProps) {
  const Heading = `h${level}` as const
  return (
    <Heading
      data-slot="card-title"
      className={cn(
        "min-w-0 text-md font-semibold text-(--card-fg,var(--color-text-primary))",
        "[&_a]:outline-none [&_a]:after:absolute [&_a]:after:inset-0 [&_a]:after:content-['']",
        className
      )}
      {...props}
    >
      {asWritten(children)}
    </Heading>
  )
}

/** Text sm Regular text-tertiary, cách tiêu đề 2. Chứa được vài đoạn văn, danh sách. */
function CardDescription({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("mt-xxs text-sm text-(--card-fg,var(--color-text-tertiary))", className)}
      {...props}
    >
      {asWritten(children)}
    </div>
  )
}

/** Vùng tiêu đề, mô tả co giãn trong CardHeader. */
function CardHeading({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-heading" className={cn("flex min-w-0 flex-1 flex-col", className)} {...props} />
}

type CardActionProps = React.ComponentProps<"div"> & {
  /** Dưới tablet (768 px) xuống một dòng riêng dưới tiêu đề (Figma Card header breakpoint mobile). Dùng cho nhóm nút; menu giữ wrap false. */
  wrap?: boolean
}

/** Nút, menu ở góc phải header (Figma Menu icon-simple, Button). */
function CardAction({ wrap = false, className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "relative z-10 flex shrink-0 items-center gap-xl",
        wrap && "max-tablet:order-last max-tablet:basis-full max-tablet:flex-wrap",
        className
      )}
      {...props}
    />
  )
}

/** Avatar cạnh tiêu đề (Figma Card header avatar=true): bọc Avatar và CardHeading, cách 8. */
function CardHeaderMedia({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header-media" className={cn("flex min-w-0 flex-1 items-start gap-md", className)} {...props} />
}

/** Menu góc phải khi không có header (Figma showCornerAction): cách mép ngoài (tính cả viền) bằng padding dọc của header. */
function CardCornerAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-corner-action"
      className={cn("absolute top-[calc(var(--card-pad)-4px-var(--card-bw,0px))] end-[calc(var(--card-pad)-4px-var(--card-bw,0px))] z-10 flex", className)}
      {...props}
    />
  )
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

/** Nút cuối thẻ, căn phải, có đường kẻ trên. Thẻ hẹp thì nút xuống dòng. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "relative z-10 mt-auto flex flex-wrap items-center justify-end gap-(--card-gap) border-t border-secondary px-(--card-pad) py-[calc(var(--card-pad)-4px)]",
        className
      )}
      {...props}
    />
  )
}

export { Card, CardHeader, CardHeaderMedia, CardHeading, CardTitle, CardDescription, CardAction, CardCornerAction, CardContent, CardFooter }
export type { CardProps, CardHeaderProps, CardActionProps, CardTitleProps, CardVariant, CardSize }
