import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CommandIcon from "@healing-icons/react/outline/command"
import MsgHeartIcon from "@healing-icons/react/outline/msg-heart"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block features-01 (Figma Features section 1344:104, type simple-icons-02): đệm trên dưới 96 (mobile 64), hai khối cách 64
// (mobile 48), khung 1280 lề 20 (mobile 16), chữ giữa tối đa 768: subheading Text md Semibold (mobile sm) màu brand cách tiêu đề 12,
// tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16).
// 6 tính năng (Feature text featured-icon-top-centered): desktop 3 cột cách 32, hàng cách 64; mobile xếp dọc cách 40.
// Mỗi mục: Featured icon lg (mobile md) gray modern, cách chữ 16; tên Text lg Semibold, mô tả Text md cách 4.
// theme brand: nền bg-brand-section, icon brand solid, chữ on-brand.

type Feature = { icon: React.ReactNode; title: string; description: string }

const FEATURES: Feature[] = [
  {
    icon: <MsgsIcon />,
    title: "Share team inboxes",
    description: "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.",
  },
  {
    icon: <BoltIcon />,
    title: "Deliver instant answers",
    description: "An all-in-one customer service platform that helps you balance everything your customers need to be happy.",
  },
  {
    icon: <SquareChartLineIcon />,
    title: "Manage your team with reports",
    description: "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
  {
    icon: <MsgSmileIcon />,
    title: "Connect with customers",
    description: "Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.",
  },
  {
    icon: <CommandIcon />,
    title: "Connect the tools you already use",
    description: "Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.",
  },
  {
    icon: <MsgHeartIcon />,
    title: "Our people make the difference",
    description: "We’re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.",
  },
]

type FeaturesSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesSection({
  theme = "default",
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesSectionProps) {
  const brand = theme === "brand"
  const icon = { color: brand ? "brand" : "gray", type: brand ? "solid" : "modern" } as const
  return (
    <section data-theme={theme} className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl text-center tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className={cn("text-sm font-semibold tablet:text-md", brand ? "text-secondary-on-brand" : "text-brand-secondary")}>{subheading}</p>
            <h2 className={cn("text-display-md font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{title}</h2>
          </div>
          <p className={cn("text-lg tablet:text-xl", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{description}</p>
        </div>
        <ul className="grid w-full gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-8xl desktop:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="flex flex-col items-center gap-2xl print:break-inside-avoid">
              <FeaturedIcon size="md" {...icon} className="tablet:hidden">
                {feature.icon}
              </FeaturedIcon>
              <FeaturedIcon size="lg" {...icon} className="hidden tablet:inline-flex">
                {feature.icon}
              </FeaturedIcon>
              <div className="flex flex-col gap-xs">
                <h3 className={cn("text-lg font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{feature.title}</h3>
                <p className={cn("text-md", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
