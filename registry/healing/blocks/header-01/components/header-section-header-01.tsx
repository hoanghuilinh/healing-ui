import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block header-01 (Figma Header section 1322:1923, alignment=center, actions=buttons): phần đầu trang con (About, Pricing, Blog).
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Chữ tối đa 768: subheading Text md Semibold (mobile sm) màu brand,
// cách tiêu đề 12; tiêu đề Display lg Semibold (48, mobile 36) là h1; mô tả Text xl (mobile lg) cách 24 (mobile 16).
// Hai nút xl cách chữ 48 (mobile 32): desktop cạnh nhau (Chat to sales trước), mobile xếp dọc tràn rộng, nút chính lên trên.
// theme brand: nền bg-brand-section, subheading text-secondary-on-brand, chữ on-brand.
type HeaderSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function HeaderSection({
  theme = "default",
  subheading = "About us",
  title = "About the company",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  primaryAction = <Button size="xl" render={<a href="#signup" />}>Get started</Button>,
  secondaryAction = (
    <Button size="xl" hierarchy="secondary" render={<a href="#sales" />}>
      Chat to sales
    </Button>
  ),
  className,
  ...props
}: HeaderSectionProps) {
  const brand = theme === "brand"
  return (
    <section data-theme={theme} className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:gap-7xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
          <div className="flex flex-col gap-xl">
            <p className={cn("text-sm font-semibold tablet:text-md", brand ? "text-secondary-on-brand" : "text-brand-secondary")}>{subheading}</p>
            <h1 className={cn("text-display-lg font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{title}</h1>
          </div>
          <p className={cn("text-lg tablet:text-xl", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{description}</p>
        </div>
        <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
          {secondaryAction}
          {primaryAction}
        </div>
      </div>
    </section>
  )
}
