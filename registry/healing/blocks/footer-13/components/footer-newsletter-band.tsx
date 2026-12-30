"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import StarIcon from "@healing-icons/react/fill/star"

import { NewsletterWreath } from "@/registry/healing/blocks/footer-13/components/newsletter-wreath"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Input } from "@/registry/healing/ui/input"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block footer-13 (Figma Footer 1517:334473, type large-06): dải bản tin nền bg-secondary_alt đệm 48 (mobile 40): "Join our
// newsletter" Text xl Semibold (mobile lg), mô tả Text md text-tertiary, ô đăng ký rộng 400 phải (mobile xếp dọc, nút tràn rộng).
// Phần dưới như footer-06: logo, mô tả, huy hiệu đánh giá, 5 cột liên kết; hàng bản quyền và 5 mạng xã hội (bỏ AngelList, Layers).
// theme brand: dải bản tin cùng nền bg-brand-section, kẻ dưới border-brand-alt; chữ on-brand; ô nhập giữ nền trắng.
// Trên nền brand, sao ghim giao diện tối (vàng sáng, đủ 3:1 trên nền đậm).
// Từ 768 px (Figma không vẽ cỡ này): ô đăng ký 360 đứng cạnh lời mời, năm cột liên kết một hàng, dòng cuối nằm ngang.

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

// Logo LinkedIn chưa có trong social-logos.tsx nên vẽ tại đây.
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

function RatingsBadge({ brand }: { brand: boolean }) {
  return (
    <div className="flex w-fit items-center">
      <NewsletterWreath
        className={cn(
          "h-16 w-[29px] shrink-0 rtl:-scale-x-100",
          brand ? "text-fg-white" : "text-fg-primary"
        )}
      />
      <div className="-mx-[3px] flex w-[91px] flex-col items-center gap-[3px] text-center">
        <span
          role="img"
          data-theme={brand ? "dark" : undefined}
          aria-label="Rated 5 out of 5"
          className="flex gap-[1px] text-fg-rating"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} aria-hidden className="size-[13px]" />
          ))}
        </span>
        <span
          className={cn(
            "text-[11.2px] leading-4 font-semibold",
            brand ? "text-primary-on-brand" : "text-primary"
          )}
        >
          Best Design Tool
        </span>
        <span
          className={cn(
            "text-[9.6px] leading-[12.8px] font-medium",
            brand ? "text-secondary-on-brand" : "text-secondary"
          )}
        >
          2,000+ reviews
        </span>
      </div>
      <NewsletterWreath
        className={cn(
          "h-16 w-[29px] shrink-0 -scale-x-100 rtl:scale-x-100",
          brand ? "text-fg-white" : "text-fg-primary"
        )}
      />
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

type FooterNewsletterBandProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  description?: React.ReactNode
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterNewsletterBand({
  theme = "default",
  description = "Design amazing digital experiences that create more happy in the world.",
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterNewsletterBandProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const [sent, setSent] = React.useState(false)
  return (
    <footer
      data-theme={theme}
      className={cn(brand ? "bg-brand-section" : "bg-primary", className)}
      {...props}
    >
      <div
        className={cn(
          "py-6xl desktop:py-7xl",
          brand
            ? "shadow-[inset_0_-1px_0_var(--color-border-brand-alt)] forced-colors:border-b"
            : "bg-secondary-alt"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5xl px-2xl tablet:flex-row tablet:justify-between tablet:px-3xl">
          <div className="flex flex-col gap-md tablet:flex-1 desktop:w-[768px] desktop:flex-initial">
            <h2
              className={cn(
                "text-lg font-semibold desktop:text-xl",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              Join our newsletter
            </h2>
            <p
              className={cn(
                "text-md",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              We’ll send you a nice letter once per week. No spam.
            </p>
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
      </div>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl pt-7xl pb-7xl tablet:px-3xl desktop:gap-8xl desktop:pt-8xl">
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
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
            <RatingsBadge brand={brand} />
          </div>
          <nav
            aria-label={navLabel}
            className="grid flex-1 grid-cols-6 gap-5xl tablet:grid-cols-5 max-desktop:print:basis-auto"
          >
            {COLUMNS.map((column, i) => (
              <LinksColumn
                key={column.title}
                column={column}
                brand={brand}
                className={cn(
                  i < 3 ? "col-span-2" : "col-span-3",
                  "tablet:col-span-1"
                )}
              />
            ))}
          </nav>
        </div>
        <div
          className={cn(
            "flex flex-col gap-4xl pt-5xl tablet:flex-row tablet:items-center tablet:justify-between",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <SocialLinks brand={brand} className="tablet:order-2" />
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
