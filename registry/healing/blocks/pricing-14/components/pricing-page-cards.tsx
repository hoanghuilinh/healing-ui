"use client"

import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CheckIcon from "@healing-icons/react/outline/check"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import Layers2Icon from "@healing-icons/react/outline/layers-2"
import Layers3Icon from "@healing-icons/react/outline/layers-3"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section-header-03"

// Block pricing-14 đến 19 (Figma Pricing page header 1393:7528, type gray-badge, simple-banner, primary-card-icon,
// simple-accent-line, primary-card-simple, primary-dark-badge-group): Header section (h1) và 3 thẻ gói (Pricing tier card) kiểu
// mới, khung 1280 lề 20 (mobile 16), thẻ cách 32 (mobile 16), đệm dưới 96 (mobile 64).
// - gray-badge: Header section nền bg-secondary, canh giữa, hai nút, đệm dưới 192 (mobile 128); thẻ đè lên nền 96 (mobile 64).
//   Thẻ badge: Badge outline-pill lg brand, giá Display lg, dòng phụ cách 8; hai nút xl; kẻ ngang; dòng tích line success.
// - simple-banner: canh giữa, Tabs; thẻ giữa có dải "Most popular plan" (cao 44, bg-brand-solid, Text sm Semibold) và cao hơn
//   44, hai thẻ bên canh đáy. Thẻ: giá, tên, dòng phụ, dòng tích line success, hai nút.
// - primary-card-icon, primary-card-simple: thẻ nền bg-brand-primary-alt, góc vuông, không viền bóng; chữ brand. icon: Featured
//   icon lg brand soft, dòng tích line brand; simple: giá trên tên, dòng tích filled brand (vòng bg-brand-solid).
// - simple-accent-line: ba thẻ badge liền nhau trong một khung (kẻ dọc giữa thẻ, viền border-secondary-alt, shadow-lg), vạch
//   trên 8 border-brand.
// - primary-dark-badge-group: Header section nền brand, Tabs pill-brand, đệm dưới 160 (mobile 128), thẻ đè 96 (mobile 64).
//   Thẻ: Badge group badge-modern lg brand (thẻ giữa có câu "Most popular"), giá, kẻ ngang trên và dưới dòng tích line brand, chữ text-tertiary.

export type PricingPageCardsType =
  | "gray-badge"
  | "simple-banner"
  | "primary-card-icon"
  | "simple-accent-line"
  | "primary-card-simple"
  | "primary-dark-badge-group"

type Billing = "monthly" | "annual"

type Plan = {
  name: string
  icon: React.ReactNode
  price: Record<Billing, string>
  description: string
  features: string[]
  href: string
  popular?: boolean
}

const PLANS: Plan[] = [
  {
    name: "Basic plan",
    icon: <BoltIcon />,
    price: { monthly: "$10", annual: "$8" },
    description: "Our most popular plan.",
    features: [
      "Access to all basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20 GB individual data",
      "Basic chat and email support",
    ],
    href: "#basic",
  },
  {
    name: "Business plan",
    icon: <Layers2Icon />,
    price: { monthly: "$20", annual: "$16" },
    description: "Growing teams up to 20 users.",
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40 GB individual data",
      "Priority chat and email support",
    ],
    href: "#business",
    popular: true,
  },
  {
    name: "Enterprise plan",
    icon: <Layers3Icon />,
    price: { monthly: "$40", annual: "$32" },
    description: "Advanced features + unlimited users.",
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
const CARD =
  "flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-(--color-border-secondary-alt) print:break-inside-avoid"

// Từ 768 px thẻ mượn hàng của lưới ngoài: nút và đường kẻ của các thẻ cạnh nhau thẳng hàng dù mô tả dài ngắn khác nhau.
const LEVEL =
  "tablet:grid tablet:grid-cols-1 tablet:grid-rows-subgrid tablet:gap-0 print:row-auto print:flex"

type CheckStyle = "line-success" | "line-brand" | "filled-brand"

function Features({
  plan,
  check,
  brandText = check !== "line-success",
  className,
}: {
  plan: Plan
  check: CheckStyle
  /** Chữ brand cho thẻ nền brand. */
  brandText?: boolean
  className?: string
}) {
  return (
    <ul
      aria-label={`${plan.name} features`}
      className={cn("flex flex-col gap-2xl", className)}
    >
      {plan.features.map((feature) => (
        <li
          key={feature}
          className={cn(
            "flex items-start gap-xl text-md",
            brandText ? "text-brand-secondary" : "text-tertiary"
          )}
        >
          {check === "filled-brand" ? (
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-solid text-fg-on-brand-solid"
            >
              <CheckIcon className="size-3.5" />
            </span>
          ) : (
            <CircleCheckIcon
              aria-hidden
              className={cn(
                "size-6 shrink-0",
                check === "line-success"
                  ? "text-(--color-check-icon-fg-success)"
                  : "text-(--color-check-icon-fg-brand)"
              )}
            />
          )}
          {feature}
        </li>
      ))}
    </ul>
  )
}

function Actions({ plan, sales }: { plan: Plan; sales?: boolean }) {
  const name = plan.name.toLowerCase()
  return (
    <div className="flex flex-col gap-xl">
      <Button size="xl" className="w-full" render={<a href={plan.href} />}>
        Get started<span className="sr-only"> with the {name}</span>
      </Button>
      {sales ? (
        <Button
          size="xl"
          hierarchy="secondary"
          className="w-full"
          render={<a href="#sales" />}
        >
          Chat to sales<span className="sr-only"> about the {name}</span>
        </Button>
      ) : null}
    </div>
  )
}

function Price({ value, className }: { value: string; className?: string }) {
  return (
    <p className={cn("text-display-lg font-semibold", className)}>
      {value}/mth
    </p>
  )
}

/** Thẻ badge (gray-badge, simple-accent-line). */
function BadgeCard({
  plan,
  billing,
  className,
}: {
  plan: Plan
  billing: Billing
  className?: string
}) {
  return (
    <li
      className={cn(
        "flex flex-col print:break-inside-avoid",
        LEVEL,
        "tablet:row-span-2",
        className
      )}
    >
      <div className="flex flex-col justify-between gap-4xl px-4xl pt-4xl pb-5xl tablet:gap-2xl tablet:px-5xl tablet:pt-6xl">
        <div className="flex flex-col items-center gap-2xl text-center">
          <h3>
            <Badge type="outline-pill" size="lg" color="brand">
              {plan.name}
            </Badge>
          </h3>
          <div className="flex flex-col gap-md">
            <Price value={plan.price[billing]} className="text-primary" />
            <p className="text-md text-tertiary">{plan.description}</p>
          </div>
        </div>
        <Actions plan={plan} sales />
      </div>
      <div className="flex flex-1 flex-col gap-5xl px-4xl pb-6xl tablet:px-5xl print:basis-auto">
        <hr className="border-secondary" />
        <Features plan={plan} check="line-success" />
      </div>
    </li>
  )
}

function BannerCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  return (
    <li
      className={cn(
        CARD,
        // Hàng đầu của lưới dành cho dải, hai thẻ kia bắt đầu từ hàng hai: giá, tên, danh sách và nút của ba thẻ luôn thẳng nhau.
        "desktop:grid desktop:grid-cols-1 desktop:grid-rows-subgrid",
        plan.popular
          ? "desktop:row-span-4 desktop:row-start-1"
          : "desktop:row-span-3 desktop:row-start-2"
      )}
    >
      {/* Tương phản cao: khung thẻ đã kẻ ba cạnh trên, trái, phải của dải, dải chỉ kẻ cạnh dưới. */}
      {plan.popular ? (
        <p className="bg-brand-solid px-md py-xl text-center text-sm font-semibold text-on-brand-solid forced-colors:border-b forced-colors:[--forced-edge:0px]!">
          Most popular plan
        </p>
      ) : null}
      <div className="flex flex-col items-center gap-2xl px-4xl pt-5xl text-center tablet:px-5xl">
        <Price value={plan.price[billing]} className="text-primary" />
        <div className="flex flex-col gap-xs">
          <h3 className="text-xl font-semibold text-primary">{plan.name}</h3>
          <p className="text-md text-tertiary">{plan.description}</p>
        </div>
      </div>
      <Features
        plan={plan}
        check="line-success"
        className="flex-1 px-4xl py-5xl tablet:px-5xl tablet:pb-6xl"
      />
      <div className="px-4xl pb-5xl tablet:px-5xl">
        <Actions plan={plan} sales />
      </div>
    </li>
  )
}

function PrimaryCard({
  plan,
  billing,
  icon,
}: {
  plan: Plan
  billing: Billing
  icon: boolean
}) {
  const note = billing === "annual" ? "Billed annually." : "Billed monthly."
  return (
    <li className="flex flex-col bg-brand-primary-alt forced-edge print:break-inside-avoid">
      {icon ? (
        <div className="flex flex-col items-center gap-md px-4xl pt-4xl text-center tablet:px-5xl tablet:pt-5xl">
          <div className="flex flex-col items-center gap-2xl">
            <FeaturedIcon size="lg" color="brand" type="soft">
              {plan.icon}
            </FeaturedIcon>
            <h3 className="text-xl font-semibold text-brand-secondary">
              {plan.name}
            </h3>
          </div>
          <Price value={plan.price[billing]} className="text-brand-primary" />
          <p className="text-md text-brand-secondary">{note}</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2xl px-4xl pt-6xl text-center tablet:px-5xl">
          <Price value={plan.price[billing]} className="text-brand-primary" />
          <div className="flex flex-col gap-xs">
            <h3 className="text-xl font-semibold text-brand-secondary">
              {plan.name}
            </h3>
            <p className="text-md text-brand-secondary">{note}</p>
          </div>
        </div>
      )}
      <Features
        plan={plan}
        check={icon ? "line-brand" : "filled-brand"}
        className="flex-1 px-4xl py-5xl tablet:px-5xl tablet:pb-6xl"
      />
      <div className="px-4xl pb-5xl tablet:px-5xl">
        <Actions plan={plan} />
      </div>
    </li>
  )
}

function BadgeGroupCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  return (
    <li className={cn(CARD, LEVEL, "tablet:row-span-3")}>
      <div className="flex flex-col items-center gap-4xl p-4xl pb-5xl text-center tablet:p-5xl">
        {/* Chữ giãn ra thì nhãn lấn vào lề thẻ chứ không bị cắt. */}
        <h3 className="max-w-[calc(100%+2*var(--spacing-3xl))]">
          <BadgeGroup
            type="badge-modern"
            color="brand"
            size="lg"
            label={plan.name}
            showIcon={false}
            render={<span />}
            // Chỉ là nhãn, không bấm được: rê chuột không đổi nền.
            className="hover:bg-primary"
          >
            {plan.popular ? "Most popular" : null}
          </BadgeGroup>
        </h3>
        <div className="flex flex-col gap-md">
          <Price value={plan.price[billing]} className="text-primary" />
          <p className="text-md text-tertiary">{plan.description}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-5xl px-4xl tablet:px-5xl print:basis-auto">
        <hr className="border-secondary" />
        <Features
          plan={plan}
          check="line-brand"
          brandText={false}
          className="flex-1 print:basis-auto"
        />
        <hr className="border-secondary" />
      </div>
      <div className="p-4xl pb-5xl tablet:p-5xl">
        <Actions plan={plan} />
      </div>
    </li>
  )
}

export function PricingPageCards({
  type,
  className,
  ...props
}: React.ComponentProps<"div"> & { type: PricingPageCardsType }) {
  const [billing, setBilling] = React.useState<Billing>("monthly")
  const tabs = type !== "gray-badge" && type !== "primary-card-simple"
  const overlap = type === "gray-badge" || type === "primary-dark-badge-group"
  const pricingPlans =
    type === "simple-banner" ||
    type === "primary-card-icon" ||
    type === "simple-accent-line"

  const grid =
    "grid gap-2xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-3"
  let cards: React.ReactNode
  if (type === "simple-accent-line") {
    cards = (
      <div className="desktop:overflow-hidden desktop:shadow-lg desktop:ring-1 desktop:ring-(--color-border-secondary-alt)">
        <div
          aria-hidden
          className="h-2 forced-highlight bg-brand-solid max-desktop:hidden"
        />
        <ul className="grid gap-2xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-3 desktop:gap-0 desktop:divide-x desktop:divide-(--color-border-secondary) desktop:bg-primary">
          {PLANS.map((plan) => (
            <BadgeCard
              key={plan.name}
              plan={plan}
              billing={billing}
              className="max-desktop:bg-primary max-desktop:shadow-lg max-desktop:ring-1 max-desktop:ring-(--color-border-secondary-alt)"
            />
          ))}
        </ul>
      </div>
    )
  } else {
    cards = (
      <ul className={cn(grid, type === "simple-banner" && "desktop:gap-y-0")}>
        {PLANS.map((plan) =>
          type === "gray-badge" ? (
            <BadgeCard
              key={plan.name}
              plan={plan}
              billing={billing}
              className={CARD}
            />
          ) : type === "simple-banner" ? (
            <BannerCard key={plan.name} plan={plan} billing={billing} />
          ) : type === "primary-dark-badge-group" ? (
            <BadgeGroupCard key={plan.name} plan={plan} billing={billing} />
          ) : (
            <PrimaryCard
              key={plan.name}
              plan={plan}
              billing={billing}
              icon={type === "primary-card-icon"}
            />
          )
        )}
      </ul>
    )
  }

  return (
    <div
      data-slot="pricing-page-cards"
      data-type={type}
      className={cn("bg-primary", className)}
      {...props}
    >
      <HeaderSection
        theme={type === "primary-dark-badge-group" ? "brand" : "default"}
        alignment={type === "primary-card-simple" ? "left" : "center"}
        actions={type === "gray-badge" ? "buttons" : tabs ? "tabs" : "none"}
        subheading={pricingPlans ? null : "Pricing"}
        title={
          pricingPlans || type === "primary-dark-badge-group"
            ? "Pricing plans"
            : "Simple, transparent pricing"
        }
        description={
          pricingPlans || type === "primary-dark-badge-group"
            ? "Simple, transparent pricing that grows with you. Try any plan free for 30 days."
            : "We believe Healing UI should be accessible to all companies, no matter the size."
        }
        onTabChange={(value) => setBilling(value as Billing)}
        className={cn(
          type === "gray-badge" && "bg-secondary",
          type === "gray-badge" && "pb-11xl tablet:pb-48",
          type === "primary-dark-badge-group" && "pb-11xl tablet:pb-12xl"
        )}
      />
      <div
        className={cn(
          "relative pb-8xl tablet:pb-10xl",
          overlap && "-mt-8xl tablet:-mt-10xl"
        )}
      >
        <div className={CONTAINER}>{cards}</div>
      </div>
    </div>
  )
}
