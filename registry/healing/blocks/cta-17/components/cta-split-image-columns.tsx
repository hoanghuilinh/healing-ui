import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-17 (Figma CTA section 1365:198707, type split-image-02; chỉ có theme default): đệm trên dưới 96 (mobile 64), khung 1280 lề
// 20 (mobile 16). Desktop: hai cột 588 cách 64; trái là chữ căn giữa dọc (tiêu đề Display lg, mô tả Text xl cách 24, hai nút xl cách
// 48); phải là ảnh 588x592. Mobile: tiêu đề Display sm, mô tả Text lg cách 16, nút xếp dọc tràn rộng (nút chính lên trên) cách 32; cách
// 48 là ảnh 361x280. Ảnh là ô nền bg-tertiary để trang trí (aria-hidden); thay bằng ảnh thật.

type CtaSplitImageColumnsProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSplitImageColumns({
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
}: CtaSplitImageColumnsProps) {
  return (
    <section
      data-slot="cta-split-image-columns"
      className={cn(
        "bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:gap-8xl">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <h2 className="text-display-md font-semibold text-primary desktop:text-display-lg">
              {title}
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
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
          className="h-[280px] bg-tertiary desktop:h-[592px] desktop:w-[588px] desktop:min-w-0"
        />
      </div>
    </section>
  )
}
