import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-19 (Figma CTA section 1365:198703, type split-image-04; chỉ có theme default): đệm trên dưới 96 (mobile 64), khung 1280 lề
// 20 (mobile 16). Thẻ nền bg-brand-section bo 24 (mobile 16), desktop cao 400: trái là chữ on-brand đệm 64 căn giữa dọc (tiêu đề Display
// md, mô tả Text xl cách 20, hai nút xl cách 48); phải là ảnh 480x400. Mobile: chữ đệm 40/24/48, tiêu đề Display sm, mô tả Text lg cách
// 16, nút xếp dọc tràn rộng (nút chính lên trên) cách 32; dưới là ảnh 361x280. Ảnh là ô nền bg-tertiary để trang trí (aria-hidden); thay
// bằng ảnh thật.

type CtaSplitImageCardProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSplitImageCard({
  title = "Give us a shot",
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
}: CtaSplitImageCardProps) {
  return (
    <section
      data-slot="cta-split-image-card"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-brand-section desktop:min-h-[400px] desktop:flex-row desktop:rounded-4xl desktop:shadow-xl print:break-inside-avoid forced-colors:border">
          <div className="flex flex-col gap-5xl px-4xl pt-6xl pb-7xl desktop:flex-1 desktop:justify-center desktop:gap-7xl desktop:p-8xl">
            <div className="flex flex-col gap-2xl tablet:gap-3xl">
              <h2 className="text-display-md font-semibold text-primary-on-brand">
                {title}
              </h2>
              <p className="text-lg text-tertiary-on-brand tablet:text-xl">
                {description}
              </p>
            </div>
            <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
              {secondaryAction}
              {primaryAction}
            </div>
          </div>
          <div
            aria-hidden="true"
            className="h-[280px] bg-tertiary desktop:h-auto desktop:w-[480px] desktop:shrink-0"
          />
        </div>
      </div>
    </section>
  )
}
