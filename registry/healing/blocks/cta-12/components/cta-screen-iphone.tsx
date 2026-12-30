import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenPlain } from "./screen-mockup"

// Block cta-12 (Figma CTA section 1365:198723, type screen-mockup-02; chỉ có theme default): cột trái 588, chữ rộng 480 (tiêu
// đề Display lg, mô tả Text xl cách 24, hai nút xl (Learn more, Get started; mobile xếp dọc tràn rộng, nút chính lên trên) cách 48); cột phải cao 568: màn hình phẳng 3:2 rộng 768 ở (96, 0) tràn ra phải bị cắt
// ở mép section, khung iPhone 244 ở (0, 72) đè lên. Mobile giống cta-07: mảng nền bg-secondary và khung iPhone 284, vùng cao 360.

type CtaScreenIphoneProps = React.ComponentProps<"section"> & {
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  phoneScreen?: React.ReactNode
}

export function CtaScreenIphone({
  title = "Join 4,000+ startups growing with Healing UI",
  description = "Start your 30-day free trial today.",
  screen = <MockupDesktopDashboard />,
  phoneScreen = <MockupDashboard />,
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
}: CtaScreenIphoneProps) {
  return (
    <section
      data-slot="cta-screen-iphone"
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
        <div className="relative h-[360px] w-full desktop:h-[568px] desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <div
            aria-hidden="true"
            className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:hidden rtl:-scale-x-100"
          />
          <ScreenPlain
            screen={screen}
            className="absolute start-[96px] top-0 hidden desktop:block"
          />
          <IphoneMockup className="absolute top-0 left-1/2 -translate-x-1/2 desktop:start-0 desktop:top-[72px] desktop:w-[244px] desktop:translate-x-0">
            {phoneScreen}
          </IphoneMockup>
        </div>
      </div>
    </section>
  )
}
