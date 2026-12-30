"use client"

import * as React from "react"
import Layers3Icon from "@healing-icons/react/outline/layers-3"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Switch } from "@/registry/healing/ui/switch"
import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section-header-03"
import { AngledEdge } from "@/registry/healing/blocks/hero-41/components/angled-edge"
import {
  PLANS as ICON_PLANS,
  PricingIconCards,
} from "@/registry/healing/blocks/pricing-01/components/pricing-section"
import { PricingCalloutCards } from "@/registry/healing/blocks/pricing-05/components/pricing-callout"
import {
  PLANS as DUAL_PLANS,
  PricingDualActionCards,
} from "@/registry/healing/blocks/pricing-07/components/pricing-dual-action"
import {
  PLANS as OFFSET_PLANS,
  PricingOffsetCards,
} from "@/registry/healing/blocks/pricing-08/components/pricing-offset"

// Block pricing-09 đến 13 (Figma Pricing page header 1393:7528, type simple-icon, simple-call-out, simple-icon-offset,
// simple-dual-action, abstract-angles): đầu trang bảng giá là Header section (tiêu đề h1 Display lg, đệm 96, mobile 64) rồi phần
// thẻ (đệm dưới 96, mobile 64), khung 1280 lề 20 (mobile 16). Thẻ dùng lại của block Pricing section:
// - simple-icon: Header section left, none; 3 thẻ icon (pricing-01).
// - simple-call-out: left, none; 3 thẻ call-out có mũi tên "Most popular!" (pricing-05).
// - simple-icon-offset: center, buttons; 3 thẻ icon-offset nền bg-secondary, icon nổi mép trên (pricing-08 thêm gói
//   Enterprise; mobile các thẻ cách 40).
// - simple-dual-action: center, tabs (Monthly, Annual đổi giá); 3 thẻ dual-action (pricing-07).
// - abstract-angles: phần trên nền utility-brand-50-alt (Badge outline-pill lg brand cách tiêu đề 16, tiêu đề text-brand-primary,
//   mô tả text-brand-secondary, Switch md đổi giá năm, tháng cách chữ 48, mobile 32), mép góc cạnh như hero-41 cao 96 (mobile 64);
//   3 thẻ icon, Featured icon modern gray.

export type PricingPageHeaderType =
  | "simple-icon"
  | "simple-call-out"
  | "simple-icon-offset"
  | "simple-dual-action"
  | "abstract-angles"

type Billing = "monthly" | "annual"

const MONTHLY: Record<string, string> = {
  $10: "$12",
  $20: "$24",
  $40: "$48",
}

/** Giá thẻ icon theo kỳ thanh toán ("$10/mth" năm, "$12/mth" tháng). */
const iconPlans = (billing: Billing) =>
  ICON_PLANS.map((plan) => {
    if (billing === "annual") return plan
    const [amount = "", unit] = plan.price.split("/")
    return {
      ...plan,
      price: `${MONTHLY[amount] ?? amount}/${unit}`,
      note: "Billed monthly.",
    }
  })

/** Thẻ dual-action: tab Monthly giá gốc, Annual giảm 20%. */
const ANNUAL: Record<string, string> = { $10: "$8", $20: "$16", $40: "$32" }
const dualPlans = (billing: Billing) =>
  billing === "monthly"
    ? DUAL_PLANS
    : DUAL_PLANS.map((plan) => ({
        ...plan,
        price: ANNUAL[plan.price] ?? plan.price,
      }))

/** Thẻ icon-offset của trang bảng giá: hai gói của pricing-08 và gói Enterprise. */
const OFFSET_PAGE_PLANS = [
  ...OFFSET_PLANS,
  {
    icon: <Layers3Icon />,
    name: "Enterprise plan",
    price: "$40/mth",
    note: "Billed annually.",
    features: [
      "Advanced custom fields",
      "Audit log and data history",
      "Unlimited individual users",
      "Unlimited individual data",
      "Personalized + priority service",
    ],
    href: "#enterprise",
  },
]

const CONTAINER = "mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl"

function Cards({ className, children }: React.ComponentProps<"div">) {
  return (
    <div className={cn("pb-8xl tablet:pb-10xl", className)}>
      <div className={CONTAINER}>{children}</div>
    </div>
  )
}

function AbstractAngles({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId()
  const [annual, setAnnual] = React.useState(true)
  return (
    <div
      data-slot="pricing-page-header"
      data-type="abstract-angles"
      className={cn("relative isolate overflow-hidden bg-primary", className)}
      {...props}
    >
      <section
        aria-labelledby={`${id}-title`}
        className="bg-utility-brand-50-alt pt-8xl desktop:pt-10xl"
      >
        <div
          className={cn(
            CONTAINER,
            "flex flex-col items-center gap-5xl text-center tablet:gap-7xl"
          )}
        >
          <div className="flex max-w-[768px] flex-col items-center gap-2xl tablet:gap-4xl">
            <div className="flex flex-col items-center gap-2xl">
              <Badge
                type="outline-pill"
                color="brand"
                className="tablet:hidden"
              >
                Pricing plans
              </Badge>
              <Badge
                type="outline-pill"
                size="lg"
                color="brand"
                className="hidden tablet:inline-flex"
              >
                Pricing plans
              </Badge>
              <h1
                id={`${id}-title`}
                className="text-display-lg font-semibold text-brand-primary"
              >
                Plans for all sizes
              </h1>
            </div>
            <p className="text-lg text-brand-secondary tablet:text-xl">
              Simple, transparent pricing that grows with you. Try any plan free
              for 30 days.
            </p>
          </div>
          <Switch
            size="md"
            checked={annual}
            onCheckedChange={setAnnual}
            aria-label="Annual billing"
          />
        </div>
        <AngledEdge className="desktop:h-24 desktop:*:top-8" />
      </section>
      <Cards className="relative">
        <PricingIconCards
          plans={iconPlans(annual ? "annual" : "monthly")}
          iconType="modern"
        />
      </Cards>
    </div>
  )
}

export function PricingPageHeader({
  type,
  className,
  ...props
}: React.ComponentProps<"div"> & { type: PricingPageHeaderType }) {
  const [billing, setBilling] = React.useState<Billing>("monthly")
  if (type === "abstract-angles")
    return <AbstractAngles className={className} {...props} />

  const left = type === "simple-icon" || type === "simple-call-out"
  return (
    <div
      data-slot="pricing-page-header"
      data-type={type}
      className={cn("bg-primary", className)}
      {...props}
    >
      <HeaderSection
        alignment={left ? "left" : "center"}
        actions={
          type === "simple-icon-offset"
            ? "buttons"
            : type === "simple-dual-action"
              ? "tabs"
              : "none"
        }
        subheading="Pricing"
        title={
          type === "simple-icon-offset"
            ? "Plans that fit your scale"
            : "Simple, transparent pricing"
        }
        description={
          type === "simple-icon-offset"
            ? "Simple, transparent pricing that grows with you. Try any plan free for 30 days."
            : "We believe Healing UI should be accessible to all companies, no matter the size."
        }
        onTabChange={(value) => setBilling(value as Billing)}
      />
      <Cards>
        {type === "simple-icon" ? (
          <PricingIconCards />
        ) : type === "simple-call-out" ? (
          <PricingCalloutCards salesHref="#sales" />
        ) : type === "simple-icon-offset" ? (
          <PricingOffsetCards
            plans={OFFSET_PAGE_PLANS}
            className="gap-6xl tablet:gap-y-7xl desktop:grid-cols-3"
          />
        ) : (
          <PricingDualActionCards plans={dualPlans(billing)} />
        )}
      </Cards>
    </div>
  )
}
