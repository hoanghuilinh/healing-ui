import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"

// Block features-21 (Figma Features section 1344:104, type icons-and-mockup-04): chữ đầu căn giữa (mobile căn trái), cách 64 (mobile 48) là thân. Desktop ba cột 332, 448, 332
// (dưới 1280 co theo cùng tỉ lệ) cách 64: hai bên mỗi bên 2 tính năng (icon trên, như features-18) cách 48; giữa là mảng nền giọt 532 x 480 (lệch xuống 80) và
// khung iPhone 314 căn giữa. Mobile: 4 tính năng xếp dọc cách 40, cuối là vùng cao 360 có mảng nền và khung iPhone 284 bị cắt đáy
// (như features-20), section không đệm dưới. Chữ mẫu Figma có "Untitled’s": code đổi thành "our".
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

type FeaturesPhoneCenterProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  phoneScreen?: React.ReactNode
}

export function FeaturesPhoneCenter({
  subheading = "Features",
  title = "Cutting-edge features for advanced analytics",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  phoneScreen = <MockupDashboard />,
  className,
  ...props
}: FeaturesPhoneCenterProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary pt-8xl tablet:pt-10xl desktop:pb-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl tablet:text-center">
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
        <div className="flex flex-col gap-6xl desktop:grid desktop:grid-cols-[minmax(0,332fr)_minmax(0,448fr)_minmax(0,332fr)] desktop:gap-8xl">
          <ul className="flex flex-col gap-6xl tablet:gap-7xl">
            {features.slice(0, 2).map((feature) => (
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
          <div className="relative -mx-2xl mt-md h-[360px] overflow-hidden max-desktop:order-last tablet:-mx-3xl desktop:order-none desktop:mx-0 desktop:mt-0 desktop:h-[640px] desktop:overflow-visible print:break-inside-avoid print:contain-size">
            <div
              aria-hidden="true"
              className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:top-[80px] desktop:h-[480px] desktop:w-[calc(100%+84px)] rtl:-scale-x-100"
            />
            <IphoneMockup className="absolute top-px left-1/2 w-[284px] -translate-x-1/2 desktop:top-0 desktop:w-[314px]">
              {phoneScreen}
            </IphoneMockup>
          </div>
          <ul className="flex flex-col gap-6xl tablet:gap-7xl">
            {features.slice(2).map((feature) => (
              <li key={feature.title} className="flex flex-col gap-2xl">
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
        </div>
      </div>
    </section>
  )
}
