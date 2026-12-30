import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { NotificationQueue } from "./notification-queue"

// Block cta-08 (Figma CTA section 1365:198712, type iphone-mockup-02; chỉ có theme default): chữ và hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) như cta-07 nhưng chữ rộng 480;
// cột phải là mảng bg-tertiary 588x560 (mobile tràn rộng 393x360, sát mép màn hình) chứa khung iPhone 314x640 cách trên 64 (mobile 284
// rộng cách trên 24), phần dưới máy bị cắt ở mép mảng. Desktop có thêm 4 thông báo (320 rộng, cách 12) lấn ra trái mảng 80, mờ dần.
// Hai nút hành động như các type screen-mockup.

type CtaIphoneNotificationsProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function CtaIphoneNotifications({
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
}: CtaIphoneNotificationsProps) {
  return (
    <section
      data-slot="cta-iphone-notifications"
      className={cn(
        "overflow-hidden bg-primary pt-8xl desktop:py-10xl desktop:print:py-7xl",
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
        <div className="relative -mx-2xl h-[360px] tablet:-mx-3xl desktop:mx-0 desktop:h-[560px] desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <div className="absolute inset-0 overflow-hidden bg-tertiary">
            <IphoneMockup className="absolute top-[24px] left-1/2 -translate-x-1/2 desktop:start-[270px] desktop:top-[68px] desktop:translate-x-0 min-[1280px]:start-[230px]">
              {screen}
            </IphoneMockup>
          </div>
          <NotificationQueue className="absolute -start-[40px] top-[204px] hidden desktop:flex min-[1280px]:-start-[80px]" />
        </div>
      </div>
    </section>
  )
}
