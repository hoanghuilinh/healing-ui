import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { ScreenMockup } from "./screen-mockup"

const ITEMS = [
  "Latest releases and tips",
  "Our favorite articles each week",
  "Exclusive interviews with great people",
]

// Block cta-11 (Figma CTA section 1365:198725, type screen-mockup-01; chỉ có theme default): đệm trên dưới 96
// (mobile 64), khung 1280 lề 20 (mobile 16). Desktop: cột trái 588 (tiêu đề Display lg, 3 dòng có dấu kiểm Text lg cách 20 thụt 16,
// hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) cách 48); cột phải cao 512 chứa khung màn hình 1024 tràn ra phải, bị cắt ở mép section. Mobile: tiêu đề Display sm, dòng
// kiểm Text md cách 16 thụt 8 (Text lg như desktop thì dòng cuối xuống dòng ở 393); khung màn hình 343 giữa, dưới phần chữ cách 64.

type CtaScreenProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  /** Các dòng lợi ích có dấu kiểm. */
  items?: string[]
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function CtaScreen({
  title = "Join 4,000+ startups growing with Healing UI",
  items = ITEMS,
  screen = <MockupDesktopDashboard />,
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
}: CtaScreenProps) {
  return (
    <section
      data-slot="cta-screen"
      className={cn(
        "overflow-hidden bg-primary py-8xl desktop:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-5xl">
            <h2 className="text-display-md font-semibold text-primary desktop:text-display-lg">
              {title}
            </h2>
            <ul className="flex flex-col gap-2xl ps-md tablet:gap-3xl tablet:ps-2xl">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-xl text-md text-tertiary tablet:text-lg"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center">
                    <CheckIcon className="size-5 text-fg-brand-primary" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
            {secondaryAction}
            {primaryAction}
          </div>
        </div>
        <div className="flex justify-center desktop:h-[512px] desktop:w-[588px] desktop:min-w-0 desktop:justify-start print:break-inside-avoid">
          <ScreenMockup
            screen={screen}
            className="w-[343px] [--mockup-scale:calc(343/1216)] desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/1216)]"
          />
        </div>
      </div>
    </section>
  )
}
