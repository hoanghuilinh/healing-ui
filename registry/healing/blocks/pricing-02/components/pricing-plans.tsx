"use client"

import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block pricing-02 (Figma Pricing page header 1393:4435, type simple-dual-check-items): đầu canh giữa đệm 96 (mobile 64), subheading
// Text md Semibold màu brand cách tiêu đề 12, tiêu đề Display lg Semibold cách mô tả 24 (mobile 16), mô tả Text xl
// (mobile lg); cách Tabs 48 (mobile 32).
// Tabs track lg (mobile tràn rộng): Monthly billing, Annual billing đổi giá. Hai thẻ gói (Pricing tier card dual-check-items) cách
// 32, mobile xếp dọc cách 16: bo 16, nền bg-primary, viền ngoài border-secondary-alt, shadow-lg.
// Đầu thẻ: tên Text xl Semibold (Badge outline-pill md brand cách 8), mô tả Text md cách 4; giá "$" Display (36/44) đệm dưới 20
// (mobile 10), số 60/72 (mobile 48/60), "per month" Text md Medium, cách 2, canh đáy; tên và giá một hàng cách 32 (mobile dọc
// cách 16, giá nằm trên). Đệm 32 32 24 (mobile 24 24 32), kẻ dưới border-secondary. Thân: "FEATURES" Text md Semibold, dòng phụ cách 4, cách
// danh sách 24; 10 dòng tích (vòng 24 bg-success-secondary, dấu tích fg-success-primary, Text md text-tertiary cách 12) hai cột
// cách 32 ngang 16 dọc (mobile một cột); đệm 32 32 40 (mobile 32 24), kẻ dưới. Chân: đệm 32 (mobile 24 24 32), nút xl tràn rộng.

type Billing = "monthly" | "annual"

type Plan = {
  name: string
  badge?: React.ReactNode
  description: string
  price: Record<Billing, string>
  intro: React.ReactNode
  features: string[]
  href: string
}

const PLANS: Plan[] = [
  {
    name: "Basic plan",
    description: "Our most popular plan for small teams.",
    price: { monthly: "10", annual: "8" },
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
  },
  {
    name: "Business plan",
    badge: "Popular",
    description: "Advanced features and reporting.",
    price: { monthly: "20", annual: "16" },
    intro: (
      <>
        Everything in our <span className="font-semibold">basic plan</span> plus....
      </>
    ),
    features: [
      "200+ integrations",
      "Advanced reporting",
      "Up to 20 individual users",
      "40 GB individual data",
      "Priority chat support",
      "Advanced custom fields",
      "Audit log and data history",
      "Backup your account",
      "Personalized service",
      "+ many more...",
    ],
    href: "#business",
  },
]

const BILLING: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly billing" },
  { value: "annual", label: "Annual billing" },
]

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  return (
    // Từ 768 px thẻ mượn hàng của lưới ngoài: đầu thẻ, danh sách và nút của hai thẻ thẳng hàng dù mô tả dài ngắn khác nhau.
    <li className="flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-(--color-border-secondary-alt) tablet:row-span-3 tablet:grid tablet:grid-cols-1 tablet:grid-rows-subgrid tablet:gap-0 print:row-auto print:flex print:break-inside-avoid">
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
          <span className="text-display-2xl font-semibold tablet:text-display-xl">{plan.price[billing]}</span>
          <span className="text-md font-medium text-tertiary">
            per month<span className="sr-only">{billing === "annual" ? ", billed annually" : ", billed monthly"}</span>
          </span>
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-4xl px-4xl py-5xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b tablet:px-5xl tablet:pb-6xl print:basis-auto">
        <div className="flex flex-col gap-xs text-md">
          <h4 className="font-semibold text-primary">FEATURES</h4>
          <p className="text-tertiary">{plan.intro}</p>
        </div>
        <ul
          aria-label={`${plan.name} features`}
          className="grid gap-2xl desktop:grid-flow-col desktop:grid-cols-2 desktop:grid-rows-5 desktop:gap-x-5xl"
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
    </li>
  )
}

type PricingPlansProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  plans?: Plan[]
  defaultBilling?: Billing
}

export function PricingPlans({
  subheading = "Pricing",
  title = "Plans that fit your scale",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  plans = PLANS,
  defaultBilling = "monthly",
  className,
  ...props
}: PricingPlansProps) {
  return (
    <section className={cn("bg-primary pt-8xl pb-8xl tablet:pt-10xl tablet:pb-10xl", className)} {...props}>
      <Tabs defaultValue={defaultBilling} className="mx-auto w-full max-w-[1280px] gap-8xl px-2xl tablet:gap-10xl tablet:px-3xl">
        <div className="flex flex-col items-center gap-5xl text-center tablet:gap-7xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
              <h2 className="text-display-lg font-semibold text-primary">{title}</h2>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
          </div>
          <TabsList
            type="track"
            size="lg"
            aria-label="Billing period"
            className="*:data-[slot=tabs-trigger]:flex-1 tablet:w-fit tablet:*:data-[slot=tabs-trigger]:flex-none"
          >
            {BILLING.map((b) => (
              <TabsTrigger key={b.value} value={b.value}>
                {b.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {BILLING.map((b) => (
          <TabsContent key={b.value} value={b.value} className="flex-none">
            <ul className="grid gap-2xl tablet:grid-cols-2 tablet:gap-5xl">
              {plans.map((plan) => (
                <PlanCard key={plan.name} plan={plan} billing={b.value} />
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
