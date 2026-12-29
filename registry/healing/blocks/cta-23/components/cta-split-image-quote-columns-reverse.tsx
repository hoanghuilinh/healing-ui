import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

import { QuoteImage } from "./quote-image"

// Block cta-23 (Figma CTA section 1375:201710, type split-image-quote-04; chỉ có theme default): như cta-21 nhưng ảnh ở cột trái.
// Mobile như cta-21: chữ trên, ảnh dưới.

type CtaSplitImageQuoteColumnsReverseProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSplitImageQuoteColumnsReverse({
  title = "Join 4,000+ startups growing with Healing UI",
  description = "Start your 30-day free trial today.",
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
}: CtaSplitImageQuoteColumnsReverseProps) {
  return (
    <section
      data-slot="cta-split-image-quote-columns-reverse"
      className={cn(
        "bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row-reverse desktop:items-center desktop:gap-8xl">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <h2 className="text-display-md font-semibold text-primary desktop:text-display-lg">
              {title}
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row tablet:flex-wrap">
            {secondaryAction}
            {primaryAction}
          </div>
        </div>
        <QuoteImage
          variant="flush"
          className="desktop:min-h-[720px] desktop:w-[588px] desktop:min-w-0 desktop:print:min-h-[560px]"
        />
      </div>
    </section>
  )
}
