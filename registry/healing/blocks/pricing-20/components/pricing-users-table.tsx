"use client"

import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import Layers2Icon from "@healing-icons/react/outline/layers-2"
import Layers3Icon from "@healing-icons/react/outline/layers-3"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Slider } from "@/registry/healing/ui/slider"
import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section-header-03"
import {
  Cell,
  FeatureName,
  GROUPS,
  GroupTitle,
  type FeatureGroup,
} from "@/registry/healing/blocks/pricing-03/components/pricing-comparison"

// Block pricing-20 (Figma Pricing page header 1393:7528, type large-table-02): Header section canh trái kèm Tabs đổi giá,
// thanh trượt số người dùng (Slider md, nhãn dưới "12 users"), rồi bảng so sánh 4 cột 310 (khung 1280 lề 20). Đầu cột gói
// canh giữa: Featured icon md gray modern, tên Text xl Semibold brand, giá Display lg 48/60, ghi chú Text md; một nút xl
// (đệm 24 24 40, khe 32). Nhóm tính năng cách 40, nhóm đầu không tiêu đề; tiêu đề nhóm trải cả hàng.
// Dòng cao 64 xen kẽ nền bg-secondary. Cột gói nổi bật (Business) có viền brand 2, bo 16, bao cả chân (đệm 32 24).
// thead chỉ có biểu tượng và tên gói: khi in, trình duyệt lặp lại hàng này ở mỗi tờ. Thêm cả giá và nút thì quá cao, Chrome thôi lặp.
// Dưới desktop: từng gói xếp dọc canh trái (giá Display lg, mobile 36/44), bảng tràn rộng dòng cao 56, nhóm cách 32, mỗi gói cách 64.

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

function PlanName({
  plan,
  as: Name = "span",
}: {
  plan: Plan
  as?: "span" | "h2"
}) {
  return (
    <div className="flex flex-col gap-3xl max-desktop:items-start desktop:items-center">
      <FeaturedIcon size="md" color="gray" type="modern">
        {plan.icon}
      </FeaturedIcon>
      <Name className="text-xl font-semibold text-brand-secondary">
        {plan.name}
      </Name>
    </div>
  )
}

function PlanPrice({ plan, billing }: { plan: Plan; billing: Billing }) {
  return (
    <div className="flex flex-col gap-md">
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
          insetInlineStart: `${((highlight + 1) / cols) * 100}%`,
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
                className="px-4xl pt-4xl pb-md text-center align-top font-normal"
              >
                <PlanName plan={plan} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="print:break-inside-avoid">
            <td className="p-0" />
            {plans.map((plan) => (
              <td key={plan.id} className="px-4xl pb-6xl text-center align-top">
                <div className="flex flex-col gap-5xl">
                  <PlanPrice plan={plan} billing={billing} />
                  <GetStarted plan={plan} />
                </div>
              </td>
            ))}
          </tr>
        </tbody>
        {groups.map((group, gi) => (
          <tbody key={group.title || gi}>
            {group.title ? (
              <tr className="print:break-inside-avoid print:break-after-avoid">
                <th
                  scope="rowgroup"
                  colSpan={cols}
                  className="h-20 px-4xl pt-6xl pb-2xl text-start align-bottom"
                >
                  <GroupTitle>{group.title}</GroupTitle>
                </th>
              </tr>
            ) : null}
            {group.features.map((f, i) => (
              <tr
                key={f.label}
                className={cn(
                  "print:break-inside-avoid",
                  i % 2 === 0 && "bg-secondary"
                )}
              >
                <th
                  scope="row"
                  className="h-16 px-4xl text-start text-sm font-medium text-primary"
                >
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
          <div className="flex flex-col gap-5xl px-2xl tablet:px-3xl print:break-inside-avoid print:break-after-avoid">
            <div className="flex flex-col gap-md">
              <PlanName plan={plan} as="h2" />
              <PlanPrice plan={plan} billing={billing} />
            </div>
            <GetStarted plan={plan} />
          </div>
          <table className="w-full border-collapse">
            <caption className="sr-only">{plan.name} features</caption>
            {groups.map((group, gi) => (
              <tbody key={group.title || gi}>
                {group.title ? (
                  <tr className="print:break-inside-avoid print:break-after-avoid">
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
                    className={cn(
                      "print:break-inside-avoid",
                      i % 2 === 0 && "bg-secondary"
                    )}
                  >
                    <th
                      scope="row"
                      className="h-14 ps-2xl text-start text-sm font-medium text-primary tablet:ps-3xl"
                    >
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
      <div className="mx-auto w-full max-w-[1280px] px-2xl pt-8xl tablet:px-3xl desktop:py-10xl desktop:print:pb-0">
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
