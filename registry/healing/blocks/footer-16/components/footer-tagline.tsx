import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"

// Block footer-16 (Figma Footer 1517:334473, type large-14): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Logo trái, 3 cột liên kết phải (rộng 171, cách 32; mobile 3 cột dưới logo cách 48). Hàng dưới kẻ trên, đệm trên 32:
// "Move faster with Healing UI" Text lg Semibold và mô tả Text md text-tertiary cách 4 (rộng 768) trái, bản quyền phải căn đáy;
// mobile xếp dọc cách 32.
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma).
// Từ 768 px (Figma không vẽ cỡ này): xếp như desktop; câu giới thiệu nhường chỗ để bản quyền luôn nằm một dòng.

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

type FooterTaglineProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterTagline({
  theme = "default",
  title = "Move faster with Healing UI",
  description = "Save countless hours of design and ship great looking designs faster.",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterTaglineProps) {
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
        <div className="flex flex-col gap-7xl tablet:flex-row tablet:items-start tablet:justify-between">
          <FooterLogo brand={brand} />
          <nav
            aria-label={navLabel}
            className="grid grid-cols-3 gap-5xl tablet:max-w-[576px] tablet:flex-1"
          >
            {COLUMNS.map((column) => (
              <LinksColumn key={column.title} column={column} brand={brand} />
            ))}
          </nav>
        </div>
        <div
          className={cn(
            "flex flex-col gap-5xl pt-5xl tablet:flex-row tablet:items-end tablet:justify-between",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <div className="flex flex-col gap-xs tablet:max-w-[768px] tablet:flex-1">
            <p
              className={cn(
                "text-lg font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </p>
            <p
              className={cn(
                "text-md",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {description}
            </p>
          </div>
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
