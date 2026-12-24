import * as React from "react"
import {
  ArrowRightIcon,
  BoltIcon,
  ChartBarIcon,
  ChatBubbleIcon,
  InboxIcon,
  PuzzlePieceIcon,
  UsersIcon,
} from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block features-05 (Figma Features section 1344:104, type icon-cards-01): chữ đầu căn trái như features-03; 4 thẻ nền
// bg-secondary (góc vuông như Figma) đệm 24 (mobile 20): Featured icon lg brand solid, cách 64 (mobile 48) là tên, mô tả và Link
// "Learn more" cách 16. Desktop 4 cột cách 24 (tablet 2 cột), mobile xếp dọc cách 24. Figma mobile bỏ Link trong thẻ:
// code giữ Link để nhất quán nên mobile cao hơn 40 mỗi thẻ. Figma chỉ có theme default.

type Feature = {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
}

const ALL: Feature[] = [
  {
    icon: <InboxIcon />,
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
    icon: <ChartBarIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
  {
    icon: <ChatBubbleIcon />,
    title: "Connect with customers",
    description:
      "Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.",
  },
  {
    icon: <PuzzlePieceIcon />,
    title: "Connect the tools you already use",
    description:
      "Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.",
  },
  {
    icon: <UsersIcon />,
    title: "Our people make the difference",
    description:
      "We’re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.",
  },
]

const CARDS = [
  ALL[0],
  ALL[1],
  {
    ...ALL[2],
    title: "Manage your team",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data.",
  },
  {
    ...ALL[3],
    description:
      "Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email.",
  },
]

type FeaturesIconCardsProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesIconCards({
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = CARDS,
  className,
  ...props
}: FeaturesIconCardsProps) {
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
        <ul className="grid gap-4xl tablet:grid-cols-2 desktop:grid-cols-4">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="flex flex-col gap-7xl bg-secondary p-3xl forced-edge tablet:gap-8xl tablet:p-4xl"
            >
              <FeaturedIcon size="lg" color="brand" type="solid">
                {feature.icon}
              </FeaturedIcon>
              <div className="flex flex-col gap-2xl">
                <div className="flex flex-col gap-xs">
                  <h3 className="text-lg font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-md text-tertiary">{feature.description}</p>
                </div>
                <Link
                  href={feature.href ?? "#"}
                  size="md"
                  iconTrailing={<ArrowRightIcon />}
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
      </div>
    </section>
  )
}
