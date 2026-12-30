import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CommandIcon from "@healing-icons/react/outline/command"
import MsgHeartIcon from "@healing-icons/react/outline/msg-heart"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block features-03 (Figma Features section 1344:104, type simple-icons-03): như features-01 nhưng chữ đầu và các mục căn trái;
// mỗi mục thêm Link md "Learn more" có mũi tên cách 16 (tên truy cập thêm tên tính năng). 6 mục: desktop 3 cột cách 32, hàng
// cách 64; mobile xếp dọc cách 40. Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48).
// theme brand: nền bg-brand-section, icon brand solid, chữ on-brand, Link white.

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

type FeaturesLinksProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesLinks({
  theme = "default",
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = ALL,
  className,
  ...props
}: FeaturesLinksProps) {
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
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p
              className={cn(
                "text-sm font-semibold tablet:text-md",
                brand ? "text-secondary-on-brand" : "text-brand-secondary"
              )}
            >
              {subheading}
            </p>
            <h2
              className={cn(
                "text-display-md font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
          </div>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        <ul className="grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-8xl desktop:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="flex flex-col gap-2xl print:break-inside-avoid"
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
              <Link
                href={feature.href ?? "#"}
                size="md"
                hierarchy={brand ? "white" : "color"}
                iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                className="w-fit"
              >
                Learn more
                <span className="sr-only">
                  {" "}
                  about {feature.title.toLowerCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
