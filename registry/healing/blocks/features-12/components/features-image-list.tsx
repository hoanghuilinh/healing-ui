import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block features-12 (Figma Features section 1344:104, type icons-and-image-02): chữ đầu căn trái như features-11, cách 64
// (mobile 48) là thân. Desktop hai cột cách 64: trái rộng 512 là 3 tính năng cách 48 (mobile 40) giữa theo chiều dọc, mỗi
// tính năng là Featured icon lg (mobile md) gray modern bên trái cách 16, chữ lùi xuống 10 (mobile 6): tên, mô tả cách 4,
// Link md "Learn more" cách 16. Phải là ảnh 664 x 560; mobile ảnh xuống cuối cao 240.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); thay bằng <img> khi có ảnh thật. Figma chỉ có theme default.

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
      "Measure what matters with Healing UI’s easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
]

type FeaturesImageListProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesImageList({
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesImageListProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl">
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
          <div
            aria-hidden="true"
            className="h-[240px] bg-tertiary desktop:h-[560px] desktop:flex-1"
          />
        </div>
      </div>
    </section>
  )
}
