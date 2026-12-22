import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-03 (Figma CTA section 1365:198680, type simple-left): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Desktop: chữ trái rộng 768 (tiêu đề Display md, mô tả Text xl cách 20) và hai nút xl cách 12 dồn phải, cùng mép trên; mobile xếp
// dọc cách 32, tiêu đề Display sm, mô tả Text lg cách 16, nút xếp dọc tràn rộng, nút chính lên trên.
// theme brand: nền bg-brand-section, chữ on-brand.
type CtaLeftProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaLeft({
  theme = "default",
  title = "Start your free trial",
  description = "Join over 4,000+ startups already growing with Healing UI.",
  primaryAction = (
    <Button size="xl" render={<a href="#signup" />}>
      Get started
    </Button>
  ),
  secondaryAction = (
    <Button size="xl" hierarchy="secondary" render={<a href="#learn-more" />}>
      Learn more
    </Button>
  ),
  className,
  ...props
}: CtaLeftProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      data-slot="cta-left"
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-start desktop:justify-between">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:w-[768px]">
          <h2
            className={cn(
              "text-display-md font-semibold",
              brand ? "text-primary-on-brand" : "text-primary"
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
          {secondaryAction}
          {primaryAction}
        </div>
      </div>
    </section>
  )
}
