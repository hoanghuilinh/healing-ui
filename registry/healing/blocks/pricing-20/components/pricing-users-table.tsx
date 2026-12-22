"use client"

import * as React from "react"
import {
  BoltIcon,
  CheckIcon,
  CircleQuestionIcon,
  Layers2Icon,
  Layers3Icon,
} from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Slider } from "@/registry/healing/ui/slider"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/healing/ui/tooltip"
import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section-header-03"
import {
  Cell,
  GROUPS,
  GroupTitle,
  type Feature,
  type FeatureGroup,
} from "@/registry/healing/blocks/pricing-03/components/pricing-comparison"

// Block pricing-20 (Figma Pricing page header 1393:7528, type large-table-02): Header section canh trái kèm Tabs đổi giá,
// thanh trượt số người dùng (Slider md, nhãn dưới "12 users"), rồi bảng so sánh 4 cột 310 (khung 1280 lề 20). Đầu cột gói
// canh giữa: Featured icon md gray modern, tên Text xl Semibold brand, giá Display lg 48/60, ghi chú Text md; một nút xl
// (đệm 24 24 40, khe 32). Nhóm tính năng cách 40, nhóm đầu không tiêu đề; tiêu đề nhóm có icon tích ở mỗi cột gói (trang
// trí). Dòng cao 64 xen kẽ nền bg-secondary. Cột gói nổi bật (Business) có viền brand 2, bo 16, bao cả chân (đệm 32 24).
// Dưới desktop: từng gói xếp dọc canh trái (giá Display lg, mobile 36/44), bảng tràn rộng dòng cao 56, nhóm cách 32, mỗi gói cách 64.
// Khác Figma mobile: Figma bỏ Tabs ở Header section mobile; code giữ để đổi giá được trên điện thoại.

type Billing = "monthly" | "annual"

type Plan = {
  id: string
  name: string
  icon: React.ReactNode
  price: Record<Billing, string>
  description: string
  href: string
}

const PLANS: Plan[] = [
  {
    id: "basic",
    name: "Basic plan",
    icon: <BoltIcon />,
    price: { monthly: "$10", annual: "$8" },
    description: "Our most popular plan.",
    href: "#basic",
  },
  {
    id: "business",
    name: "Business plan",
    icon: <Layers2Icon />,
    price: { monthly: "$20", annual: "$16" },
    description: "Best for growing teams.",
    href: "#business",
  },
  {
    id: "enterprise",
    name: "Enterprise plan",
    icon: <Layers3Icon />,
    price: { monthly: "$40", annual: "$32" },
    description: "Best for large teams.",
    href: "#enterprise",
  },
]

// Nhóm đầu của Figma không có tiêu đề.
const TABLE_GROUPS: FeatureGroup[] = GROUPS.map((g, i) =>
  i === 0 ? { ...g, title: "" } : g
)

function PlanHeading({
  plan,
  billing,
  nameAs: Name = "span",
}: {
  plan: Plan
  billing: Billing
  nameAs?: "span" | "h2"
}) {
  return (
    <div className="flex flex-col gap-md">
      <div className="flex flex-col gap-3xl max-desktop:items-start desktop:items-center">
        <FeaturedIcon size="md" color="gray" type="modern">
          {plan.icon}
        </FeaturedIcon>
        <Name className="text-xl font-semibold text-brand-secondary">
          {plan.name}
        </Name>
      </div>
      <p className="text-display-lg font-semibold text-primary">
        {plan.price[billing]}/mth
        <span className="sr-only">
          {billing === "annual" ? ", billed annually" : ", billed monthly"}
        </span>
      </p>
      <p className="text-md text-tertiary">{plan.description}</p>
    </div>
  )
}

function GetStarted({ plan }: { plan: Plan }) {
  return (
    <Button size="xl" className="w-full" render={<a href={plan.href} />}>
      Get started<span className="sr-only"> with {plan.name}</span>
    </Button>
  )
}

function Hint({ feature }: { feature: Feature }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={`About ${feature.label}`}
            className="inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-full text-fg-quaternary outline-none hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring"
          />
        }
      >
        <CircleQuestionIcon aria-hidden className="size-4" />
      </TooltipTrigger>
      <TooltipContent>{feature.hint}</TooltipContent>
    </Tooltip>
  )
}

function GroupMark() {
  return (
    <span
      aria-hidden
      className="flex size-6 items-center justify-center rounded-full bg-utility-brand-100 text-utility-brand-600"
    >
      <CheckIcon className="size-4" />
    </span>
  )
}

function DesktopTable({
  plans,
  groups,
  billing,
  highlight,
}: {
  plans: Plan[]
  groups: FeatureGroup[]
  billing: Billing
  highlight: number
}) {
  const cols = plans.length + 1
  return (
    <div className="relative max-desktop:hidden">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 rounded-2xl border-2 border-brand"
        style={{
          left: `${((highlight + 1) / cols) * 100}%`,
          width: `${100 / cols}%`,
        }}
      />
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">Compare plans</caption>
        <thead>
          <tr>
            <td className="p-0" />
            {plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className="px-4xl pt-4xl pb-6xl text-center align-top font-normal"
              >
                <div className="flex flex-col gap-5xl">
                  <PlanHeading plan={plan} billing={billing} />
                  <GetStarted plan={plan} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group, gi) => (
          <tbody key={group.title || gi}>
            {group.title ? (
              <tr>
                <th
                  scope="rowgroup"
                  className="h-20 px-4xl pt-6xl pb-2xl text-start align-bottom"
                >
                  <GroupTitle>{group.title}</GroupTitle>
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="px-4xl pb-2xl align-bottom">
                    <GroupMark />
                  </td>
                ))}
              </tr>
            ) : null}
            {group.features.map((f, i) => (
              <tr key={f.label} className={cn(i % 2 === 0 && "bg-secondary")}>
                <th
                  scope="row"
                  className="h-16 px-4xl text-start text-sm font-medium text-primary"
                >
                  <span className="flex items-center gap-xs">
                    {f.label}
                    <Hint feature={f} />
                  </span>
                </th>
                {plans.map((plan, pi) => (
                  <td key={plan.id} className="h-16 px-4xl text-center">
                    <Cell value={f.values[pi]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
        <tfoot>
          <tr>
            <td className="p-0" />
            {plans.map((plan) => (
              <td key={plan.id} className="px-4xl py-5xl">
                <GetStarted plan={plan} />
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

function MobilePlans({
  plans,
  groups,
  billing,
}: {
  plans: Plan[]
  groups: FeatureGroup[]
  billing: Billing
}) {
  return (
    <div className="desktop:hidden">
      {plans.map((plan, pi) => (
        <div
          key={plan.id}
          className="-mx-2xl flex flex-col gap-5xl pb-8xl tablet:-mx-3xl"
        >
          <div className="flex flex-col gap-5xl px-2xl tablet:px-3xl">
            <PlanHeading plan={plan} billing={billing} nameAs="h2" />
            <GetStarted plan={plan} />
          </div>
          <table className="w-full border-collapse">
            <caption className="sr-only">{plan.name} features</caption>
            {groups.map((group, gi) => (
              <tbody key={group.title || gi}>
                {group.title ? (
                  <tr>
                    <th
                      scope="rowgroup"
                      colSpan={2}
                      className="h-[72px] px-2xl pt-5xl pb-2xl text-start align-bottom tablet:px-3xl"
                    >
                      <GroupTitle>{group.title}</GroupTitle>
                    </th>
                  </tr>
                ) : null}
                {group.features.map((f, i) => (
                  <tr
                    key={f.label}
                    className={cn(i % 2 === 0 && "bg-secondary")}
                  >
                    <th
                      scope="row"
                      className="h-14 ps-2xl text-start text-sm font-medium text-primary tablet:ps-3xl"
                    >
                      {f.label}
                    </th>
                    <td className="h-14 pe-2xl text-end tablet:pe-3xl">
                      <Cell value={f.values[pi]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
          <div className="px-2xl tablet:px-3xl">
            <GetStarted plan={plan} />
          </div>
        </div>
      ))}
    </div>
  )
}

type PricingUsersTableProps = React.ComponentProps<"div"> & {
  plans?: Plan[]
  groups?: FeatureGroup[]
  /** Vị trí gói nổi bật (viền brand) trong plans. Mặc định 1 (Business). */
  highlight?: number
  defaultUsers?: number
}

export function PricingUsersTable({
  plans = PLANS,
  groups = TABLE_GROUPS,
  highlight = 1,
  defaultUsers = 12,
  className,
  ...props
}: PricingUsersTableProps) {
  const [billing, setBilling] = React.useState<Billing>("monthly")
  return (
    <div
      data-slot="pricing-users-table"
      className={cn("bg-primary", className)}
      {...props}
    >
      <HeaderSection
        alignment="left"
        actions="tabs"
        subheading="Pricing"
        title="Simple, transparent pricing"
        description="We believe Healing UI should be accessible to all companies, no matter the size."
        onTabChange={(value) => setBilling(value as Billing)}
      />
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <Slider
          size="md"
          valueLabel="bottom"
          min={1}
          max={24}
          defaultValue={defaultUsers}
          aria-label="Number of users"
          getValueText={(f) => `${f} users`}
          formatValueLabel={(f) => `${f} users`}
        />
      </div>
      <div className="mx-auto w-full max-w-[1280px] px-2xl pt-8xl tablet:px-3xl desktop:py-10xl">
        <DesktopTable
          plans={plans}
          groups={groups}
          billing={billing}
          highlight={highlight}
        />
        <MobilePlans plans={plans} groups={groups} billing={billing} />
      </div>
    </div>
  )
}
