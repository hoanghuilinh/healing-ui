import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block footer-15 (Figma Footer 1517:334473, type large-13): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Khối kêu gọi căn giữa (mobile căn trái): logomark 32, cách 48 (mobile 32) là tiêu đề Display sm Semibold và mô tả Text xl
// (mobile md) text-tertiary cách 16 (mobile 8), cách 48 (mobile 32) là hai Button xl cách 12: View demo (secondary, icon phát)
// và Get started (primary); mobile hai nút tràn rộng xếp dọc, nút chính trên.
// Hàng dưới kẻ trên, đệm trên 32: bản quyền trái, 3 liên kết pháp lý phải (mobile liên kết trên, cách 16).
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma).
// Từ 768 px (Figma không vẽ cỡ này): xếp như desktop.

type FooterLink = { label: string; href: string }

const l = (label: string): FooterLink => ({
  label,
  href: `#${label.toLowerCase().replace(/\s+/g, "-")}`,
})

const LEGAL = ["Terms", "Privacy", "Cookies"].map(l)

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

type FooterCtaProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  copyright?: React.ReactNode
}

export function FooterCta({
  theme = "default",
  title = "Let’s get started on something great",
  description = "Join over 4,000+ startups already growing with Healing UI.",
  copyright = "© 2077 Healing UI. All rights reserved.",
  className,
  ...props
}: FooterCtaProps) {
  const brand = theme === "brand"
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
        <div className="flex flex-col gap-5xl tablet:items-center tablet:text-center desktop:gap-7xl">
          {/* Logomark sản phẩm: thay bằng logo thật (Figma Logomark 32). */}
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-md bg-brand-solid text-fg-white"
          >
            <AsteriskIcon className="size-5" />
          </span>
          <div className="flex flex-col gap-md desktop:w-[768px] desktop:gap-2xl">
            <h2
              className={cn(
                "text-display-sm font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "text-md desktop:text-xl",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {description}
            </p>
          </div>
          <div className="flex flex-col-reverse gap-xl tablet:flex-row">
            <Button
              size="xl"
              hierarchy="secondary"
              iconLeading={<CirclePlayIcon />}
              render={<a href="#demo" />}
            >
              View demo
            </Button>
            <Button size="xl" render={<a href="#get-started" />}>
              Get started
            </Button>
          </div>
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
