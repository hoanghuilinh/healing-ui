import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"

// Block features-20 (Figma Features section 1344:104, type icons-and-mockup-03): chữ đầu căn trái, cách 64 (mobile 48) là thân. Desktop: trái 3 tính năng
// 512 như features-19 (canh trên); phải khung 720 x 560 cắt nội dung, hai khung iPhone 314 ở (0, 64) và (262, 0). Mobile: cuối là
// vùng cao 360 có mảng nền giọt 420 x 380 (lệch xuống 94) và một khung iPhone 284 bị cắt đáy (như cta-12), section không đệm dưới.
// Chữ mẫu Figma có "Untitled’s": code đổi thành "our".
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
]

type FeaturesPhonesListProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  phoneScreen?: React.ReactNode
}

export function FeaturesPhonesList({
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  phoneScreen = <MockupDashboard />,
  className,
  ...props
}: FeaturesPhonesListProps) {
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
          <ul className="flex flex-col gap-6xl tablet:gap-7xl desktop:w-[512px] desktop:shrink-0">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex gap-2xl print:break-inside-avoid"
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
                <div className="flex flex-col gap-2xl">
                  <div className="flex flex-col gap-xs pt-sm tablet:pt-lg">
                    <h3 className="text-lg font-semibold text-primary">
                      {feature.title}
                    </h3>
                    <p className="text-md text-tertiary">
                      {feature.description}
                    </p>
                  </div>
                  <Link
                    href={feature.href ?? "#"}
                    size="md"
                    iconTrailing={
                      <ArrowRightIcon className="rtl:-scale-x-100" />
                    }
                    className="w-fit"
                  >
                    Learn more
                    <span className="sr-only">
                      {" "}
                      about {feature.title.toLowerCase()}
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <div className="relative -mx-2xl h-[360px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[560px] desktop:w-[720px] desktop:shrink-0 print:break-inside-avoid print:contain-size">
            <div
              aria-hidden="true"
              className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:hidden rtl:-scale-x-100"
            />
            <IphoneMockup className="absolute top-px left-1/2 w-[284px] -translate-x-1/2 desktop:start-0 desktop:top-8xl desktop:w-[314px] desktop:translate-x-0">
              {phoneScreen}
            </IphoneMockup>
            <IphoneMockup className="absolute start-[262px] top-0 hidden w-[314px] desktop:block">
              {phoneScreen}
            </IphoneMockup>
          </div>
        </div>
      </div>
    </section>
  )
}
