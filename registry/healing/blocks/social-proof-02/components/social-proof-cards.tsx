import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  COMPANY_BADGES,
  COMPANY_LOGOS,
  type CompanyLogo,
} from "@/registry/healing/blocks/social-proof-02/components/company-logos-social-proof-02"

// Block social-proof-02 (Figma Social proof section 1294:161217, type cards): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Câu dẫn Text md Medium giữa, cách lưới 40 (mobile 32). Desktop lưới 4 cột thẻ cao 168 cách 16: thẻ bg-secondary
// bo 12, logo Company logo style badge cao 40 giữa thẻ (đệm 64 32). Mobile hai hàng thẻ 200 x 112 (đệm 40 24, logo cao 32) cách 12,
// hàng 4 thẻ và hàng 3 thẻ, căn giữa và tràn mép như Figma (khung cắt phần thừa). Tablet lưới 2 cột.
// theme brand (Figma darkMode=true): nền bg-brand-section, thẻ bg-brand-section-subtle, logo style default một màu on-brand.
// Dark mode của theme default cũng dùng logo một màu như bản darkMode của Figma.

type SocialProofCardsProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  /** Logo style badge (theme default, sáng). */
  badges?: CompanyLogo[]
  /** Logo style default, cùng thứ tự với badges (theme brand và dark mode). */
  logos?: CompanyLogo[]
}

function LogoSvg({
  logo,
  className,
}: {
  logo: CompanyLogo
  className?: string
}) {
  return (
    <svg
      fill="none"
      role="img"
      aria-label={logo.name}
      viewBox={logo.viewBox}
      width={logo.width}
      height={48}
      className={cn("h-8 w-auto overflow-visible tablet:h-10", className)}
      dangerouslySetInnerHTML={{ __html: logo.markup }}
    />
  )
}

export function SocialProofCards({
  theme = "default",
  title = "Trusted by 4,000+ companies",
  badges = COMPANY_BADGES,
  logos = COMPANY_LOGOS,
  className,
  ...props
}: SocialProofCardsProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const titleId = `${id}-title`
  const mono =
    "[&_:is(path,rect):not([stroke])]:fill-current [&_[stroke]]:stroke-current"
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : titleId}
      data-theme={theme}
      data-slot="social-proof-cards"
      className={cn(
        "overflow-hidden py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5xl px-2xl tablet:gap-6xl tablet:px-3xl">
        <p
          id={titleId}
          className={cn(
            "text-center text-md font-medium",
            brand ? "text-tertiary-on-brand" : "text-tertiary"
          )}
        >
          {title}
        </p>
        {/* Mobile: hai hàng flex tràn mép (4 và 3 thẻ); từ tablet hai hàng nhập vào một lưới (display contents). */}
        <div className="flex flex-col items-center gap-xl tablet:grid tablet:grid-cols-2 tablet:gap-2xl desktop:grid-cols-4">
          {[badges.slice(0, 4), badges.slice(4)].map((row, r) => (
            <div key={r} className="flex justify-center gap-xl tablet:contents">
              {row.map((badge, i) => {
                const index = r * 4 + i
                const logo = logos[index] ?? badge
                return (
                  <div
                    key={badge.name}
                    className={cn(
                      "flex h-28 w-[200px] shrink-0 items-center justify-center rounded-xl px-4xl forced-edge tablet:h-42 tablet:w-auto tablet:px-5xl print:break-inside-avoid",
                      brand ? "bg-brand-section-subtle" : "bg-secondary",
                      index === 7 && "max-tablet:hidden"
                    )}
                  >
                    {brand ? (
                      <LogoSvg
                        logo={logo}
                        className={cn("text-primary-on-brand", mono)}
                      />
                    ) : (
                      <>
                        <LogoSvg logo={badge} className="dark:hidden" />
                        <LogoSvg
                          logo={logo}
                          className={cn("hidden text-primary dark:block", mono)}
                        />
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
