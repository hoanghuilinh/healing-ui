import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CheckIcon from "@healing-icons/react/outline/check"
import Layers2Icon from "@healing-icons/react/outline/layers-2"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block pricing-04 (Figma Pricing section 1356:194074, type featured-cards-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Desktop chữ trái (rộng còn lại, 440) cách thẻ 64; dưới desktop xếp dọc cách 48. Chữ: subheading Text md Semibold
// (mobile sm) màu brand cách tiêu đề 12, tiêu đề Display md Semibold, mô tả Text lg cách 20 (mobile 16).
// 2 thẻ gói (Pricing tier card type icon, như pricing-01) rộng 352 cách 32, mobile xếp dọc cách 16: bo 16, nền bg-primary,
// viền ngoài border-secondary-alt, shadow-lg. Đầu thẻ giữa: Featured icon lg brand soft cách tên 16, tên Text xl Semibold màu brand, giá Display lg Semibold
// (48, mobile 36) cách 8, dòng phụ Text md cách 8; đệm 32 (mobile 24) không đệm dưới. Thân: 5 dòng tích (vòng 24 bg-brand-primary,
// dấu tích fg-brand-primary, Text md text-tertiary cách 12) cách 16, đệm 32 32 40 (mobile 32 24 24).
// Chân: nền bg-secondary, kẻ trên border-secondary, đệm 32 (mobile 24 24 32), nút xl tràn rộng.

type Plan = { icon: React.ReactNode; name: string; price: string; note: string; features: string[]; href: string }

const PLANS: Plan[] = [
  {
    icon: <BoltIcon />,
    name: "Basic plan",
    price: "$10/mth",
    note: "Billed annually.",
    features: ["Access to all basic features", "Basic reporting and analytics", "Up to 10 individual users", "20 GB individual data", "Basic chat and email support"],
    href: "#basic",
  },
  {
    icon: <Layers2Icon />,
    name: "Business plan",
    price: "$20/mth",
    note: "Billed annually.",
    features: ["200+ integrations", "Advanced reporting", "Up to 20 individual users", "40 GB individual data", "Priority chat and email support"],
    href: "#business",
  },
]

type PricingFeaturedProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  plans?: Plan[]
}

export function PricingFeatured({
  subheading = "Upgrade",
  title = "Pricing plans that scale",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  plans = PLANS,
  className,
  ...props
}: PricingFeaturedProps) {
  return (
    <section className={cn("bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:min-w-[220px] desktop:flex-1">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
            <h2 className="text-display-md font-semibold text-primary">{title}</h2>
          </div>
          <p className="text-lg text-tertiary">{description}</p>
        </div>
        <ul className="grid gap-2xl tablet:grid-cols-2 tablet:gap-5xl desktop:w-[736px] desktop:min-w-0">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className="flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-(--color-border-secondary-alt) print:break-inside-avoid"
            >
              <div className="flex flex-col items-center gap-md px-4xl pt-4xl text-center tablet:px-5xl tablet:pt-5xl">
                <div className="flex flex-col items-center gap-2xl">
                  <FeaturedIcon size="lg" color="brand" type="soft">
                    {plan.icon}
                  </FeaturedIcon>
                  <h3 className="text-xl font-semibold text-brand-secondary">{plan.name}</h3>
                </div>
                <p className="text-display-lg font-semibold text-primary">{plan.price}</p>
                <p className="text-md text-tertiary">{plan.note}</p>
              </div>
              <ul aria-label={`${plan.name} features`} className="flex flex-1 flex-col gap-2xl px-4xl pt-5xl pb-4xl tablet:px-5xl tablet:pb-6xl print:basis-auto">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-xl text-md text-tertiary">
                    <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-primary text-(--color-check-icon-fg-brand)">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="bg-secondary px-4xl pt-4xl pb-5xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t tablet:p-5xl">
                <Button size="xl" className="w-full" render={<a href={plan.href} />}>
                  Get started<span className="sr-only"> with the {plan.name.toLowerCase()}</span>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
