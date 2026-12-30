import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"

// Block cta-09 (Figma CTA section 1365:198714, type iphone-mockup-03; chỉ có theme default): chữ và hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) như cta-07 nhưng chữ rộng 480;
// cột phải là mảng bg-tertiary 588x512 (mobile tràn rộng 393x360) chứa hai khung iPhone chồng lệch: sau ở (48, 112), trước ở (226, 48),
// rộng 314 (mobile 268 ở (16, 56) và (109, 24)); phần thừa bị cắt ở mép mảng.
// Hai nút hành động như các type screen-mockup.

type CtaIphonesProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy trước; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
  /** Nội dung màn hình máy sau; mặc định là dashboard mẫu. */
  backScreen?: React.ReactNode
}

export function CtaIphones({
  title = "Growth performance tracking made easy",
  description = "Start your 30-day free trial today.",
  screen = <MockupDashboard />,
  backScreen = <MockupDashboard />,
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
}: CtaIphonesProps) {
  return (
    <section
      data-slot="cta-iphones"
      className={cn(
        "overflow-hidden bg-primary pt-8xl desktop:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:w-[480px] desktop:gap-4xl">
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
        <div className="relative -mx-2xl h-[360px] overflow-hidden bg-tertiary tablet:-mx-3xl tablet:h-[512px] desktop:mx-0 desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <IphoneMockup className="absolute start-[calc(50%-180.5px)] top-[56px] w-[268px] tablet:start-[calc(50%-246px)] tablet:top-[112px] tablet:w-[314px] desktop:start-[48px]">
            {backScreen}
          </IphoneMockup>
          <IphoneMockup className="absolute start-[calc(50%-87.5px)] top-[24px] w-[268px] tablet:start-[calc(50%-68px)] tablet:top-[48px] tablet:w-[314px] desktop:start-[226px]">
            {screen}
          </IphoneMockup>
        </div>
      </div>
    </section>
  )
}
