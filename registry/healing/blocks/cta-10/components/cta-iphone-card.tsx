import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { NotificationQueue } from "./notification-queue"

// Block cta-10 (Figma CTA section 1365:198716, type iphone-mockup-04; chỉ có theme default): đệm trên dưới 96 (mobile 64), khung
// 1280 lề 20 (mobile 16). Thẻ nền bg-brand-section bo 24 (mobile 16), desktop cao 480 chia hai nửa 620: trái là chữ on-brand (tiêu đề
// Display md, mô tả Text xl cách 20, hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) cách 48, đệm 64, căn giữa dọc); phải là khung iPhone 314 ở (236, 40) bị cắt ở mép thẻ và
// 4 thông báo lấn sang trái. Mobile: chữ đệm 40/24/48, tiêu đề Display sm; vùng máy cao 280, máy 268 rộng, không thông báo.
// Hai nút hành động như các type screen-mockup.

type CtaIphoneCardProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function CtaIphoneCard({
  title = "Start your free trial",
  description = "Personal performance tracking made easy.",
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
}: CtaIphoneCardProps) {
  return (
    <section
      data-slot="cta-iphone-card"
      className={cn("bg-primary py-8xl desktop:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-brand-section desktop:min-h-[480px] desktop:flex-row desktop:rounded-4xl desktop:shadow-xl print:break-inside-avoid forced-colors:border">
          <div className="flex flex-col gap-5xl px-4xl pt-6xl pb-7xl desktop:w-[620px] desktop:justify-center desktop:gap-7xl desktop:p-8xl">
            <div className="flex flex-col gap-2xl desktop:gap-3xl">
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
          <div className="relative h-[280px] desktop:h-auto desktop:w-[620px] print:break-inside-avoid">
            <IphoneMockup className="absolute top-0 left-1/2 w-[268px] -translate-x-1/2 desktop:start-[236px] desktop:top-[40px] desktop:w-[314px] desktop:translate-x-0">
              {screen}
            </IphoneMockup>
            <NotificationQueue className="absolute -start-[8px] top-[116px] hidden desktop:flex" />
          </div>
        </div>
      </div>
    </section>
  )
}
