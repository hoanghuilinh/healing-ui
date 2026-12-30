import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { ScreenMockup } from "./screen-mockup"

// Block cta-14 (Figma CTA section 1365:198719, type screen-mockup-04; chỉ có theme default): đệm trên dưới 96
// (mobile 64). Thẻ bg-secondary bo 24 (mobile 16), desktop cao 480 chia hai nửa 620: trái là chữ (tiêu đề Display md, mô tả Text xl
// cách 20, hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) cách 48, đệm 64); phải là khung màn hình 768 ở (48, 48) bị cắt ở mép thẻ. Mobile: chữ đệm 40/24/48, vùng màn hình
// cao 208 với khung 342 ở (24, 0) bị cắt ở mép phải và dưới thẻ.

type CtaScreenCardProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function CtaScreenCard({
  title = "Join 4,000+ startups growing with Healing UI",
  description = "Start your 30-day free trial today.",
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
}: CtaScreenCardProps) {
  return (
    <section
      data-slot="cta-screen-card"
      className={cn("bg-primary py-8xl desktop:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-secondary desktop:min-h-[480px] desktop:flex-row desktop:rounded-4xl print:break-inside-avoid forced-colors:border">
          <div className="flex flex-col gap-5xl px-4xl pt-6xl pb-7xl desktop:w-[620px] desktop:shrink-0 desktop:justify-center desktop:gap-7xl desktop:p-8xl">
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
          <div className="relative h-[208px] tablet:h-[400px] desktop:h-auto desktop:flex-1 print:break-inside-avoid">
            <ScreenMockup
              screen={screen}
              className="absolute start-[24px] top-0 w-[342px] [--mockup-scale:calc(342/1216)] tablet:w-[1024px] tablet:[--mockup-scale:calc(1024/1216)] desktop:start-[48px] desktop:top-[48px] desktop:w-[768px] desktop:[--mockup-scale:calc(768/1216)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
