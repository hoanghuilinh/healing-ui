import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block pricing-05 (Figma Pricing section 1394:210847, type simple-cards-02): đầu như pricing-01 (canh trái tối đa 768,
// subheading, Display md, mô tả Text xl, mobile lg), cách thẻ 64 (mobile 48). 3 thẻ gói (Pricing tier card type call-out) cách 32,
// mobile xếp dọc cách 16: bo 16, nền bg-primary, viền ngoài border-secondary-alt, shadow-lg; không có chân nền xám.
// Đầu thẻ canh giữa: giá Display lg Semibold (48, mobile 36), cách tên 16; tên Text xl Semibold, dòng phụ Text md text-tertiary
// cách 4; đệm trên 40, ngang 32 (mobile 24). Thân: 5 dòng tích (Check item text sm success: vòng 24 bg-success-secondary,
// dấu tích fg-success-primary, Text md text-tertiary cách 12) cách 16; đệm 32 32 40 (mobile 32 24). Chân: đệm ngang 32 (mobile
// 24), dưới 32, nút xl tràn rộng. Gói nổi bật có chú thích "Most popular!" (Text sm Semibold text-brand-secondary) và mũi tên vẽ
// tay (Figma Hand-drawn arrow 36, xuất SVG) nhô trên góc phải thẻ: khung 152 x 54 lệch lên 32, desktop tràn ra ngoài 64.

export type Plan = {
  name: string
  price: string
  note: string
  features: string[]
  href: string
  popular?: boolean
}

const PLANS: Plan[] = [
  {
    name: "Basic plan",
    price: "$10/mth",
    note: "Billed annually.",
    features: [
      "Access to all basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20 GB individual data",
      "Basic chat and email support",
    ],
    href: "#basic",
    popular: true,
  },
  {
    name: "Business plan",
    price: "$20/mth",
    note: "Billed annually.",
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40 GB individual data",
      "Priority chat and email support",
    ],
    href: "#business",
  },
  {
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

// Figma Hand-drawn arrow (arrow 36), xuất SVG, màu theo chữ (currentColor).
function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      width="59"
      height="46"
      viewBox="0 0 59 46"
      fill="none"
      className={className}
    >
      <path
        fill="currentColor"
        d="M8.46934 42.1088C8.31199 42.9222 8.84378 43.7091 9.65713 43.8664C10.4705 44.0238 11.2574 43.492 11.4147 42.6786L9.94204 42.3937L8.46934 42.1088ZM49.8329 3.45148C50.6538 3.34051 51.2294 2.58502 51.1184 1.76406C51.0074 0.943102 50.2519 0.367545 49.431 0.478521L49.6319 1.965L49.8329 3.45148ZM4.03603 31.9911C3.60916 31.2811 2.68756 31.0516 1.97758 31.4785C1.2676 31.9053 1.03809 32.8269 1.46496 33.5369L2.7505 32.764L4.03603 31.9911ZM8.22548 41.8701L6.93995 42.643L6.94067 42.6442L8.22548 41.8701ZM11.842 42.9209L11.2291 41.5518L11.2278 41.5524L11.842 42.9209ZM22.7611 39.6758C23.5172 39.3373 23.8557 38.4499 23.5172 37.6938C23.1787 36.9377 22.2913 36.5992 21.5352 36.9377L22.1481 38.3068L22.7611 39.6758ZM9.94204 42.3937C11.4147 42.6786 11.4147 42.679 11.4146 42.6792C11.4146 42.6792 11.4146 42.6794 11.4146 42.6794C11.4146 42.6794 11.4146 42.6792 11.4147 42.6786C11.4149 42.6776 11.4154 42.6755 11.416 42.6723C11.4172 42.666 11.4193 42.6556 11.4222 42.641C11.4281 42.612 11.4375 42.5667 11.4504 42.5059C11.4762 42.3842 11.5163 42.2006 11.5721 41.9611C11.6837 41.4819 11.8576 40.7796 12.1039 39.9023C12.5969 38.1466 13.3779 35.6973 14.5261 32.9384C16.8321 27.3978 20.5724 20.7218 26.3326 15.8605L25.3651 14.7142L24.3977 13.5678C18.1251 18.8616 14.1538 26.0254 11.7564 31.7857C10.553 34.6773 9.73434 37.2439 9.21562 39.0914C8.95608 40.0157 8.77112 40.7618 8.6503 41.2807C8.58987 41.5402 8.54545 41.743 8.51573 41.883C8.50087 41.953 8.48968 42.0074 8.48201 42.0452C8.47817 42.0642 8.47521 42.079 8.4731 42.0896C8.47205 42.095 8.47121 42.0992 8.47059 42.1024C8.47027 42.104 8.47001 42.1054 8.46981 42.1064C8.4697 42.107 8.46959 42.1076 8.46953 42.1078C8.46943 42.1084 8.46934 42.1088 9.94204 42.3937ZM25.3651 14.7142L26.3326 15.8605C38.1451 5.89135 47.5336 3.76229 49.8329 3.45148L49.6319 1.965L49.431 0.478521C46.5724 0.86493 36.6508 3.2269 24.3977 13.5678L25.3651 14.7142ZM2.7505 32.764L1.46496 33.5369L6.93995 42.643L8.22548 41.8701L9.51102 41.0972L4.03603 31.9911L2.7505 32.764ZM8.22548 41.8701L6.94067 42.6442C8.08293 44.54 10.4692 45.1811 12.4562 44.2894L11.842 42.9209L11.2278 41.5524C10.5267 41.8671 9.81489 41.6015 9.51029 41.096L8.22548 41.8701ZM11.842 42.9209L12.4549 44.29L22.7611 39.6758L22.1481 38.3068L21.5352 36.9377L11.2291 41.5518L11.842 42.9209Z"
      />
    </svg>
  )
}

export function PricingCalloutCards({
  plans = PLANS,
  popularLabel = "Most popular!",
  salesHref,
  className,
}: {
  plans?: Plan[]
  popularLabel?: React.ReactNode
  /** Thêm nút phụ "Chat to sales" dưới nút chính (Figma Pricing page header simple-call-out, thẻ cao 570). */
  salesHref?: string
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
          className="relative flex flex-col rounded-2xl bg-primary shadow-lg ring-1 ring-(--color-border-secondary-alt) print:mt-5xl print:break-inside-avoid"
        >
          {/* print:mt-5xl: chỗ cho chú thích nhô trên thẻ, không thì sang tờ mới chú thích rớt lại ở cuối tờ trước. */}
          {plan.popular ? (
            <p className="pointer-events-none absolute end-md -top-5xl h-[54px] min-w-[152px] ps-[59px] text-brand-secondary desktop:-end-8xl">
              <HandDrawnArrow className="absolute start-0 top-md rtl:-scale-x-100" />
              <span className="relative -top-px -me-xxs block text-sm font-semibold whitespace-nowrap">
                {popularLabel}
              </span>
            </p>
          ) : null}
          <div className="flex flex-col items-center gap-2xl px-4xl pt-6xl text-center tablet:px-5xl">
            <p className="text-display-lg font-semibold text-primary">
              {plan.price}
            </p>
            <div className="flex flex-col gap-xs">
              <h3 className="text-xl font-semibold text-primary">
                {plan.name}
              </h3>
              <p className="text-md text-tertiary">{plan.note}</p>
            </div>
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
                <span
                  aria-hidden
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success-secondary text-(--color-check-icon-fg-success)"
                >
                  <CheckIcon className="size-3.5" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-xl px-4xl pb-5xl tablet:px-5xl">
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
            {salesHref ? (
              <Button
                size="xl"
                hierarchy="secondary"
                className="w-full"
                render={<a href={salesHref} />}
              >
                Chat to sales
                <span className="sr-only">
                  {" "}
                  about the {plan.name.toLowerCase()}
                </span>
              </Button>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  )
}

type PricingCalloutProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  plans?: Plan[]
  popularLabel?: React.ReactNode
}

export function PricingCallout({
  subheading = "Pricing",
  title = "Simple, transparent pricing",
  description = "We believe Healing UI should be accessible to all companies, no matter the size.",
  plans = PLANS,
  popularLabel = "Most popular!",
  className,
  ...props
}: PricingCalloutProps) {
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
        <PricingCalloutCards plans={plans} popularLabel={popularLabel} />
      </div>
    </section>
  )
}
