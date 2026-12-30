import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CheckIcon from "@healing-icons/react/outline/check"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block pricing-06 (Figma Pricing section 1356:194346, type featured-cards-04): đầu canh trái tối đa 768 (subheading, Display md,
// mô tả Text lg cách 20, mobile 16), cách phần dưới 64 (mobile 48). Desktop hai cột cách 64 canh giữa dọc: trái 3 dòng lợi ích
// rộng 512 cách 48 (mobile 40): Featured icon modern gray lg (mobile md) cách chữ 16, tên Text lg Semibold đệm trên 10 (mobile 6),
// mô tả Text md text-tertiary cách 4. Phải là một thẻ gói (Pricing tier card dual-check-items, như pricing-02) chiếm phần còn lại
// (664); dưới desktop xếp dọc.

type Benefit = { icon: React.ReactNode; title: string; description: string }

const BENEFITS: Benefit[] = [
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
    description: "Measure what matters with Healing UI’s easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
]

type Plan = {
  name: string
  badge?: React.ReactNode
  description: string
  price: string
  period: string
  intro: React.ReactNode
  features: string[]
  href: string
}

const PLAN: Plan = {
  name: "Basic plan",
  badge: "Popular",
  description: "Our most popular plan for small teams.",
  price: "10",
  period: "per month",
  intro: "Everything in our free plan plus....",
  features: [
    "Access to basic features",
    "Basic reporting + analytics",
    "Up to 10 individual users",
    "20 GB individual data",
    "Basic chat support",
    "Attend events",
    "Automatic updates",
    "Backup your account",
    "Audit log and notes",
    "Feature requests",
  ],
  href: "#basic",
}

type PricingSingleProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  benefits?: Benefit[]
  plan?: Plan
}

export function PricingSingle({
  subheading = "Upgrade",
  title = "Unlock more features",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  benefits = BENEFITS,
  plan = PLAN,
  className,
  ...props
}: PricingSingleProps) {
  return (
    <section className={cn("bg-primary py-8xl tablet:py-10xl", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
            <h2 className="text-display-md font-semibold text-primary">{title}</h2>
          </div>
          <p className="text-lg text-tertiary">{description}</p>
        </div>
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl">
          <ul className="flex flex-col gap-6xl tablet:gap-7xl desktop:w-[512px] desktop:shrink-0">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-2xl print:break-inside-avoid">
                <FeaturedIcon size="md" type="modern" color="gray" className="tablet:hidden">
                  {b.icon}
                </FeaturedIcon>
                <FeaturedIcon size="lg" type="modern" color="gray" className="hidden tablet:inline-flex">
                  {b.icon}
                </FeaturedIcon>
                <div className="flex flex-col gap-xs pt-sm tablet:pt-lg">
                  <h3 className="text-lg font-semibold text-primary">{b.title}</h3>
                  <p className="text-md text-tertiary">{b.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-(--color-border-secondary-alt) desktop:min-w-0 desktop:flex-1 print:break-inside-avoid">
            <div className="flex flex-col-reverse gap-2xl px-4xl pt-4xl pb-5xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b tablet:flex-row tablet:flex-wrap tablet:justify-between tablet:gap-x-5xl tablet:px-5xl tablet:pt-5xl tablet:pb-4xl">
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-md">
                  <h3 className="text-xl font-semibold text-primary">{plan.name}</h3>
                  {plan.badge ? (
                    <Badge type="outline-pill" size="md" color="brand">
                      {plan.badge}
                    </Badge>
                  ) : null}
                </div>
                <p className="text-md text-tertiary">{plan.description}</p>
              </div>
              <p className="flex items-end gap-xxs text-primary">
                <span className="pb-lg text-display-lg font-semibold tablet:pb-3xl tablet:text-display-md">$</span>
                <span className="text-display-2xl font-semibold tablet:text-display-xl">{plan.price}</span>
                <span className="text-md font-medium text-tertiary">{plan.period}</span>
              </p>
            </div>
            <div className="flex flex-col gap-4xl px-4xl py-5xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b tablet:px-5xl tablet:pb-6xl">
              <div className="flex flex-col gap-xs text-md">
                <h4 className="font-semibold text-primary">FEATURES</h4>
                <p className="text-tertiary">{plan.intro}</p>
              </div>
              <ul
                aria-label={`${plan.name} features`}
                className="grid gap-2xl tablet:grid-flow-col tablet:grid-cols-2 tablet:grid-rows-5 tablet:gap-x-5xl"
              >
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-xl text-md text-tertiary">
                    <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success-secondary text-(--color-check-icon-fg-success)">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-4xl pt-4xl pb-5xl tablet:p-5xl">
              <Button size="xl" className="w-full" render={<a href={plan.href} />}>
                Get started<span className="sr-only"> with the {plan.name.toLowerCase()}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
