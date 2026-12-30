import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import {
  CreditCardStage,
  type CreditCardStageVariant,
} from "@/registry/healing/blocks/features-24/components/credit-card-stage"
import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block features-23, 24, 25 (Figma Features section 1344:104, type icons-and-mockup-06, 07, 08): bố cục như features-12
// (chữ đầu căn trái, trái 512 là 3 tính năng có Link "Learn more", phải 664), ô phải là hình thẻ ngân hàng thay cho ảnh.
// variant "fan" (06): ô bg-tertiary 664 x 640, hai thẻ xoay -30 và -60 độ tràn ra ngoài ô.
// variant "stack" (07): ô bg-tertiary bo 16 cao 560, 4 thẻ isometric chồng cách 64 kèm bóng mờ dưới cùng.
// variant "spread" (08): ô nền brand 800 sang 700 cao 560, 3 thẻ kính mờ xoè dần từ isometric tới -60 độ.
// Mobile: ô tràn hết bề ngang, cao 320, thẻ nhỏ lại (toạ độ theo Figma breakpoint mobile, khung 393 căn giữa).
// Vị trí thẻ là ma trận relativeTransform của Figma (đã nhân tỉ lệ thẻ so với khung gốc 316 x 190). Figma chỉ có theme default.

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

type FeaturesCreditCardsProps = React.ComponentProps<"section"> & {
  variant?: CreditCardStageVariant
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesCreditCards({
  variant = "fan",
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesCreditCardsProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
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
          <CreditCardStage variant={variant} className="desktop:flex-1" />
        </div>
      </div>
    </section>
  )
}
