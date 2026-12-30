import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CommandIcon from "@healing-icons/react/outline/command"
import MsgHeartIcon from "@healing-icons/react/outline/msg-heart"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block features-02 (Figma Features section 1344:104, type simple-icons-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Chỉ 3 tính năng căn giữa (Feature text featured-icon-top-centered), 3 cột cách 32 (mobile xếp dọc cách 40):
// Featured icon lg (mobile md) gray modern, cách chữ 16; tên Text lg Semibold, mô tả Text md text-tertiary cách 4.
// theme brand: nền bg-brand-section, icon brand solid, chữ on-brand.

type Feature = {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
}

const ALL: Feature[] = [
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
  {
    icon: <CommandIcon />,
    title: "Connect the tools you already use",
    description:
      "Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.",
  },
  {
    icon: <MsgHeartIcon />,
    title: "Our people make the difference",
    description:
      "We’re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.",
  },
]

type FeaturesTrioProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  features?: Feature[]
}

export function FeaturesTrio({
  theme = "default",
  features = ALL.slice(0, 3),
  className,
  ...props
}: FeaturesTrioProps) {
  const brand = theme === "brand"
  const icon = {
    color: brand ? "brand" : "gray",
    type: brand ? "solid" : "modern",
  } as const
  return (
    <section
      data-theme={theme}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <ul className="grid gap-6xl text-center tablet:grid-cols-3 tablet:gap-5xl">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="flex flex-col items-center gap-2xl print:break-inside-avoid"
            >
              <FeaturedIcon size="md" {...icon} className="tablet:hidden">
                {feature.icon}
              </FeaturedIcon>
              <FeaturedIcon
                size="lg"
                {...icon}
                className="hidden tablet:inline-flex"
              >
                {feature.icon}
              </FeaturedIcon>
              <div className="flex flex-col gap-xs">
                <h3
                  className={cn(
                    "text-lg font-semibold",
                    brand ? "text-primary-on-brand" : "text-primary"
                  )}
                >
                  {feature.title}
                </h3>
                <p
                  className={cn(
                    "text-md",
                    brand ? "text-tertiary-on-brand" : "text-tertiary"
                  )}
                >
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
