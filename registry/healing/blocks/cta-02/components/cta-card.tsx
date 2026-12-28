import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-02 (Figma CTA section 1365:198734, type card-horizontal): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16);
// thẻ bo 16 nền bg-secondary đệm 64 (mobile trên dưới 40, hai bên 24). Desktop: chữ trái (tối đa 768) và hai nút xl cùng hàng cách 32;
// mobile: chữ trên nút, nút xếp dọc tràn rộng, nút chính lên trên. Tiêu đề Display md, mô tả Text xl (mobile lg).
// theme brand: thẻ nền bg-brand-section, chữ on-brand.
type CtaCardProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaCard({
  theme = "default",
  title = "Start your 30-day free trial",
  description = "Join over 4,000+ startups already growing with Healing UI.",
  primaryAction = <Button size="xl" render={<a href="#signup" />}>Get started</Button>,
  secondaryAction = (
    <Button size="xl" hierarchy="secondary" render={<a href="#learn-more" />}>
      Learn more
    </Button>
  ),
  className,
  ...props
}: CtaCardProps) {
  const brand = theme === "brand"
  return (
    <section data-theme={theme} className={cn("bg-primary py-8xl tablet:py-10xl", className)} {...props}>
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col gap-5xl rounded-2xl px-4xl py-6xl desktop:flex-row desktop:p-8xl print:break-inside-avoid",
            brand ? "bg-brand-section" : "bg-secondary"
          )}
        >
          <div className="flex max-w-[768px] flex-1 flex-col gap-2xl tablet:gap-3xl">
            <h2 className={cn("text-display-md font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{title}</h2>
            <p className={cn("text-lg tablet:text-xl", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{description}</p>
          </div>
          <div className="flex flex-col-reverse gap-xl tablet:flex-row tablet:self-start">
            {secondaryAction}
            {primaryAction}
          </div>
        </div>
      </div>
    </section>
  )
}
