import * as React from "react"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block features-04 (Figma Features section 1344:104, type simple-icons-04): đệm trên dưới 96 (mobile 64). Desktop: cột trái
// rộng 360 (Featured icon xl brand soft, cách 20 là tiêu đề Display md Semibold, cách 20 là mô tả Text xl), cách 64 là 6 tính
// năng chỉ chữ (tên Text lg Semibold, mô tả Text md cách 4) 2 cột cách 64, hàng cách 32. Mobile: icon lg, khối chữ trên, các mục
// xếp dọc cách 40, hai khối cách 48.
// theme brand: nền bg-brand-section, icon brand solid, chữ on-brand.

type Feature = { title: string; description: string }

const ALL: Feature[] = [
  {
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.",
  },
  {
    title: "Deliver instant answers",
    description:
      "An all-in-one customer service platform that helps you balance everything your customers need to be happy.",
  },
  {
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
  {
    title: "Connect with customers",
    description:
      "Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.",
  },
  {
    title: "Connect the tools you already use",
    description:
      "Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.",
  },
  {
    title: "Our people make the difference",
    description:
      "We’re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.",
  },
]

type FeaturesSideTextProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesSideText({
  theme = "default",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users.",
  features = ALL,
  className,
  ...props
}: FeaturesSideTextProps) {
  const brand = theme === "brand"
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
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:w-[360px] desktop:shrink-0">
          <div className="flex flex-col gap-3xl">
            <FeaturedIcon
              size="lg"
              color="brand"
              type={brand ? "solid" : "soft"}
              className="tablet:hidden"
            >
              <BoltSpeedIcon />
            </FeaturedIcon>
            <FeaturedIcon
              size="xl"
              color="brand"
              type={brand ? "solid" : "soft"}
              className="hidden tablet:inline-flex"
            >
              <BoltSpeedIcon />
            </FeaturedIcon>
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
        <ul className="grid flex-1 gap-6xl tablet:grid-cols-2 tablet:gap-x-8xl tablet:gap-y-5xl">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="flex flex-col print:break-inside-avoid"
            >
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
