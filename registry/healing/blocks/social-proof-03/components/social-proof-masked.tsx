import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  COMPANY_LOGOS,
  type CompanyLogo,
} from "@/registry/healing/blocks/social-proof-03/components/company-logos-social-proof-03"

// Block social-proof-03 (Figma Social proof section 1294:161217, type full-width-masked): đệm trên dưới 96 (mobile 64), khung 1280
// lề 20 (mobile 16). Câu dẫn Text md Medium giữa, cách dải logo 32. Dải logo một hàng không xuống dòng, căn giữa và tràn hai mép,
// hai mép mờ dần 200 (mobile 80) bằng mask-image (Figma Gradient mask cùng màu nền). Desktop 8 logo cao 40 cách 32 (logo 2 đến 9);
// mobile hai hàng lệch nhau (5 và 5 logo) cao 32 cách 20, hàng cách 16, tràn sát mép màn hình.
// Dark mode và theme brand dùng logo một màu như bản darkMode của Figma. theme brand: nền bg-brand-section, chữ on-brand.

type SocialProofMaskedProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  /** 10 logo: mobile chia hai hàng 5 logo; desktop hiện logo 2 đến 9. */
  logos?: CompanyLogo[]
}

export function SocialProofMasked({
  theme = "default",
  title = "Trusted by 4,000+ companies",
  logos = COMPANY_LOGOS,
  className,
  ...props
}: SocialProofMaskedProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const titleId = `${id}-title`
  const half = Math.ceil(logos.length / 2)
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : titleId}
      data-theme={theme}
      data-slot="social-proof-masked"
      className={cn(
        "flex flex-col gap-5xl overflow-hidden py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <p
          id={titleId}
          className={cn(
            "text-center text-md font-medium",
            brand ? "text-tertiary-on-brand" : "text-tertiary"
          )}
        >
          {title}
        </p>
      </div>
      <div className="mx-auto w-full tablet:max-w-[1280px] tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col items-center gap-2xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)] tablet:flex-row tablet:justify-center tablet:gap-5xl tablet:[mask-image:linear-gradient(to_right,transparent,black_200px,black_calc(100%-200px),transparent)]",
            brand
              ? "text-primary-on-brand [&_:is(path,rect):not([stroke])]:fill-current [&_[stroke]]:stroke-current"
              : "text-primary dark:[&_:is(path,rect):not([stroke])]:fill-current dark:[&_[stroke]]:stroke-current"
          )}
        >
          {[logos.slice(0, half), logos.slice(half)].map((row, r) => (
            <div
              key={r}
              className="flex justify-center gap-3xl tablet:contents"
            >
              {row.map((logo, i) => {
                const index = r * half + i
                return (
                  <svg
                    fill="none"
                    key={logo.name}
                    role="img"
                    aria-label={logo.name}
                    viewBox={logo.viewBox}
                    width={logo.width}
                    height={48}
                    className={cn(
                      "h-8 w-auto shrink-0 tablet:h-10",
                      (index === 0 || index === logos.length - 1) &&
                        "tablet:hidden"
                    )}
                    dangerouslySetInnerHTML={{ __html: logo.markup }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
