import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-18 (Figma CTA section 1365:198705, type split-image-03; chỉ có theme default): phần trên nền bg-secondary đệm trên 96, dưới
// 160 (mobile 64, 112): chữ căn giữa rộng 768 (dòng phụ Text md brand cách 12, tiêu đề Display md, mô tả Text xl cách 20), hai nút xl giữa cách 32. Phần dưới là ảnh
// 1240x516 trong khung 1280 lề 20, kéo lên đè 96 vào nền xám, đệm dưới 96. Mobile: chữ căn trái, tiêu đề Display sm (bỏ "30-day"), mô tả
// Text lg cách 16, nút xếp dọc tràn rộng (nút chính lên trên); ảnh 361x280 đè lên 64, đệm dưới 64. Ảnh là ô nền bg-tertiary để trang trí
// (aria-hidden); thay bằng ảnh thật.

type CtaSplitImageCenteredProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSplitImageCentered({
  subheading = "Get started",
  title = (
    <>
      Start your<span className="hidden tablet:inline"> 30-day</span> free trial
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
}: CtaSplitImageCenteredProps) {
  return (
    <section
      data-slot="cta-split-image-centered"
      className={cn("bg-primary pb-8xl tablet:pb-10xl", className)}
      {...props}
    >
      <div className="bg-secondary pt-8xl pb-[112px] tablet:pt-10xl tablet:pb-[160px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5xl px-2xl tablet:items-center tablet:px-3xl tablet:text-center">
          <div className="flex flex-col gap-2xl tablet:w-full tablet:max-w-[768px] tablet:gap-3xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                {subheading}
              </p>
              <h2 className="text-display-md font-semibold text-primary">
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
            {secondaryAction}
            {primaryAction}
          </div>
        </div>
      </div>
      <div className="mx-auto -mt-8xl w-full max-w-[1280px] px-2xl tablet:-mt-10xl tablet:px-3xl">
        <div
          aria-hidden="true"
          className="h-[280px] bg-tertiary desktop:h-[516px]"
        />
      </div>
    </section>
  )
}
