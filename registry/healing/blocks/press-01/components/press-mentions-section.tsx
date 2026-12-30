import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  COMPANY_LOGOS,
  type CompanyLogo,
} from "@/registry/healing/blocks/social-proof-01/components/company-logos-social-proof-01"

// Block press-01 (Figma Press mentions section 1345:564): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Câu dẫn Text md Medium giữa, cách dải logo 32. Logo mẫu của social-proof-01 cao 40 (mobile 36), desktop xếp giữa cách ngang 32,
// xuống dòng cách 24; mobile xếp dọc giữa cách 16.
// Dark mode và theme brand dùng logo một màu: mọi nét ăn currentColor. theme brand: nền bg-brand-section, câu dẫn
// text-tertiary-on-brand, logo text-primary-on-brand.

type PressMentionsSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  logos?: CompanyLogo[]
}

export function PressMentionsSection({
  theme = "default",
  title = "We’ve been mentioned in the press",
  logos = COMPANY_LOGOS,
  className,
  ...props
}: PressMentionsSectionProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const titleId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : titleId}
      data-theme={theme}
      data-slot="press-mentions-section"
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
            "flex flex-col items-center gap-2xl tablet:mx-auto tablet:max-w-[600px] tablet:flex-row tablet:flex-wrap tablet:justify-center tablet:gap-x-5xl tablet:gap-y-4xl min-[1280px]:max-w-[none]",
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
                viewBox={`0 0 ${logo.width} 48`}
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
