import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-01 (Figma CTA section 1365:198734, type simple-centered): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16),
// chữ giữa tối đa 768: tiêu đề Display md Semibold (36, mobile 30), mô tả Text xl (mobile lg) cách 20 (mobile 16); hai nút xl cách
// 12, cách chữ 32. Desktop nút cạnh nhau (Learn more trước), mobile xếp dọc tràn rộng, nút chính lên trên.
// theme brand: nền bg-brand-section, chữ on-brand.
type CtaSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSection({
  theme = "default",
  title = "Start your free trial",
  description = "Join over 4,000+ startups already growing with Healing UI.",
  primaryAction = <Button size="xl" render={<a href="#signup" />}>Get started</Button>,
  secondaryAction = (
    <Button size="xl" hierarchy="secondary" render={<a href="#learn-more" />}>
      Learn more
    </Button>
  ),
  className,
  ...props
}: CtaSectionProps) {
  const brand = theme === "brand"
  return (
    <section data-theme={theme} className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <h2 className={cn("text-display-md font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{title}</h2>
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
