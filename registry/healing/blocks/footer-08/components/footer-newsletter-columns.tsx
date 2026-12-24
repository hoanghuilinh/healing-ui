"use client"

import * as React from "react"
import { AsteriskIcon, ChevronRightIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { Button } from "@/registry/healing/ui/button"
import { Input } from "@/registry/healing/ui/input"

// Block footer-08 (Figma Footer 1517:334473, type large-04): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Desktop: logo, mô tả Text md text-tertiary rộng 320 và huy hiệu "Join 2,000+ companies" (pill nền bg-primary_alt viền
// border-secondary_alt, 5 avatar 24, kẻ dọc, mũi tên) bên trái; bên phải 2 cột liên kết (144, cách 32) và khối "Stay up to
// date" rộng 360 (Input lg và Button lg Subscribe cách 16). Mobile: logo, bản tin (nút tràn rộng), 2 cột liên kết.
// Hàng dưới kẻ trên border-secondary, đệm trên 32: bản quyền và 3 liên kết pháp lý cách 12 (mobile liên kết trên, cách 16).
// theme brand: nền bg-brand-section, chữ on-brand, ẩn huy hiệu như Figma, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma); ô nhập giữ nền trắng.

type FooterColumn = { title: string; links: { label: string; href: string }[] }

const l = (label: string) => ({
  label,
  href: `#${label.toLowerCase().replace(/\s+/g, "-")}`,
})

const ALL_COLUMNS: Record<string, FooterColumn> = {
  product: {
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
  company: {
    title: "Company",
    links: ["About us", "Careers", "Press", "News", "Media kit", "Contact"].map(
      l
    ),
  },
  resources: {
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
  social: {
    title: "Social",
    links: ["X", "LinkedIn", "Facebook", "GitHub", "Dribbble", "YouTube"].map(
      l
    ),
  },
  legal: {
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
}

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

const COLUMNS = [ALL_COLUMNS.product, ALL_COLUMNS.resources]
const LEGAL = ["Terms", "Privacy", "Cookies"].map(l)
const PEOPLE = ["AN", "BT", "CL", "DM", "EH"]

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
          "text-lg font-semibold",
          brand ? "text-primary-on-brand" : "text-primary"
        )}
      >
        Healing UI
      </span>
    </a>
  )
}

function SocialProofBadge() {
  return (
    <a
      href="#customers"
      className="flex w-fit items-center gap-xl rounded-full max-tablet:max-w-full bg-primary-alt py-sm pr-md pl-sm shadow-[inset_0_0_0_1px_var(--color-border-secondary-alt)] forced-colors:border outline-none focus-visible:shadow-focus-ring"
    >
      <AvatarGroup size="sm" aria-hidden>
        {PEOPLE.map((p) => (
          <Avatar key={p}>
            <AvatarFallback>{p}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <span aria-hidden className="h-4 w-px bg-(--color-border-primary)" />
      <span className="flex items-center gap-sm text-sm font-medium text-primary tablet:whitespace-nowrap">
        Join 2,000+ companies
        <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-fg-quaternary" />
      </span>
    </a>
  )
}

type FooterNewsletterColumnsProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  description?: React.ReactNode
  columns?: FooterColumn[]
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterNewsletterColumns({
  theme = "default",
  description = "Design amazing digital experiences that create more happy in the world.",
  columns = COLUMNS,
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterNewsletterColumnsProps) {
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:justify-between desktop:gap-8xl">
          <div className="flex flex-col gap-4xl desktop:w-[320px] desktop:shrink-0">
            <FooterLogo brand={brand} />
            <p
              className={cn(
                "text-md",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {description}
            </p>
            {brand ? null : <SocialProofBadge />}
          </div>
          <div className="flex flex-col gap-7xl desktop:w-[712px] desktop:min-w-0 desktop:flex-row desktop:gap-5xl">
            <nav
              aria-label={navLabel}
              className="order-2 grid grid-cols-2 gap-5xl desktop:order-1 desktop:w-[320px]"
            >
              {columns.map((column) => (
                <LinksColumn key={column.title} column={column} brand={brand} />
              ))}
            </nav>
            <form
              className="order-1 flex flex-col gap-2xl desktop:order-2 desktop:w-[360px]"
              onSubmit={(event) => {
                event.preventDefault()
                setSent(true)
              }}
            >
              <label
                htmlFor={`${id}-email`}
                className={cn(
                  "text-sm font-semibold",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                Stay up to date
              </label>
              <div className="flex flex-col gap-2xl desktop:flex-row">
                <Input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  size="lg"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  aria-describedby={`${id}-status`}
                  className="desktop:flex-1"
                />
                <Button type="submit" size="lg">
                  Subscribe
                </Button>
              </div>
              <p
                id={`${id}-status`}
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
        </div>
        <div
          className={cn(
            "flex flex-col gap-2xl pt-5xl desktop:flex-row desktop:items-center desktop:gap-5xl",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <ul className="flex gap-xl desktop:order-2" aria-label="Legal">
            {LEGAL.map((link) => (
              <li key={link.label} className="flex">
                <a
                  href={link.href}
                  className={cn(
                    "rounded-xs text-sm transition-colors outline-none focus-visible:shadow-focus-ring",
                    brand
                      ? "text-quaternary-on-brand hover:text-primary-on-brand"
                      : "text-quaternary hover:text-tertiary"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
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
