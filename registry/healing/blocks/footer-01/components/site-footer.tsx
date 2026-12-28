import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"

// Block footer-01 (Figma Footer 1517:334473, type large-01): đệm trên 64 dưới 48 (mobile 48, 48), hai khối cách 64 (mobile 48),
// khung 1280 lề 20 (mobile 16). 6 cột liên kết (Footer links column) cách 32: tiêu đề Text sm Semibold text-quaternary, các link
// Text sm Semibold text-tertiary cách 12, cách tiêu đề 16; mobile 3 cột mỗi hàng, hàng cách 32.
// Hàng dưới: kẻ trên border-secondary (vẽ bằng bóng inset như nét trong của Figma), đệm trên 32; logo cao 28 trái, bản quyền
// Text sm text-quaternary phải; mobile xếp dọc cách 24.
// theme brand: nền bg-brand-section, tiêu đề và bản quyền text-quaternary-on-brand, link text-secondary-on-brand, kẻ border-brand-alt.

type FooterColumn = { title: string; links: { label: string; href: string }[] }

const l = (label: string) => ({ label, href: `#${label.toLowerCase().replace(/\s+/g, "-")}` })

const COLUMNS: FooterColumn[] = [
  { title: "Product", links: ["Overview", "Features", "Solutions", "Tutorials", "Pricing", "Releases"].map(l) },
  { title: "Company", links: ["About us", "Careers", "Press", "News", "Media kit", "Contact"].map(l) },
  { title: "Resources", links: ["Blog", "Newsletter", "Events", "Help centre", "Tutorials", "Support"].map(l) },
  { title: "Use cases", links: ["Startups", "Enterprise", "Government", "SaaS centre", "Marketplaces", "Ecommerce"].map(l) },
  { title: "Social", links: ["X", "LinkedIn", "Facebook", "GitHub", "Dribbble", "YouTube"].map(l) },
  { title: "Legal", links: ["Terms", "Privacy", "Cookies", "Licenses", "Settings", "Contact"].map(l) },
]

type SiteFooterProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  columns?: FooterColumn[]
  copyright?: React.ReactNode
  /** Tên vùng nav liên kết; đổi khi trang có nhiều footer hoặc nav cùng tên. */
  navLabel?: string
}

export function SiteFooter({
  theme = "default",
  columns = COLUMNS,
  copyright = "© 2077 Healing UI. All rights reserved.",
  navLabel = "Footer",
  className,
  ...props
}: SiteFooterProps) {
  const brand = theme === "brand"
  return (
    <footer data-theme={theme} className={cn("pt-7xl pb-7xl tablet:pt-8xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <nav aria-label={navLabel} className="flex flex-wrap gap-5xl">
          {columns.map((column) => (
            // Các cột rộng bằng nhau; cột có từ dài thì rộng thêm cho đủ từ đó.
            <div key={column.title} className="flex flex-1 basis-1/4 flex-col gap-2xl tablet:basis-0">
              <h2 className={cn("text-sm font-semibold", brand ? "text-quaternary-on-brand" : "text-quaternary")}>{column.title}</h2>
              <ul className="flex flex-col gap-xl">
                {column.links.map((link) => (
                  <li key={link.label} className="flex">
                    <a
                      href={link.href}
                      className={cn(
                        "rounded-xs text-sm font-semibold outline-none transition-colors focus-visible:shadow-focus-ring motion-reduce:transition-none",
                        brand ? "text-secondary-on-brand hover:text-primary-on-brand" : "text-tertiary hover:text-tertiary-hover"
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div
          className={cn(
            "flex flex-col gap-4xl pt-5xl tablet:flex-row tablet:items-center tablet:justify-between",
            brand ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t" : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          {/* Logo sản phẩm: thay khối này bằng logo thật (Figma .Footer logo, cao 28). */}
          <a href="#home" className="flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring">
            <span aria-hidden className="flex size-7 items-center justify-center rounded-md bg-brand-solid text-fg-white">
              <AsteriskIcon className="size-[18px]" />
            </span>
            <span className={cn("text-lg font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>Healing UI</span>
          </a>
          <p className={cn("text-sm", brand ? "text-quaternary-on-brand" : "text-quaternary")}>{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
