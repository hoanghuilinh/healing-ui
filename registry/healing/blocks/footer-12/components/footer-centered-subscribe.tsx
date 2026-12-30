"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Input } from "@/registry/healing/ui/input"

// Block footer-12 (Figma Footer 1517:334473, type large-16): phần trên như footer-11 (logo và 6 liên kết căn giữa; mobile
// logo trái, liên kết 2 cột). Hàng dưới kẻ trên, đệm trên 32: ô đăng ký rộng 400 (Input lg và Button lg cách 16, nhãn ẩn
// "Email address") trái, bản quyền phải; mobile ô nhập và nút tràn rộng xếp dọc, bản quyền dưới cách 32.
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (bóng inset); ô nhập giữ nền trắng.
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

type FooterCenteredSubscribeProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterCenteredSubscribe({
  theme = "default",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterCenteredSubscribeProps) {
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
        <div className="flex flex-col gap-5xl tablet:items-center">
          <FooterLogo brand={brand} />
          <LinksRow brand={brand} label={navLabel} center />
        </div>
        <div
          className={cn(
            "flex flex-col gap-5xl pt-5xl tablet:flex-row tablet:items-start tablet:justify-between",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <form
            className="flex flex-col gap-2xl tablet:w-[400px]"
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
          {/* Đệm trên 12: dòng chữ ngang giữa ô nhập cao 44; câu báo hiện ra bên dưới ô không đẩy nó xuống. */}
          <p
            className={cn(
              "text-sm tablet:pt-xl",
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
