import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import Layers2Icon from "@healing-icons/react/outline/layers-2"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block pricing-08 (Figma Pricing section 1652:380515, type featured-cards-03): như pricing-04 (chữ trái, hai thẻ rộng 352 bên
// phải cách 32; dưới desktop xếp dọc) nhưng thẻ kiểu icon-offset: nền bg-secondary bo 16, không viền không bóng; Featured icon
// modern gray lg nổi giữa mép trên (lệch lên 24). Đầu thẻ canh giữa đệm trên 48, ngang 32 (mobile 24): tên Text xl Semibold, giá
// Display lg Semibold (48, mobile 36), dòng phụ Text md text-tertiary, cách 8. Thân đệm 32 32 40 (mobile 32 24): 5 dòng tích viền
// brand cách 16. Chân đệm 0 32 32 (mobile 24), nút xl tràn rộng. Mobile: chữ cách thẻ 64, hai thẻ cách 48 (chừa chỗ icon nổi).

export type Plan = {
  icon: React.ReactNode
  name: string
  price: string
  note: string
  features: string[]
  href: string
}

export const PLANS: Plan[] = [
  {
    icon: <BoltIcon />,
    name: "Basic plan",
    price: "$10/mth",
    note: "Billed annually.",
    features: [
      "Access to basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20 GB individual data",
      "Basic chat and email support",
    ],
    href: "#basic",
  },
  {
    icon: <Layers2Icon />,
    name: "Business plan",
    price: "$20/mth",
    note: "Billed annually.",
    features: [
      "200+ integrations",
      "Advanced reporting",
      "Up to 20 individual users",
      "40 GB data each user",
      "Priority chat and email support",
    ],
    href: "#business",
  },
]

export function PricingOffsetCards({
  plans = PLANS,
  className,
}: {
  plans?: Plan[]
  className?: string
}) {
  return (
    <ul
      className={cn(
        "grid gap-7xl tablet:grid-cols-2 tablet:gap-5xl",
        className
      )}
    >
      {plans.map((plan) => (
        <li
          key={plan.name}
          className="relative flex flex-col rounded-2xl bg-secondary forced-edge print:mt-4xl print:break-inside-avoid"
        >
          <FeaturedIcon
            size="lg"
            type="modern"
            color="gray"
            className="absolute -top-4xl left-1/2 -translate-x-1/2"
          >
            {plan.icon}
          </FeaturedIcon>
          <div className="flex flex-col items-center gap-md px-4xl pt-7xl text-center tablet:px-5xl">
            <h3 className="text-xl font-semibold text-primary">{plan.name}</h3>
            <p className="text-display-lg font-semibold text-primary">
              {plan.price}
            </p>
            <p className="text-md text-tertiary">{plan.note}</p>
          </div>
          <ul
            aria-label={`${plan.name} features`}
            className="flex flex-1 flex-col gap-2xl px-4xl py-5xl tablet:px-5xl tablet:pb-6xl print:basis-auto"
          >
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-xl text-md text-tertiary"
              >
                <CircleCheckIcon
                  aria-hidden
                  className="size-6 shrink-0 text-(--color-check-icon-fg-brand)"
                />
                {feature}
              </li>
            ))}
          </ul>
          <div className="px-4xl pb-5xl tablet:px-5xl">
            <Button
              size="xl"
              className="w-full"
              render={<a href={plan.href} />}
            >
              Get started
              <span className="sr-only">
                {" "}
                with the {plan.name.toLowerCase()}
              </span>
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}

type PricingOffsetProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  plans?: Plan[]
}

export function PricingOffset({
  subheading = "Upgrade",
  title = "Pricing plans that scale",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  plans = PLANS,
  className,
  ...props
}: PricingOffsetProps) {
  return (
    <section
      className={cn(
        "bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:min-w-[220px] desktop:flex-1">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary">{description}</p>
        </div>
        <PricingOffsetCards
          plans={plans}
          className="desktop:w-[736px] desktop:min-w-0"
        />
      </div>
    </section>
  )
}
