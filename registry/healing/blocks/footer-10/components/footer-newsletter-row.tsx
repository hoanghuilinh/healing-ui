"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Input } from "@/registry/healing/ui/input"

// Block footer-10 (Figma Footer 1517:334473, type large-08): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Trái: logo, cách 32 là hàng 6 liên kết; phải: "Stay up to date" rộng 360 (Input lg và Button lg Subscribe cách 16). Mobile:
// logo, liên kết 2 cột, khối bản tin (nút tràn rộng) cách 48.
// Hàng dưới kẻ trên, đệm trên 32: bản quyền trái, 3 liên kết pháp lý phải cách 12 (mobile liên kết trên, cách 16).
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (bóng inset); ô nhập giữ nền trắng.
// Từ 768 px (Figma không vẽ cỡ này): liên kết một hàng, ô đăng ký rộng 448 ở dưới, dòng cuối nằm ngang.

type FooterLink = { label: string; href: string }

const l = (label: string): FooterLink => ({
  label,
  href: `#${label.toLowerCase().replace(/\s+/g, "-")}`,
})

const linkClass = (brand: boolean) =>
  cn(
    "rounded-xs text-sm font-semibold transition-colors outline-none focus-visible:shadow-focus-ring motion-reduce:transition-none",
    brand
      ? "text-secondary-on-brand hover:text-primary-on-brand"
      : "text-tertiary hover:text-tertiary-hover"
  )

const LINKS = [
  "Overview",
  "Features",
  "Pricing",
  "Careers",
  "Help",
  "Privacy",
].map(l)
const LEGAL = ["Terms", "Privacy", "Cookies"].map(l)

// Hàng 6 liên kết (Footer link Text sm Semibold, cách 32; Link md trong Figma cỡ 14); mobile thành 2 cột 3 dòng cách 12 như Figma.
function LinksRow({
  brand,
  label,
  center = false,
}: {
  brand: boolean
  label: string
  center?: boolean
}) {
  return (
    <nav aria-label={label}>
      <ul
        className={cn(
          "grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-5xl gap-y-xl tablet:flex tablet:flex-wrap",
          center && "tablet:justify-center"
        )}
      >
        {LINKS.map((link) => (
          <li key={link.label} className="flex">
            <a href={link.href} className={linkClass(brand)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function LegalLinks({
  brand,
  className,
}: {
  brand: boolean
  className?: string
}) {
  return (
    <ul aria-label="Legal" className={cn("flex gap-xl", className)}>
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

type FooterNewsletterRowProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterNewsletterRow({
  theme = "default",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterNewsletterRowProps) {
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:justify-between">
          <div className="flex flex-col gap-5xl">
            <FooterLogo brand={brand} />
            <LinksRow brand={brand} label={navLabel} />
          </div>
          <form
            className="flex flex-col gap-2xl tablet:w-[448px] desktop:w-[360px]"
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
        <div
          className={cn(
            "flex flex-col gap-2xl pt-5xl tablet:flex-row tablet:items-center tablet:justify-between",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <LegalLinks brand={brand} className="tablet:order-2" />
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
