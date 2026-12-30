import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenPlain } from "./screen-mockup"

// Block features-18 (Figma Features section 1344:104, type icons-and-mockup-01): chữ đầu căn trái như features-11, cách 64 (mobile 48) là thân. Desktop: trái
// lưới 2 x 2 tính năng 588 (như features-11, canh trên); phải là Screen mockup 3:2 cỡ xl 1024 x 682 lệch 64 và khung iPhone 314 lệch
// xuống 64 đè lên, cả hai tràn ra mép phải và mép dưới section (bị cắt). Mobile: tính năng xếp dọc, cuối là vùng cao 360 có khung
// iPhone 284 căn giữa bị cắt đáy, section không đệm dưới.
// Figma chỉ có theme default.

type Feature = {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
}

const FEATURES: Feature[] = [
  {
    icon: <MsgsIcon />,
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.",
  },
  {
    icon: <BoltIcon />,
    title: "Deliver instant answers",
    description:
      "An all-in-one customer service platform that helps you balance everything your customers need to be happy.",
  },
  {
    icon: <SquareChartLineIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
  {
    icon: <MsgSmileIcon />,
    title: "Connect with customers",
    description:
      "Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.",
  },
]

type FeaturesDevicesGridProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  phoneScreen?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200 x 800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function FeaturesDevicesGrid({
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  phoneScreen = <MockupDashboard />,
  screen = <MockupDesktopDashboard />,
  className,
  ...props
}: FeaturesDevicesGridProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary pt-8xl tablet:pt-10xl desktop:pb-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl max-desktop:print:block max-desktop:print:space-y-7xl">
          <ul className="grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-7xl desktop:w-[588px] desktop:shrink-0 desktop:self-start">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex flex-col gap-2xl print:break-inside-avoid"
              >
                <FeaturedIcon
                  size="md"
                  color="gray"
                  type="modern"
                  className="shrink-0 tablet:hidden"
                >
                  {feature.icon}
                </FeaturedIcon>
                <FeaturedIcon
                  size="lg"
                  color="gray"
                  type="modern"
                  className="hidden shrink-0 tablet:inline-flex"
                >
                  {feature.icon}
                </FeaturedIcon>
                <div className="flex flex-col gap-xs">
                  <h3 className="text-lg font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-md text-tertiary">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="relative -mx-2xl h-[360px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[512px] desktop:flex-1 desktop:overflow-visible print:break-inside-avoid print:contain-size">
            <ScreenPlain
              size="xl"
              screen={screen}
              className="absolute start-8xl top-0 hidden desktop:block"
            />
            <IphoneMockup className="absolute top-px left-1/2 w-[284px] -translate-x-1/2 desktop:start-0 desktop:top-8xl desktop:w-[314px] desktop:translate-x-0">
              {phoneScreen}
            </IphoneMockup>
          </div>
        </div>
      </div>
    </section>
  )
}
