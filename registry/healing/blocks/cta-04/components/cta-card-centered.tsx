import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-04 (Figma CTA section 1624:435579, type card-vertical): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16);
// thẻ bo 16 nền bg-secondary đệm 64 (mobile trên dưới 40, hai bên 24), mọi thứ căn giữa: chữ tối đa 768 (tiêu đề Display md, mô tả
// Text xl cách 20; mobile Display sm, Text lg cách 16), hai nút xl cách 12, cách chữ 32. Mobile nút xếp dọc tràn rộng, nút chính lên
// trên; tiêu đề mobile bỏ "30-day" như Figma. theme brand: thẻ nền bg-brand-section, chữ on-brand.
type CtaCardCenteredProps = Omit<React.ComponentProps<"section">, "title"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaCardCentered({
  theme = "default",
  title = (
    <>
      Start your <span className="hidden tablet:inline">30-day </span>free trial
    </>
  ),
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
}: CtaCardCenteredProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      data-slot="cta-card-centered"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col items-center gap-5xl rounded-2xl px-4xl py-6xl text-center tablet:p-8xl print:break-inside-avoid",
            brand ? "bg-brand-section" : "bg-secondary"
          )}
        >
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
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
      </div>
    </section>
  )
}
