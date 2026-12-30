import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

import { COMPANY_LOGOS, type CompanyLogo } from "./company-logos-cta-05"

// Block cta-05 (Figma CTA section 1365:198682, type simple-logos-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Desktop: cột trái gồm chữ rộng 768 (tiêu đề Display md, mô tả Text xl cách 20) và dải 8 logo cao 40 (cách ngang 32, dọc 16, rộng
// 768, cách chữ 48); hai nút xl dồn phải cùng mép trên. Mobile: chữ, nút (xếp dọc tràn rộng, nút chính lên trên) cách 32, rồi 6 logo
// cao 36 căn giữa, cách 48. Logo như social-proof-01 (ảnh có tên; dark mode và brand một màu currentColor). theme brand: nền
// bg-brand-section, chữ on-brand.
type CtaLogosProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  /** Logo hiện ở desktop; mobile chỉ hiện 6 logo đầu. */
  logos?: CompanyLogo[]
}

export function CtaLogos({
  theme = "default",
  title = "Start your free trial",
  description = "Join over 4,000+ startups already growing with Healing UI.",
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
}: CtaLogosProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      data-slot="cta-logos"
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-x-5xl px-2xl tablet:px-3xl desktop:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:max-w-[768px]">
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
        <div className="mt-5xl flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row desktop:col-start-2 desktop:row-start-1 desktop:mt-0">
          {secondaryAction}
          {primaryAction}
        </div>
        <ul
          aria-label="Customers"
          className={cn(
            "mt-7xl flex flex-wrap items-center justify-center gap-x-5xl gap-y-2xl desktop:col-span-2 desktop:max-w-[768px] desktop:justify-start",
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
