import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"

// Block cta-07 (Figma CTA section 1365:198710, type iphone-mockup-01; chỉ có theme default): đệm trên dưới 96
// (mobile chỉ trên 64), khung 1280 lề 20 (mobile 16). Desktop: hai cột 588 cách 64; trái là chữ rộng 448 (tiêu đề Display lg, mô tả
// Text xl cách 24) và hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) cách 48; phải là khung iPhone 314x640 giữa cột trên mảng nền bg-secondary, phần dưới máy bị cắt ở mép
// section. Mobile: xếp dọc cách 64, tiêu đề Display sm, mô tả Text lg, hai nút xếp dọc; vùng máy cao 360, máy 284 rộng.
//
// Figma dùng huy hiệu App Store và Google Play (thương hiệu thật, xem FB-103); code thay bằng hai nút như các type screen-mockup.

type CtaIphoneProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function CtaIphone({
  title = "Growth performance tracking made easy",
  description = "Start your 30-day free trial today.",
  screen = <MockupDashboard />,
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
}: CtaIphoneProps) {
  return (
    <section
      data-slot="cta-iphone"
      className={cn(
        "overflow-hidden bg-primary pt-8xl desktop:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:w-[448px] desktop:gap-4xl">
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
        <div className="relative h-[360px] w-full desktop:h-[400px] desktop:w-[588px]">
          <div
            aria-hidden="true"
            className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:top-[80px] desktop:h-[480px] desktop:w-[532px]"
          />
          <IphoneMockup className="absolute top-0 left-1/2 -translate-x-1/2">
            {screen}
          </IphoneMockup>
        </div>
      </div>
    </section>
  )
}
