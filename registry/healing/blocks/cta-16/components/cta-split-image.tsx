import * as React from "react"

import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-16 (Figma CTA section 1365:198709, type split-image-01; chỉ có theme default): desktop chia đôi 720/720, nửa phải là ảnh cao
// trọn section; nửa trái đệm trên dưới 96, khung chữ 576 sát mép giữa (lề 20, đệm phải 32): tiêu đề Display lg, cách 32 là 3 dòng có dấu
// kiểm Text lg cách 20 thụt 16, cách 48 là hai nút xl. Mobile: đệm trên dưới 64, tiêu đề Display sm, dòng kiểm Text md cách 16 không thụt,
// nút xếp dọc tràn rộng (nút chính lên trên) cách 32; cách 48 là ảnh 361x280. Ảnh là ô nền bg-tertiary để trang trí (aria-hidden); thay
// bằng ảnh thật.

const ITEMS = [
  "30-day free trial",
  "Personalized onboarding",
  "Access to all features",
]

type CtaSplitImageProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  items?: React.ReactNode[]
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaSplitImage({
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
}: CtaSplitImageProps) {
  return (
    <section
      data-slot="cta-split-image"
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl desktop:flex-row desktop:gap-0 desktop:py-0",
        className
      )}
      {...props}
    >
      <div className="flex px-2xl tablet:px-3xl desktop:w-1/2 desktop:justify-end desktop:px-0 desktop:py-10xl">
        <div className="flex w-full min-w-0 flex-col gap-5xl desktop:w-[576px] desktop:justify-center desktop:gap-7xl desktop:px-3xl desktop:pe-[52px]">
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
        <div
          aria-hidden="true"
          className="h-[280px] bg-tertiary desktop:h-full desktop:min-h-[720px] desktop:print:min-h-[560px]"
        />
      </div>
    </section>
  )
}
