import * as React from "react"
import { AsteriskIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block footer-04 (Figma Footer 1517:334473, type small-03): mạng xã hội trái, logo giữa, bản quyền phải.
// Đệm trên dưới 48, khung 1280 lề 20 (mobile 16). Desktop ba khung: hai bên rộng 320, logo giữa. Mạng xã hội (Social icon
// grayscale 20) cách 16, có tên truy cập "Healing UI on ...". Mobile: logo, cách 48 là mạng xã hội, cách 24 là bản quyền.
// theme brand: nền bg-brand-section, logo mạng xã hội và bản quyền text-quaternary-on-brand.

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

type FooterSocialRowProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
}

export function FooterSocialRow({
  theme = "default",
  copyright = "© 2077 Healing UI. All rights reserved.",
  className,
  ...props
}: FooterSocialRowProps) {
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
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:justify-between">
        <div className="desktop:order-2">
          <FooterLogo brand={brand} />
        </div>
        <div className="flex flex-col gap-4xl desktop:contents">
          <SocialLinks
            brand={brand}
            className="desktop:order-1 desktop:w-[320px]"
          />
          <div className="desktop:order-3 desktop:w-[320px] desktop:text-end">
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
      </div>
    </footer>
  )
}
