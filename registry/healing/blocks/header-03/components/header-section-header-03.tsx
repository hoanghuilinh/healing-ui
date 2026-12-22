"use client"

import * as React from "react"
import { MagnifierIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block header-03 đến 07 (Figma Header section 1322:1923, đủ 3 alignment x 5 actions; header-01, 02 là hai tổ hợp làm trước):
// phần đầu trang con. Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Subheading Text md Semibold (mobile sm) màu
// brand, cách tiêu đề 12; tiêu đề Display lg (48, mobile 36) là h1; mô tả Text xl (mobile lg).
// alignment center, left: chữ tối đa 768 (căn giữa hoặc trái), mô tả cách tiêu đề 24 (mobile 16), actions cách chữ 48 (mobile 32).
// alignment space-between (desktop): subheading trên cùng; dưới là hai cột cách 32: trái tiêu đề và actions (cách 32), phải mô tả
// rộng 448 lệch xuống 12 (Figma: Tabs cách tiêu đề 48). Từ mobile tới tablet: như left.
// actions: none; buttons (Chat to sales, Get started xl; mobile xếp dọc tràn rộng, nút chính trên); tabs (Tabs track lg, mobile tràn
// rộng; theme brand dùng pill-brand cao 40 như Figma, chữ tab chưa chọn đổi sang on-brand: FB-117); email-capture (Input lg cao 48
// có dòng gợi ý và nút xl, rộng 448, mobile xếp dọc); search-bar (Input group lg rộng 320, mobile tràn rộng cao 44, form role search).
// theme brand: nền bg-brand-section, chữ on-brand.

export type HeaderSectionAlignment = "center" | "left" | "space-between"
export type HeaderSectionActions =
  "none" | "buttons" | "tabs" | "email-capture" | "search-bar"

type Tab = { value: string; label: string }

const TABS: Tab[] = [
  { value: "monthly", label: "Monthly billing" },
  { value: "annual", label: "Annual billing" },
]

type HeaderSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  alignment?: HeaderSectionAlignment
  actions?: HeaderSectionActions
  /** null: bỏ dòng subheading (Figma Pricing page header "Pricing plans"). */
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Tab cho actions tabs. */
  tabs?: Tab[]
  /** Tab đang chọn khi actions tabs (không điều khiển). */
  defaultTab?: string
  onTabChange?: (value: string) => void
  /** Thay toàn bộ khối actions (bỏ qua prop actions). */
  action?: React.ReactNode
}

function Actions({
  actions,
  brand,
  center,
  tabs,
  defaultTab,
  onTabChange,
}: {
  actions: HeaderSectionActions
  brand: boolean
  center: boolean
  tabs: Tab[]
  defaultTab?: string
  onTabChange?: (value: string) => void
}) {
  const id = React.useId()
  if (actions === "buttons") {
    return (
      <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
        <Button size="xl" hierarchy="secondary" render={<a href="#sales" />}>
          Chat to sales
        </Button>
        <Button size="xl" render={<a href="#signup" />}>
          Get started
        </Button>
      </div>
    )
  }
  if (actions === "tabs") {
    return (
      <Tabs
        defaultValue={defaultTab ?? tabs[0]?.value}
        onValueChange={(value) => onTabChange?.(String(value))}
        className="w-full tablet:w-auto"
      >
        <TabsList
          type={brand ? "pill-brand" : "track"}
          size="lg"
          aria-label="Billing period"
          className={cn(
            "*:data-[slot=tabs-trigger]:flex-1 tablet:w-fit tablet:*:data-[slot=tabs-trigger]:flex-none",
            brand &&
              "*:data-[slot=tabs-trigger]:not-data-active:not-hover:text-secondary-on-brand"
          )}
        >
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    )
  }
  if (actions === "email-capture") {
    return (
      <form
        className="flex w-full flex-col gap-2xl text-left tablet:w-[448px] tablet:flex-row tablet:items-start"
        onSubmit={(event) => event.preventDefault()}
      >
        <Field className="flex-1">
          <FieldLabel htmlFor={`${id}-email`} className="sr-only">
            Email
          </FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            size="lg"
            className="py-xl"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          <FieldDescription surface={brand ? "on-brand" : "default"}>
            We care about your data in our{" "}
            <a
              href="#privacy"
              className="rounded-xs underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
            >
              privacy policy
            </a>
            .
          </FieldDescription>
        </Field>
        <Button type="submit" size="xl">
          Get started
        </Button>
      </form>
    )
  }
  if (actions === "search-bar") {
    return (
      <form
        role="search"
        className={cn("w-full tablet:w-[320px]", center && "text-left")}
        onSubmit={(event) => event.preventDefault()}
      >
        <InputGroup size="lg">
          <InputGroupAddon>
            <MagnifierIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            name="q"
            aria-label="Search"
            placeholder="Search"
            className="tablet:py-xl"
          />
        </InputGroup>
      </form>
    )
  }
  return null
}

export function HeaderSection({
  theme = "default",
  alignment = "center",
  actions = "none",
  subheading = "About us",
  title = "About the company",
  description = "Simple, transparent pricing that grows with you. Try any plan free for 30 days.",
  tabs = TABS,
  defaultTab,
  onTabChange,
  action,
  className,
  ...props
}: HeaderSectionProps) {
  const brand = theme === "brand"
  const center = alignment === "center"
  const split = alignment === "space-between"
  const actionNode =
    action ??
    (actions === "none" ? null : (
      <Actions
        actions={actions}
        brand={brand}
        center={center}
        tabs={tabs}
        defaultTab={defaultTab}
        onTabChange={onTabChange}
      />
    ))
  const sub = (
    <p
      className={cn(
        "text-sm font-semibold tablet:text-md",
        brand ? "text-secondary-on-brand" : "text-brand-secondary"
      )}
    >
      {subheading}
    </p>
  )
  const heading = (
    <h1
      className={cn(
        "text-display-lg font-semibold",
        brand ? "text-primary-on-brand" : "text-primary"
      )}
    >
      {title}
    </h1>
  )
  const desc = (
    <p
      className={cn(
        "text-lg tablet:text-xl",
        brand ? "text-tertiary-on-brand" : "text-tertiary"
      )}
    >
      {description}
    </p>
  )
  return (
    <section
      data-theme={theme}
      data-alignment={alignment}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      {split ? (
        <div className="mx-auto grid w-full max-w-[1280px] px-2xl [grid-template-areas:'sub'_'h1'_'desc'_'act'] tablet:px-3xl desktop:grid-cols-[1fr_448px] desktop:gap-x-5xl desktop:[grid-template-areas:'sub_sub'_'h1_desc'_'act_desc']">
          {subheading == null ? null : (
            <div className="mb-xl [grid-area:sub]">{sub}</div>
          )}
          <div className="[grid-area:h1]">{heading}</div>
          <div className="mt-2xl [grid-area:desc] tablet:mt-4xl desktop:mt-xl">
            {desc}
          </div>
          {actionNode ? (
            <div
              className={cn(
                "mt-5xl [grid-area:act] tablet:mt-7xl",
                // Figma: Tabs cách tiêu đề 48, các actions khác 32.
                actions === "tabs" && !action
                  ? "desktop:mt-7xl"
                  : "desktop:mt-5xl"
              )}
            >
              {actionNode}
            </div>
          ) : null}
        </div>
      ) : (
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1280px] flex-col gap-5xl px-2xl tablet:gap-7xl tablet:px-3xl",
            center && "items-center text-center"
          )}
        >
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              {subheading == null ? null : sub}
              {heading}
            </div>
            {desc}
          </div>
          {actionNode}
        </div>
      )}
    </section>
  )
}
