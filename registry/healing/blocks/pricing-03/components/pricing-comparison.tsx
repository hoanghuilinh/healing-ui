"use client"

import * as React from "react"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import MinusIcon from "@healing-icons/react/outline/minus"
import CircleCheckFillIcon from "@healing-icons/react/fill/circle-check"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/registry/healing/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block pricing-03 (Figma Pricing page header 1356:194746, type large-table-01): đầu như pricing-02 (canh giữa, Tabs track lg
// đổi giá Monthly/Annual). Desktop là bảng 4 cột 310 (khung 1280 lề 20): hàng tên gói (Text xl Semibold, Badge outline-pill md
// brand, cao 46, kẻ dưới), hàng giá (Display lg 48/60 + "per month" Text md Medium, mô tả Text sm, hai nút xl Get started và
// Chat to sales cách 12; đệm 32 24 48). Mỗi nhóm tính năng (Pricing table cell header column-header: tích đặc 16 trong ô 24
// bo 4 nền utility-brand-100, Text sm Semibold) cách nhau 40, kẻ dưới nhóm; dòng cao 64, xen kẽ nền bg-secondary, tên Text sm
// Medium kèm nút help (Popover), ô giá trị canh giữa: tích đặc fg-success-primary 24, gạch fg-quaternary 20 hoặc Text sm
// text-tertiary. Chân bảng: hai nút (đệm 40 24 32). Dưới desktop: từng gói xếp dọc (đầu gói lề 16, một nút Get started; bảng
// tràn rộng dòng cao 56, nhóm cách 32; chân gói hai nút), mỗi gói cách 64. Nút help có ở mọi cỡ màn: chạm cũng mở.

type Billing = "monthly" | "annual"
type Value = boolean | string

type Plan = {
  id: string
  name: string
  badge?: React.ReactNode
  description: string
  price: Record<Billing, string>
  href: string
  salesHref: string
}

export type Feature = { label: string; hint: string; values: Value[] }
export type FeatureGroup = { title: string; features: Feature[] }

const PLANS: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    badge: "Popular",
    description: "Basic features for up to 10 employees with everything you need.",
    price: { monthly: "$10", annual: "$8" },
    href: "#basic",
    salesHref: "#sales",
  },
  {
    id: "business",
    name: "Business",
    description: "Advanced features and reporting, better workflows and automation.",
    price: { monthly: "$20", annual: "$16" },
    href: "#business",
    salesHref: "#sales",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Personalized service and enterprise security for large teams.",
    price: { monthly: "$40", annual: "$32" },
    href: "#enterprise",
    salesHref: "#sales",
  },
]

export const GROUPS: FeatureGroup[] = [
  {
    title: "Overview",
    features: [
      { label: "Basic features", hint: "Projects, tasks, files and comments.", values: [true, true, true] },
      { label: "Users", hint: "People who can sign in to your workspace.", values: ["10", "20", "Unlimited"] },
      { label: "Individual data", hint: "Storage for each user.", values: ["20 GB", "40 GB", "Unlimited"] },
      { label: "Support", hint: "Chat and email support from our team.", values: [true, true, true] },
      { label: "Automated workflows", hint: "Rules that run tasks for you.", values: [false, true, true] },
      { label: "200+ integrations", hint: "Connect the tools you already use.", values: [false, true, true] },
    ],
  },
  {
    title: "Reporting and analytics",
    features: [
      { label: "Analytics", hint: "Dashboards for usage and progress.", values: ["Basic", "Advanced", "Advanced"] },
      { label: "Export reports", hint: "Download reports as CSV or PDF.", values: [true, true, true] },
      { label: "Scheduled reports", hint: "Send reports by email on a schedule.", values: [true, true, true] },
      { label: "API Access", hint: "Read and write data with our API.", values: [false, true, true] },
      { label: "Advanced reports", hint: "Custom charts and filters.", values: [false, true, true] },
      { label: "Saved reports", hint: "Keep report settings for later.", values: [false, true, true] },
      { label: "Customer properties", hint: "Add your own fields to customers.", values: [false, false, true] },
      { label: "Custom fields", hint: "Add your own fields to any record.", values: [false, false, true] },
    ],
  },
  {
    title: "User access",
    features: [
      { label: "SSO/SAML authentication", hint: "Sign in with your identity provider.", values: [true, true, true] },
      { label: "Advanced permissions", hint: "Roles and access per project.", values: [false, true, true] },
      { label: "Audit log", hint: "A record of every change.", values: [false, false, true] },
      { label: "Data history", hint: "Restore earlier versions of your data.", values: [false, false, true] },
    ],
  },
]

const BILLING: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly billing" },
  { value: "annual", label: "Annual billing" },
]

export function Cell({ value }: { value: Value }) {
  if (value === true)
    return (
      <>
        <CircleCheckFillIcon aria-hidden className="inline-block size-6 text-fg-success-primary" />
        <span className="sr-only">Included</span>
      </>
    )
  if (value === false)
    return (
      <>
        <MinusIcon aria-hidden className="inline-block size-5 text-fg-quaternary" />
        <span className="sr-only">Not included</span>
      </>
    )
  return <span className="text-sm text-tertiary">{value}</span>
}

export function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-xs text-sm font-semibold text-primary">
      <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-xs bg-utility-brand-100 text-utility-brand-600">
        <CircleCheckFillIcon className="size-4" />
      </span>
      {children}
    </span>
  )
}

/**
 * Tên tính năng kèm nút giải thích: rê chuột, bấm, Enter hay chạm đều mở (Tooltip không mở được bằng chạm). Vùng bấm rộng 32, trên
 * màn cảm ứng 48, hình vẫn 16.
 */
export function FeatureName({ feature }: { feature: Feature }) {
  return (
    <span className="flex items-center gap-xs">
      {feature.label}
      <Popover>
        <PopoverTrigger
          openOnHover
          aria-label={`About ${feature.label}`}
          className="relative inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-full text-fg-quaternary outline-none after:absolute after:-inset-md hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring pointer-coarse:after:-inset-2xl"
        >
          <CircleQuestionIcon aria-hidden className="size-4" />
        </PopoverTrigger>
        <PopoverContent side="top" className="w-70 gap-xxs">
          <PopoverTitle>{feature.label}</PopoverTitle>
          <PopoverDescription>{feature.hint}</PopoverDescription>
        </PopoverContent>
      </Popover>
    </span>
  )
}

function Price({ plan, billing, className }: { plan: Plan; billing: Billing; className?: string }) {
  return (
    <div className="flex flex-col gap-2xl">
      <p className="flex items-end gap-xs">
        <span className={cn("font-semibold text-primary", className)}>{plan.price[billing]}</span>
        <span className="text-md font-medium text-tertiary">
          per month<span className="sr-only">{billing === "annual" ? ", billed annually" : ", billed monthly"}</span>
        </span>
      </p>
      <p className="text-sm text-tertiary">{plan.description}</p>
    </div>
  )
}

function PlanActions({ plan, sales = true }: { plan: Plan; sales?: boolean }) {
  return (
    <div className="flex flex-col gap-xl">
      <Button size="xl" className="w-full" render={<a href={plan.href} />}>
        Get started<span className="sr-only"> with {plan.name}</span>
      </Button>
      {sales ? (
        <Button size="xl" hierarchy="secondary" className="w-full" render={<a href={plan.salesHref} />}>
          Chat to sales<span className="sr-only"> about {plan.name}</span>
        </Button>
      ) : null}
    </div>
  )
}

const RULE = "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"

// thead chỉ có tên gói: khi in, trình duyệt lặp lại hàng này ở mỗi tờ. Thêm cả giá và nút thì quá cao, Chrome thôi lặp.
function DesktopTable({ plans, groups, billing }: { plans: Plan[]; groups: FeatureGroup[]; billing: Billing }) {
  return (
    <table className="hidden w-full table-fixed border-collapse desktop:table">
      <caption className="sr-only">Compare plans</caption>
      <thead>
        <tr>
          <td className={cn("h-[46px] p-0", RULE)} />
          {plans.map((plan) => (
            <th key={plan.id} scope="col" className={cn("h-[46px] px-4xl pt-0 pb-2xl text-start align-top", RULE)}>
              <span className="flex items-center gap-md">
                <span className="text-xl font-semibold text-primary">{plan.name}</span>
                {plan.badge ? (
                  <Badge type="outline-pill" size="md" color="brand">
                    {plan.badge}
                  </Badge>
                ) : null}
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr className="print:break-inside-avoid">
          <td className="p-0" />
          {plans.map((plan) => (
            <td key={plan.id} className="px-4xl pt-5xl pb-7xl align-top">
              <div className="flex flex-col gap-4xl">
                <Price plan={plan} billing={billing} className="text-display-lg" />
                <PlanActions plan={plan} />
              </div>
            </td>
          ))}
        </tr>
      </tbody>
      {groups.map((group, gi) => (
        <tbody key={group.title} className={cn("[&>tr:last-child>*]:shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:[&>tr:last-child>*]:border-b")}>
          <tr className="print:break-inside-avoid print:break-after-avoid">
            <th scope="rowgroup" colSpan={plans.length + 1} className={cn("h-10 px-4xl pb-2xl text-start align-bottom", gi > 0 && "h-20 pt-6xl")}>
              <GroupTitle>{group.title}</GroupTitle>
            </th>
          </tr>
          {group.features.map((f, i) => (
            <tr key={f.label} className={cn("print:break-inside-avoid", i % 2 === 0 && "bg-secondary")}>
              <th scope="row" className="h-16 px-4xl text-start text-sm font-medium text-primary">
                <FeatureName feature={f} />
              </th>
              {plans.map((plan, pi) => (
                <td key={plan.id} className="h-16 px-4xl text-center">
                  <Cell value={f.values[pi] ?? false} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
      <tfoot className="print:table-row-group">
        <tr className="print:break-inside-avoid">
          <td className="p-0" />
          {plans.map((plan) => (
            <td key={plan.id} className="px-4xl pt-6xl pb-5xl align-top">
              <PlanActions plan={plan} />
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  )
}

function MobilePlans({ plans, groups, billing }: { plans: Plan[]; groups: FeatureGroup[]; billing: Billing }) {
  return (
    <div className="flex flex-col desktop:hidden">
      {plans.map((plan, pi) => (
        <div key={plan.id} className="-mx-2xl flex flex-col gap-5xl pb-8xl tablet:-mx-3xl">
          <div className="flex flex-col gap-2xl px-2xl tablet:px-3xl print:break-inside-avoid print:break-after-avoid">
            <div className="flex items-center gap-md">
              <h3 className="text-xl font-semibold text-primary">{plan.name}</h3>
              {plan.badge ? (
                <Badge type="outline-pill" size="md" color="brand">
                  {plan.badge}
                </Badge>
              ) : null}
            </div>
            <div className="flex flex-col gap-4xl">
              <Price plan={plan} billing={billing} className="text-display-2xl tablet:text-display-xl" />
              <PlanActions plan={plan} sales={false} />
            </div>
          </div>
          <table className="w-full border-collapse">
            <caption className="sr-only">{plan.name} features</caption>
            {groups.map((group, gi) => (
              <tbody key={group.title}>
                <tr className="print:break-inside-avoid print:break-after-avoid">
                  <th scope="rowgroup" colSpan={2} className={cn("h-10 px-2xl pb-2xl text-start align-bottom tablet:px-3xl", gi > 0 && "h-[72px] pt-5xl")}>
                    <GroupTitle>{group.title}</GroupTitle>
                  </th>
                </tr>
                {group.features.map((f, i) => (
                  <tr key={f.label} className={cn("print:break-inside-avoid", i % 2 === 0 && "bg-secondary")}>
                    <th scope="row" className="h-14 ps-2xl text-start text-sm font-medium text-primary tablet:ps-3xl">
                      <FeatureName feature={f} />
                    </th>
                    <td className="h-14 pe-2xl text-end tablet:pe-3xl">
                      <Cell value={f.values[pi] ?? false} />
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
          <div className="px-2xl tablet:px-3xl print:break-before-avoid print:break-inside-avoid">
            <PlanActions plan={plan} />
          </div>
        </div>
      ))}
    </div>
  )
}

type PricingComparisonProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  plans?: Plan[]
  groups?: FeatureGroup[]
  defaultBilling?: Billing
}

export function PricingComparison({
  subheading = "Pricing",
  title = "Compare our plans and find yours",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  plans = PLANS,
  groups = GROUPS,
  defaultBilling = "monthly",
  className,
  ...props
}: PricingComparisonProps) {
  return (
    <section className={cn("bg-primary pt-8xl tablet:pt-10xl desktop:pb-10xl desktop:print:pb-7xl", className)} {...props}>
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
            <DesktopTable plans={plans} groups={groups} billing={b.value} />
            <MobilePlans plans={plans} groups={groups} billing={b.value} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
