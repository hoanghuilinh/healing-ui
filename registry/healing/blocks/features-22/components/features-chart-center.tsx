import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import {
  ActivityGauge,
  LineChartCard,
} from "@/registry/healing/blocks/features-22/components/chart-mockup"
import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block features-22 (Figma Features section 1344:104, type icons-and-mockup-05): chữ đầu căn giữa rộng 768 (mobile căn trái), cách 64 (mobile
// 48) là thân. Desktop ba cột 332 | 448 | 332 (dưới 1280 co theo cùng tỉ lệ) cách 64: hai cột ngoài mỗi cột 2 tính năng cách 48 (Featured icon lg gray
// modern trên, tên, mô tả); cột giữa là thẻ biểu đồ 480 x 384 (tràn cột 32) và vòng Activity gauge 232 nền kính mờ đặt ở
// (272, 272), chạm mép dưới section. Mobile: 4 tính năng xếp dọc cách 40, mockup xuống cuối: thẻ 361 x 272, vòng 192 ở
// (233, 120) tràn ra ngoài màn hình (section cắt phần thừa như Figma). Figma chỉ có theme default.

type Feature = {
  icon: React.ReactNode
  title: string
  description: string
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

function FeatureList({ features }: { features: Feature[] }) {
  return (
    <ul className="flex flex-col gap-6xl tablet:gap-7xl">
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
  )
}

type FeaturesChartCenterProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesChartCenter({
  subheading = "Features",
  title = "Cutting-edge features for advanced analytics",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesChartCenterProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl",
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
        <div className="flex flex-col gap-6xl tablet:gap-7xl desktop:grid desktop:grid-cols-[minmax(0,332fr)_minmax(0,448fr)_minmax(0,332fr)] desktop:items-start desktop:gap-8xl">
          <FeatureList features={features.slice(0, 2)} />
          <div
            aria-hidden="true"
            className="relative mt-md h-[272px] max-desktop:order-last tablet:mt-0 desktop:order-none desktop:h-auto desktop:self-stretch print:break-inside-avoid max-desktop:print:box-content max-desktop:print:border-b-[40px] max-desktop:print:border-transparent"
          >
            <LineChartCard className="h-full desktop:h-[384px] desktop:w-[calc(100%+32px)]" />
            <div className="absolute end-[-64px] top-[120px] size-[192px] rounded-full bg-(--color-alpha-white-90) p-2xl backdrop-blur-sm desktop:end-[-56px] desktop:top-[272px] desktop:size-[232px]">
              <ActivityGauge className="size-full" />
            </div>
          </div>
          <FeatureList features={features.slice(2)} />
        </div>
      </div>
    </section>
  )
}
