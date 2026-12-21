import * as React from "react"
import { AsteriskIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block footer-07 (Figma Footer 1517:334473, type large-03): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Desktop: 5 cột liên kết (rộng 183, cách 32) và cột "Get the app" rộng 135 cách 64; mobile cột app lên đầu (hai nút một hàng
// cách 16), 5 cột liên kết thành hàng 3 rồi hàng 2. Nút tải app cao 40, viền, nền đen (Figma Mobile app store badge); logo
// Google Play chưa có trong social-logos.ts nên dùng logo Google (FB-108).
// Hàng dưới kẻ trên border-secondary, đệm trên 32: logo trái, bản quyền phải; mobile xếp dọc cách 24.
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma); nút tải app giữ nền đen như Figma.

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
    links: [
      "Twitter",
      "LinkedIn",
      "Facebook",
      "GitHub",
      "AngelList",
      "Dribbble",
    ].map(l),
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

const COLUMNS = ["product", "company", "resources", "social", "legal"].map(
  (k) => ALL_COLUMNS[k]
)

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

export function StoreBadge({ store }: { store: (typeof STORES)[number] }) {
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

type FooterAppLinksProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  columns?: FooterColumn[]
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer. */
  navLabel?: string
}

export function FooterAppLinks({
  theme = "default",
  columns = COLUMNS,
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: FooterAppLinksProps) {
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
          <nav
            aria-label={navLabel}
            className="order-2 grid flex-1 grid-cols-6 gap-5xl desktop:order-1 desktop:grid-cols-5"
          >
            {columns.map((column, i) => (
              <LinksColumn
                key={column.title}
                column={column}
                brand={brand}
                className={cn(
                  i < 3 ? "col-span-2" : "col-span-3",
                  "desktop:col-span-1"
                )}
              />
            ))}
          </nav>
          <div className="order-1 flex flex-col gap-2xl desktop:order-2 desktop:w-[135px] desktop:shrink-0">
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
