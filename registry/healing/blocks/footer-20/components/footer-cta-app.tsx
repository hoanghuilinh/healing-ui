import * as React from "react"
import { AsteriskIcon, CirclePlayIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block footer-20 (Figma Footer 1517:334473, type large-11): đệm trên 64 dưới 48 (mobile 48, 48), các khối cách 64 (mobile 48).
// Khối kêu gọi căn giữa: tiêu đề Display sm Semibold, mô tả Text xl (mobile md), hai Button xl (View demo secondary có icon
// phát, Get started primary); đệm dưới 64 (mobile 32) và kẻ dưới. Giữa như footer-09: logo, mô tả, hàng 6 liên kết và cột
// "Get the app" (mobile khối riêng). Dưới: bản quyền và 5 mạng xã hội (Figma hàng này rộng 1216 thay vì 1240, FB-110).
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma).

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
          "grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-5xl gap-y-xl desktop:flex desktop:gap-5xl",
          center && "desktop:justify-center"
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

const STORES = [
  {
    logo: "apple",
    small: "Download on the",
    big: "App Store",
    href: "#app-store",
  },
  {
    logo: "google",
    small: "Get it on",
    big: "Google Play",
    href: "#google-play",
  },
] as const

function StoreBadge({ store }: { store: (typeof STORES)[number] }) {
  return (
    <a
      href={store.href}
      className="flex h-10 w-[135px] items-center gap-sm rounded-md bg-(--color-black) px-lg text-fg-white shadow-[inset_0_0_0_1px_var(--color-fg-quaternary)] outline-none focus-visible:shadow-focus-ring"
    >
      <SocialLogo
        social={store.logo}
        variant={store.logo === "apple" ? "mono" : "color"}
        className="size-6 shrink-0"
      />
      <span className="flex flex-col whitespace-nowrap">
        <span className="text-[8px] leading-[10px] uppercase">
          {store.small}
        </span>
        <span className="text-[15px] leading-[18px] font-semibold tracking-tight">
          {store.big}
        </span>
      </span>
    </a>
  )
}

// Logo LinkedIn chưa có trong social-logos.ts nên vẽ tại đây (như blog-post-03). Figma còn AngelList và Layers, social-logos.ts
// chưa có nên bỏ (FB-107).
const LINKEDIN =
  "M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5562 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2937 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516V20.4516Z"

const SOCIALS = [
  { social: "x", label: "Healing UI on X" },
  { social: "linkedin", label: "Healing UI on LinkedIn" },
  { social: "facebook", label: "Healing UI on Facebook" },
  { social: "github", label: "Healing UI on GitHub" },
  { social: "dribbble", label: "Healing UI on Dribbble" },
] as const

function SocialLinks({
  brand,
  className,
}: {
  brand: boolean
  className?: string
}) {
  return (
    <ul className={cn("flex gap-2xl", className)}>
      {SOCIALS.map((s) => (
        <li key={s.social}>
          <a
            href="#"
            aria-label={s.label}
            className={cn(
              "flex rounded-xs transition-colors outline-none focus-visible:shadow-focus-ring",
              brand
                ? "text-quaternary-on-brand hover:text-primary-on-brand"
                : "text-fg-quaternary hover:text-fg-quaternary-hover"
            )}
          >
            {s.social === "linkedin" ? (
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="currentColor"
              >
                <path d={LINKEDIN} />
              </svg>
            ) : (
              <SocialLogo social={s.social} variant="mono" className="size-5" />
            )}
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
          "text-lg font-semibold",
          brand ? "text-primary-on-brand" : "text-primary"
        )}
      >
        Healing UI
      </span>
    </a>
  )
}

type FooterCtaAppProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
  tagline?: React.ReactNode
}

export function FooterCtaApp({
  theme = "default",
  title = "No long-term contracts. No catches. Simple.",
  description = "Start your 30-day free trial. Cancel anytime.",
  tagline = "Design amazing digital experiences that create more happy in the world.",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterCtaAppProps) {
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
        <div
          className={cn(
            "flex flex-col items-center gap-5xl pb-5xl text-center desktop:gap-7xl desktop:pb-8xl",
            brand
              ? "shadow-[inset_0_-1px_0_var(--color-border-brand-alt)]"
              : "shadow-[inset_0_-1px_0_var(--color-border-secondary)]"
          )}
        >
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
          <div className="flex w-full flex-col gap-xl desktop:w-auto desktop:flex-row">
            <Button
              size="xl"
              hierarchy="secondary"
              iconLeading={<CirclePlayIcon />}
              render={<a href="#view-demo" />}
            >
              View demo
            </Button>
            <Button size="xl" render={<a href="#get-started" />}>
              Get started
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:justify-between desktop:gap-5xl">
          <div className="flex flex-col gap-5xl">
            <div className="flex flex-col gap-4xl desktop:w-[320px] desktop:gap-5xl">
              <FooterLogo brand={brand} />
              <p
                className={cn(
                  "text-md",
                  brand ? "text-tertiary-on-brand" : "text-tertiary"
                )}
              >
                {tagline}
              </p>
            </div>
            <LinksRow brand={brand} label={navLabel} />
          </div>
          <div className="flex flex-col gap-2xl desktop:w-[135px] desktop:shrink-0">
            <h2
              className={cn(
                "text-sm font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              Get the app
            </h2>
            <div className="flex gap-2xl desktop:flex-col">
              {STORES.map((store) => (
                <StoreBadge key={store.big} store={store} />
              ))}
            </div>
          </div>
        </div>
        <div
          className={cn(
            "flex flex-col gap-4xl pt-5xl desktop:flex-row desktop:items-center desktop:justify-between",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)]"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)]"
          )}
        >
          <SocialLinks brand={brand} className="desktop:order-2" />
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
