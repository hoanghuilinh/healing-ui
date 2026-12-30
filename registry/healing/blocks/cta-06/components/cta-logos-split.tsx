import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

import { COMPANY_LOGOS, type CompanyLogo } from "./company-logos-cta-06"

// Block cta-06 (Figma CTA section 1365:198684, type simple-logos-02): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Desktop: hai cột 588 cách 64; trái là chữ (tiêu đề Display md, mô tả Text xl cách 20) và hai nút xl cách 48; phải là 9 logo cao 40
// căn giữa (cách ngang 32, dọc 24), bắt đầu ngang dòng đầu của tiêu đề. Mobile: chữ, nút cách 32, rồi 6 logo cao 36 (cách dọc 16) cách 48.
// Logo như social-proof-01 (ảnh có tên; dark mode và brand một màu currentColor). theme brand: nền bg-brand-section, chữ on-brand.
type CtaLogosSplitProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  /** Logo hiện ở desktop; mobile chỉ hiện 6 logo đầu. */
  logos?: CompanyLogo[]
}

export function CtaLogosSplit({
  theme = "default",
  title = "Join over 4,000+ startups growing with Healing UI",
  description = "Start your 30-day free trial today.",
  primaryAction = (
    <Button size="xl" render={<a href="#signup" />}>
      Get started
    </Button>
  ),
  secondaryAction = (
    <Button size="xl" hierarchy="secondary" render={<a href="#learn-more" />}>
      Learn more
    </Button>
  ),
  logos = COMPANY_LOGOS,
  className,
  ...props
}: CtaLogosSplitProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      data-slot="cta-logos-split"
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-[1280px] px-2xl tablet:px-3xl desktop:grid-cols-2 desktop:grid-rows-[auto_auto] desktop:content-center desktop:gap-x-8xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:self-end">
          <h2
            className={cn(
              "text-display-md font-semibold",
              brand ? "text-primary-on-brand" : "text-primary"
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        <div className="mt-5xl flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row desktop:mt-7xl desktop:self-start">
          {secondaryAction}
          {primaryAction}
        </div>
        <ul
          aria-label="Customers"
          className={cn(
            "mt-7xl flex flex-wrap items-center justify-center gap-x-5xl gap-y-2xl desktop:col-start-2 desktop:row-span-2 desktop:row-start-1 desktop:mt-0 desktop:content-start desktop:gap-x-3xl desktop:gap-y-4xl min-[1280px]:gap-x-5xl print:break-inside-avoid",
            brand
              ? "text-primary-on-brand [&_:is(path,rect):not([stroke])]:fill-current [&_[stroke]]:stroke-current"
              : "text-primary dark:[&_:is(path,rect):not([stroke])]:fill-current dark:[&_[stroke]]:stroke-current"
          )}
        >
          {logos.map((logo, index) => (
            <li
              key={logo.name}
              className={cn("flex", index >= 6 && "hidden tablet:flex")}
            >
              <svg
                fill="none"
                role="img"
                aria-label={logo.name}
                viewBox={logo.viewBox}
                width={logo.width}
                height={48}
                className="h-9 w-auto tablet:h-10 desktop:h-8 min-[1280px]:h-10"
                dangerouslySetInnerHTML={{ __html: logo.markup }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
