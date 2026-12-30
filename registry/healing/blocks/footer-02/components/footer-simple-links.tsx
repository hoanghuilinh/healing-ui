import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"

// Block footer-02 (Figma Footer 1517:334473, type small-01): một hàng logo, liên kết, bản quyền.
// Đệm trên dưới 48, khung 1280 lề 20 (mobile 16). Desktop: logo trái (khung 160), 6 liên kết (Footer link Text sm Semibold
// text-tertiary) cách 32 ở giữa, bản quyền Text sm text-quaternary phải (khung 160, căn phải). Mobile: logo, cách 32 là liên kết
// 2 cột đọc từ trên xuống (hàng cách 12, cột cách 32), cách 48 là bản quyền.
// theme brand: nền bg-brand-section, liên kết text-secondary-on-brand, bản quyền text-quaternary-on-brand.
// Từ 768 px (Figma không vẽ cỡ này): các liên kết đứng một hàng dưới logo.

const l = (label: string) => ({ label, href: `#${label.toLowerCase()}` })
const LINKS = [
  "Overview",
  "Features",
  "Pricing",
  "Careers",
  "Help",
  "Privacy",
].map(l)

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

type FooterSimpleLinksProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
  links?: { label: string; href: string }[]
  navLabel?: string
}

export function FooterSimpleLinks({
  theme = "default",
  copyright = "© 2077 Healing UI",
  links = LINKS,
  navLabel = "Footer",
  className,
  ...props
}: FooterSimpleLinksProps) {
  const brand = theme === "brand"
  return (
    <footer
      data-theme={theme}
      className={cn(
        "py-7xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-5xl">
        <div className="flex flex-col gap-5xl desktop:contents">
          <div className="desktop:w-[160px] desktop:shrink-0">
            <FooterLogo brand={brand} />
          </div>
          <nav aria-label={navLabel}>
            {/* Mobile xếp hết cột trái rồi mới sang cột phải, đúng thứ tự đọc trong mã. */}
            <ul
              className="grid grid-flow-col grid-cols-2 gap-x-5xl gap-y-xl tablet:flex tablet:flex-wrap"
              style={{
                gridTemplateRows: `repeat(${Math.ceil(links.length / 2)}, auto)`,
              }}
            >
              {links.map((link) => (
                <li key={link.label} className="flex">
                  <a
                    href={link.href}
                    className={cn(
                      "rounded-xs text-sm font-semibold transition-colors outline-none focus-visible:shadow-focus-ring motion-reduce:transition-none",
                      brand
                        ? "text-secondary-on-brand hover:text-primary-on-brand"
                        : "text-tertiary hover:text-tertiary-hover"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="desktop:w-[160px] desktop:shrink-0 desktop:text-end">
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
