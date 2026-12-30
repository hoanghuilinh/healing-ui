"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { Button } from "@/registry/healing/ui/button"
import { Input } from "@/registry/healing/ui/input"

// Block footer-17 (Figma Footer 1517:334473, type large-05): đệm trên 64 dưới 48 (mobile 48, 48), ba khối cách 64 (mobile 48).
// Khối trên: "Join our newsletter" Text xl Semibold (mobile lg), mô tả Text md text-tertiary cách 8, huy hiệu "Join 2,000+
// companies" cách 24; ô đăng ký rộng 400 bên phải; desktop đệm dưới 64 và kẻ dưới border-secondary (mobile không kẻ, ô đăng ký
// xếp dọc dưới cách 32). Giữa: 6 cột liên kết rộng 180 (mobile 3 cột, hai hàng). Dưới: kẻ trên, đệm trên 32, logo trái và bản
// quyền phải (mobile xếp dọc cách 24).
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (bóng inset); ẩn huy hiệu như Figma; ô nhập giữ nền trắng.
// Từ 768 px (Figma không vẽ cỡ này): ô đăng ký 360 đứng cạnh lời mời, sáu cột liên kết một hàng, dòng cuối nằm ngang.

type FooterColumn = { title: string; links: { label: string; href: string }[] }

const l = (label: string) => ({
  label,
  href: `#${label.toLowerCase().replace(/\s+/g, "-")}`,
})

const COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      "Overview",
      "Features",
      "Solutions",
      "Tutorials",
      "Pricing",
      "Releases",
    ].map(l),
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Press", "News", "Media kit", "Contact"].map(
      l
    ),
  },
  {
    title: "Resources",
    links: [
      "Blog",
      "Newsletter",
      "Events",
      "Help centre",
      "Tutorials",
      "Support",
    ].map(l),
  },
  {
    title: "Use cases",
    links: [
      "Startups",
      "Enterprise",
      "Government",
      "SaaS centre",
      "Marketplaces",
      "Ecommerce",
    ].map(l),
  },
  {
    title: "Social",
    links: ["X", "LinkedIn", "Facebook", "GitHub", "Dribbble", "YouTube"].map(
      l
    ),
  },
  {
    title: "Legal",
    links: [
      "Terms",
      "Privacy",
      "Cookies",
      "Licenses",
      "Settings",
      "Contact",
    ].map(l),
  },
]

const linkClass = (brand: boolean) =>
  cn(
    "rounded-xs text-sm font-semibold transition-colors outline-none focus-visible:shadow-focus-ring motion-reduce:transition-none",
    brand
      ? "text-secondary-on-brand hover:text-primary-on-brand"
      : "text-tertiary hover:text-tertiary-hover"
  )

function LinksColumn({
  column,
  brand,
  className,
}: {
  column: FooterColumn
  brand: boolean
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2xl", className)}>
      <h2
        className={cn(
          "text-sm font-semibold",
          brand ? "text-quaternary-on-brand" : "text-quaternary"
        )}
      >
        {column.title}
      </h2>
      <ul className="flex flex-col gap-xl">
        {column.links.map((link) => (
          <li key={link.label} className="flex">
            <a href={link.href} className={linkClass(brand)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const PEOPLE = ["AN", "BT", "CL", "DM", "EH"]

function SocialProofBadge() {
  return (
    <a
      href="#customers"
      className="flex w-max max-w-full items-center gap-md rounded-full bg-primary-alt py-sm pe-md ps-sm shadow-xs ring-1 ring-(--color-border-secondary-alt) outline-none focus-visible:shadow-focus-ring forced-colors:border"
    >
      <AvatarGroup size="sm" aria-hidden>
        {PEOPLE.map((p) => (
          <Avatar key={p}>
            <AvatarFallback>{p}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <span aria-hidden className="-me-px h-4 w-px shrink-0 bg-(--color-border-primary)" />
      <span className="flex items-center gap-sm text-sm font-semibold text-primary">
        Join 2,000+ companies
        <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-fg-quaternary rtl:-scale-x-100" />
      </span>
    </a>
  )
}

// Logo sản phẩm: thay khối này bằng logo thật (Figma .Footer logo, cao 28).
function FooterLogo({ brand }: { brand: boolean }) {
  return (
    <a
      href="#home"
      className="flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
    >
      <span
        aria-hidden
        className="flex size-7 items-center justify-center rounded-md bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-[18px]" />
      </span>
      <span
        className={cn(
          "text-lg font-bold",
          brand ? "text-primary-on-brand" : "text-primary"
        )}
      >
        Healing UI
      </span>
    </a>
  )
}

type FooterNewsletterGridProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterNewsletterGrid({
  theme = "default",
  title = "Join our newsletter",
  description = "We’ll send you a nice letter once per week. No spam.",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterNewsletterGridProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const [sent, setSent] = React.useState(false)
  return (
    <footer
      data-theme={theme}
      className={cn(
        "pt-7xl pb-7xl desktop:pt-8xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:gap-8xl">
        <div
          className={cn(
            "flex flex-col gap-5xl tablet:flex-row tablet:justify-between desktop:pb-8xl",
            brand
              ? "desktop:shadow-[inset_0_-1px_0_var(--color-border-brand-alt)] forced-colors:desktop:border-b"
              : "desktop:shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:desktop:border-b"
          )}
        >
          <div className="flex flex-col gap-4xl tablet:min-w-0 tablet:flex-1 desktop:w-[768px] desktop:flex-initial">
            <div className="flex flex-col gap-md">
              <h2
                className={cn(
                  "text-lg font-semibold desktop:text-xl",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                {title}
              </h2>
              <p
                className={cn(
                  "text-md",
                  brand ? "text-tertiary-on-brand" : "text-tertiary"
                )}
              >
                {description}
              </p>
            </div>
            {brand ? null : <SocialProofBadge />}
          </div>
          <form
            className="flex flex-col gap-2xl tablet:w-[360px] desktop:w-[400px]"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-2xl tablet:flex-row">
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                size="lg"
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="tablet:flex-1"
              />
              <Button type="submit" size="lg">
                Subscribe
              </Button>
            </div>
            <p
              role="status"
              className={cn(
                "text-sm empty:hidden",
                brand ? "text-secondary-on-brand" : "text-secondary"
              )}
            >
              {sent ? "Thanks for subscribing." : ""}
            </p>
          </form>
        </div>
        <nav
          aria-label={navLabel}
          className="flex flex-wrap gap-5xl"
        >
          {/* Các cột rộng bằng nhau; cột có từ dài thì rộng thêm cho đủ từ đó. */}
          {COLUMNS.map((column) => (
            <LinksColumn
              key={column.title}
              column={column}
              brand={brand}
              className="flex-1 basis-1/4 tablet:basis-0"
            />
          ))}
        </nav>
        <div
          className={cn(
            "flex flex-col gap-4xl pt-5xl tablet:flex-row tablet:items-center tablet:justify-between",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <FooterLogo brand={brand} />
          <p
            className={cn(
              "text-sm",
              brand ? "text-quaternary-on-brand" : "text-quaternary"
            )}
          >
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
