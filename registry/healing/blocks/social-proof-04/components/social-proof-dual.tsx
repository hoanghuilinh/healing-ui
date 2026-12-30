import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  COMPANY_LOGOS,
  type CompanyLogo,
} from "@/registry/healing/blocks/social-proof-04/components/company-logos-social-proof-04"

// Block social-proof-04 (Figma Social proof section 1294:161217, type full-width-dual): như social-proof-01 nhưng hai hàng logo.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Câu dẫn Text md Medium giữa, cách logo 32. 12 logo (Figma Company
// logo style default) cao 40 cách ngang 32, hàng cách 24; mobile cao 36, hàng cách 16 và chỉ hiện 8 logo đầu (Figma mobile).
// Dark mode và theme brand dùng logo một màu như bản darkMode của Figma. theme brand: nền bg-brand-section, chữ on-brand.

type SocialProofDualProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  logos?: CompanyLogo[]
}

export function SocialProofDual({
  theme = "default",
  title = "Join 4,000+ companies already growing",
  logos = COMPANY_LOGOS,
  className,
  ...props
}: SocialProofDualProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const titleId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : titleId}
      data-theme={theme}
      data-slot="social-proof-dual"
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5xl px-2xl tablet:px-3xl">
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
            "flex flex-wrap justify-center gap-x-5xl gap-y-2xl tablet:mx-auto tablet:max-w-[600px] tablet:gap-y-4xl desktop:max-w-[800px] min-[1280px]:max-w-[none]",
            brand
              ? "text-primary-on-brand [&_:is(path,rect):not([stroke])]:fill-current [&_[stroke]]:stroke-current"
              : "text-primary dark:[&_:is(path,rect):not([stroke])]:fill-current dark:[&_[stroke]]:stroke-current"
          )}
        >
          {logos.map((logo, index) => (
            <li
              key={logo.name}
              className={cn("flex", index >= 8 && "max-tablet:hidden")}
            >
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
    </section>
  )
}
