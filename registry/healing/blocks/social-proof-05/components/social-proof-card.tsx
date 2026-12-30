import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  COMPANY_LOGOS,
  type CompanyLogo,
} from "@/registry/healing/blocks/social-proof-05/components/company-logos-social-proof-05"

// Block social-proof-05 (Figma Social proof section 1294:161217, type card): nền section bg-primary, đệm trên dưới 96 (mobile 64).
// Desktop: thẻ trong khung 1280 lề 20, nền bg-secondary bo 16, đệm 64 32; mobile thẻ tràn hết bề ngang, không bo, đệm 48 24.
// Trong thẻ: câu dẫn Text md Medium giữa, cách logo 32; 6 logo (Figma Company logo style default) cao 40 (mobile 36) cách ngang 32,
// hàng cách 24 (mobile 16). theme brand: thẻ bg-brand-section (nền section vẫn bg-primary), chữ on-brand, logo một màu.
// Dark mode dùng logo một màu như bản darkMode của Figma.

type SocialProofCardProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  logos?: CompanyLogo[]
}

export function SocialProofCard({
  theme = "default",
  title = "Trusted by 4,000+ companies",
  logos = COMPANY_LOGOS,
  className,
  ...props
}: SocialProofCardProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const titleId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : titleId}
      data-theme={theme}
      data-slot="social-proof-card"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto max-w-[1280px] tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col gap-5xl px-4xl py-7xl tablet:rounded-2xl tablet:px-5xl tablet:py-8xl print:break-inside-avoid",
            brand ? "bg-brand-section" : "bg-secondary"
          )}
        >
          <p
            id={titleId}
            className={cn(
              "text-center text-md font-medium",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {title}
          </p>
          <ul
            className={cn(
              "flex flex-wrap justify-center gap-x-5xl gap-y-2xl tablet:mx-auto tablet:max-w-[600px] tablet:gap-y-4xl min-[1280px]:max-w-[none]",
              brand
                ? "text-primary-on-brand [&_:is(path,rect):not([stroke])]:fill-current [&_[stroke]]:stroke-current"
                : "text-primary dark:[&_:is(path,rect):not([stroke])]:fill-current dark:[&_[stroke]]:stroke-current"
            )}
          >
            {logos.map((logo) => (
              <li key={logo.name} className="flex">
                <svg
                  fill="none"
                  role="img"
                  aria-label={logo.name}
                  viewBox={logo.viewBox}
                  width={logo.width}
                  height={48}
                  className="h-9 w-auto tablet:h-10"
                  dangerouslySetInnerHTML={{ __html: logo.markup }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
