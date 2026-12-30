import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block footer-07 (Figma Footer 1517:334473, type large-03): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48).
// Desktop: 5 cột liên kết (rộng 183, cách 32) và cột "Get the app" cách 64; mobile cột app lên đầu (hai nút một hàng
// cách 16), 5 cột liên kết thành hàng 3 rồi hàng 2. Tiêu đề cột text-primary, liên kết text-brand-secondary. Hai nút iOS app,
// Android app là Button secondary sm trung tính, không dùng huy hiệu thương hiệu.
// Hàng dưới kẻ trên border-secondary, đệm trên 32: logo trái, bản quyền phải; mobile xếp dọc cách 24.
// theme brand: nền bg-brand-section, chữ on-brand, kẻ border-brand-alt (vẽ bằng bóng inset như nét trong của Figma).
// Từ 768 px (Figma không vẽ cỡ này): năm cột liên kết một hàng dưới hai nút tải ứng dụng, dòng cuối nằm ngang.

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
      : "text-brand-secondary hover:text-brand-secondary-hover"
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
          brand ? "text-quaternary-on-brand" : "text-primary"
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

const APPS = [
  { label: "iOS app", href: "#ios-app" },
  { label: "Android app", href: "#android-app" },
]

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
            className="order-2 grid flex-1 grid-cols-6 gap-5xl tablet:grid-cols-5 desktop:order-1 max-desktop:print:basis-auto"
          >
            {columns.map((column, i) => (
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
          <div className="order-1 flex flex-col gap-2xl desktop:order-2 desktop:shrink-0">
            <h2
              className={cn(
                "text-sm font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              Get the app
            </h2>
            <div className="flex gap-2xl desktop:flex-col">
              {APPS.map((app) => (
                <Button
                  key={app.label}
                  size="sm"
                  hierarchy="secondary"
                  render={<a href={app.href} />}
                >
                  {app.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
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
