import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block footer-18 (Figma Footer 1517:334473, type large-09): đệm trên 64 dưới 48 (mobile 48, 48), ba khối cách 64 (mobile 48).
// Khối kêu gọi căn giữa: tiêu đề Display sm Semibold, mô tả Text xl (mobile md) text-tertiary cách 16 (mobile 8), cách 48 (mobile
// 32) là hai Button xl cách 12: Chat to us (secondary) và Get started (primary); mobile hai nút tràn rộng xếp dọc, nút chính trên.
// Giữa: 6 cột liên kết rộng 180 (mobile 3 cột, hai hàng). Dưới: kẻ trên, đệm trên 32, logo trái và bản quyền phải.
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma).
// Từ 768 px (Figma không vẽ cỡ này): hai nút một hàng, sáu cột liên kết một hàng, dòng cuối nằm ngang.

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

type FooterCtaGridProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterCtaGrid({
  theme = "default",
  title = "Let’s get started on something great",
  description = "Join over 4,000+ startups already growing with Healing UI.",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterCtaGridProps) {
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
        <div className="flex flex-col items-center gap-5xl text-center desktop:gap-7xl">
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
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
            <Button
              size="xl"
              hierarchy="secondary"
              render={<a href="#chat-to-us" />}
            >
              Chat to us
            </Button>
            <Button size="xl" render={<a href="#get-started" />}>
              Get started
            </Button>
          </div>
        </div>
        <nav aria-label={navLabel} className="flex flex-wrap gap-5xl">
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
