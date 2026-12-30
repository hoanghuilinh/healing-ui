import * as React from "react"

import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

import { QuoteImage } from "./quote-image"

// Block cta-22 (Figma CTA section 1375:201514, type split-image-quote-03; chỉ có theme default): như cta-20 nhưng ảnh nằm nửa trái;
// khung chữ 576 giữa nửa phải, đệm trái 32 (chữ rộng 544). Mobile như cta-20: chữ trên, ảnh dưới.

const ITEMS = [
  "30-day free trial",
  "Personalized onboarding",
  "Access to all features",
]

type CtaSplitImageQuoteReverseProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  title?: React.ReactNode
  items?: React.ReactNode[]
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSplitImageQuoteReverse({
  title = "Join 4,000+ startups growing with Healing UI",
  items = ITEMS,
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
}: CtaSplitImageQuoteReverseProps) {
  return (
    <section
      data-slot="cta-split-image-quote-reverse"
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl desktop:flex-row-reverse desktop:gap-0 desktop:py-0",
        className
      )}
      {...props}
    >
      <div className="flex px-2xl tablet:px-3xl desktop:w-1/2 desktop:justify-center desktop:py-10xl desktop:ps-0 min-[1280px]:pe-0">
        <div className="flex w-full min-w-0 flex-col gap-5xl desktop:w-[576px] desktop:justify-center desktop:gap-7xl desktop:ps-5xl">
          <div className="flex flex-col gap-5xl">
            <h2 className="text-display-md font-semibold text-primary desktop:text-display-lg">
              {title}
            </h2>
            <ul className="flex flex-col gap-2xl tablet:gap-3xl tablet:ps-2xl">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-xl text-md text-tertiary tablet:text-lg"
                >
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-primary text-(--color-check-icon-fg-brand)"
                  >
                    <CheckIcon className="size-4.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row tablet:flex-wrap">
            {secondaryAction}
            {primaryAction}
          </div>
        </div>
      </div>
      <div className="px-2xl tablet:px-3xl desktop:w-1/2 desktop:px-0">
        <QuoteImage
          variant="floating"
          className="desktop:min-h-[720px] desktop:print:min-h-[560px]"
        />
      </div>
    </section>
  )
}
