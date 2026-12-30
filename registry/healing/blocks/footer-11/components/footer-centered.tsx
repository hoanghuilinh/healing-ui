import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"

// Block footer-11 (Figma Footer 1517:334473, type large-15): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Desktop: logo và hàng 6 liên kết căn giữa, cách 32. Mobile: logo trái, liên kết 2 cột 3 dòng.
// Hàng dưới kẻ trên, đệm trên 32: bản quyền trái, 3 liên kết pháp lý phải cách 12 (mobile liên kết trên, cách 16).
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma).
// Từ 768 px (Figma không vẽ cỡ này): xếp như desktop.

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

type FooterCenteredProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterCentered({
  theme = "default",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterCenteredProps) {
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
        <div className="flex flex-col gap-5xl tablet:items-center">
          <FooterLogo brand={brand} />
          <LinksRow brand={brand} label={navLabel} center />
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
