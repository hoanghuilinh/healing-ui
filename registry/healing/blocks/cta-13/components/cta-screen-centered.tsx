import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { ScreenMockup } from "./screen-mockup"

// Block cta-13 (Figma CTA section 1365:198721, type screen-mockup-03; chỉ có theme default): desktop đệm trên 96,
// dưới 0; chữ căn giữa rộng 768 (tiêu đề Display md, mô tả Text xl cách 20), hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) giữa cách 32; cách 64 là khung màn hình cỡ
// gốc 1216 bị cắt còn 400 ở mép dưới section. Mobile: đệm trên dưới 64, chữ cũng căn giữa, khung màn hình 343 trọn vẹn.

type CtaScreenCenteredProps = Omit<React.ComponentProps<"section">, "title"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function CtaScreenCentered({
  title = (
    <>
      Start your<span className="hidden tablet:inline"> 30-day</span> free trial
    </>
  ),
  description = "Join over 4,000+ startups already growing with Healing UI.",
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
}: CtaScreenCenteredProps) {
  return (
    <section
      data-slot="cta-screen-centered"
      className={cn(
        "overflow-hidden bg-primary py-8xl desktop:pt-10xl desktop:pb-0",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl">
        <div className="mx-auto flex w-full max-w-[768px] flex-col items-center gap-5xl text-center">
          <div className="flex flex-col gap-2xl desktop:gap-3xl">
            <h2 className="text-display-md font-semibold text-primary">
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
        <div className="flex items-start justify-center desktop:h-[400px] desktop:overflow-hidden print:break-inside-avoid">
          <ScreenMockup
            screen={screen}
            className="w-[343px] [--mockup-scale:calc(343/1216)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1216px] desktop:[--mockup-scale:1]"
          />
        </div>
      </div>
    </section>
  )
}
