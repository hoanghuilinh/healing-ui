import * as React from "react"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"

// Block pricing-07 (Figma Pricing section 1394:210985, type simple-cards-03): đầu canh giữa (subheading, Display md, mô tả Text xl,
// mobile lg; cách 20, mobile 16), cách thẻ 64 (mobile 48). 3 thẻ gói (Pricing tier card dual-action) cách 32, mobile xếp dọc cách
// 16: bo 16, nền bg-primary, viền ngoài border-secondary-alt, shadow-lg.
// Đầu thẻ đệm 32 (mobile 24 24 32), kẻ dưới border-secondary, cách 32: tên Text lg Semibold text-tertiary và Badge outline-pill lg
// brand ở hai đầu; giá Display 60/72 (mobile 48/60) Semibold + "per month" Text md Medium canh đáy cách 4; mô tả Text md; cách
// nhau 16. Hai nút xl Get started, Chat to sales cách 12. Thân đệm 32 32 40 (mobile 32 24 40), cách 24: "FEATURES" Text md
// Semibold, dòng phụ cách 4; 5 dòng tích (Check item text line brand: vòng viền 24 fg-brand-primary, Text md text-tertiary cách 12)
// cách 16.

export type Plan = {
  name: string
  badge?: React.ReactNode
  price: string
  description: string
  intro: React.ReactNode
  features: string[]
  href: string
  salesHref: string
}

export const PLANS: Plan[] = [
  {
    name: "Basic plan",
    badge: "Popular",
    price: "$10",
    description: "Basic features for up to 10 users.",
    intro: "Everything in Starter plus…",
    features: [
      "Access to basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20 GB individual data",
      "Basic chat and email support",
    ],
    href: "#basic",
    salesHref: "#sales",
  },
  {
    name: "Business plan",
    price: "$20",
    description: "Advanced features and reporting.",
    intro: (
      <>
        Everything in <span className="font-semibold">Basic</span> plus….
      </>
    ),
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40 GB individual data",
      "Priority chat and email support",
    ],
    href: "#business",
    salesHref: "#sales",
  },
  {
    name: "Enterprise plan",
    price: "$40",
    description: "Unlimited features.",
    intro: (
      <>
        Everything in <span className="font-semibold">Business</span> plus….
      </>
    ),
    features: [
      "Advanced custom fields",
      "Audit log and data history",
      "Unlimited individual users",
      "Unlimited individual data",
      "Personalized + priority service",
    ],
    href: "#enterprise",
    salesHref: "#sales",
  },
]

export function PricingDualActionCards({
  plans = PLANS,
  className,
}: {
  plans?: Plan[]
  className?: string
}) {
  return (
    <ul
      className={cn(
        "grid gap-2xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-3",
        className
      )}
    >
      {plans.map((plan) => (
        <li
          key={plan.name}
          // Từ 768 px thẻ mượn hàng của lưới ngoài: nút và đường kẻ của các thẻ cạnh nhau thẳng hàng dù mô tả dài ngắn khác nhau.
          className="flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-(--color-border-secondary-alt) tablet:row-span-2 tablet:grid tablet:grid-cols-1 tablet:grid-rows-subgrid tablet:gap-0 print:row-auto print:flex print:break-inside-avoid"
        >
          <div className="flex flex-col justify-between gap-5xl px-4xl pt-4xl pb-5xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] tablet:p-5xl forced-colors:border-b">
            <div className="flex flex-col gap-2xl">
              <div className="flex items-center justify-between gap-2xl">
                <h3 className="text-lg font-semibold text-tertiary">
                  {plan.name}
                </h3>
                {plan.badge ? (
                  <Badge type="outline-pill" size="lg" color="brand">
                    {plan.badge}
                  </Badge>
                ) : null}
              </div>
              <p className="flex items-end gap-xs">
                <span className="text-display-2xl font-semibold text-primary tablet:text-display-xl">
                  {plan.price}
                </span>
                <span className="text-md font-medium text-tertiary">
                  per month
                </span>
              </p>
              <p className="text-md text-tertiary">{plan.description}</p>
            </div>
            <div className="flex flex-col gap-xl">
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
              <Button
                size="xl"
                hierarchy="secondary"
                className="w-full"
                render={<a href={plan.salesHref} />}
              >
                Chat to sales
                <span className="sr-only">
                  {" "}
                  about the {plan.name.toLowerCase()}
                </span>
              </Button>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4xl px-4xl pt-5xl pb-6xl tablet:px-5xl print:basis-auto">
            <div className="flex flex-col gap-xs text-md">
              <h4 className="font-semibold text-primary">FEATURES</h4>
              <p className="text-tertiary">{plan.intro}</p>
            </div>
            <ul
              aria-label={`${plan.name} features`}
              className="flex flex-col gap-2xl"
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
          </div>
        </li>
      ))}
    </ul>
  )
}

type PricingDualActionProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  plans?: Plan[]
}

export function PricingDualAction({
  subheading = "Pricing",
  title = "Plans that fit your scale",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  plans = PLANS,
  className,
  ...props
}: PricingDualActionProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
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
        <PricingDualActionCards plans={plans} />
      </div>
    </section>
  )
}
