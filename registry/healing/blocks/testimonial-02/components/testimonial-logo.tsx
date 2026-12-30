import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

import { COMPANY_LOGOS, type CompanyLogo } from "./company-logos-testimonial-02"

// Block testimonial-02 (Figma Testimonial section 1377:11884, type simple-centered-02): đệm trên dưới 96 (mobile 64), khung 1280
// lề 20 (mobile 16), mọi thứ căn giữa cách nhau 32: logo công ty cao 40, trích dẫn Display lg Medium (48, mobile Display md 30),
// Avatar xl rounded cách tên 16, tên Text lg Semibold, chức danh Text md cách 4.
// Avatar dùng chữ viết tắt thay ảnh; logo là logo hư cấu (company-logos.ts), thay bằng logo thật khi dùng.
// theme brand: nền bg-brand-section, chữ và logo on-brand (logo vẽ chữ bằng currentColor).

type TestimonialLogoProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  logo?: CompanyLogo
  quote?: React.ReactNode
  name?: React.ReactNode
  role?: React.ReactNode
  initials?: string
}

export function TestimonialLogo({
  theme = "default",
  logo = COMPANY_LOGOS[0]!,
  quote = "We’ve been using Healing UI to kick start every new project and can’t imagine working without it.",
  name = "Amélie Laurent",
  role = "Product Manager, Wildcrafted",
  initials = "AL",
  className,
  ...props
}: TestimonialLogoProps) {
  const brand = theme === "brand"
  return (
    <section
      data-slot="testimonial-logo"
      data-theme={theme}
      aria-label={props["aria-label"] ?? "Testimonial"}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <figure className="flex flex-col items-center gap-5xl text-center print:break-inside-avoid">
          <svg
            fill="none"
            role="img"
            aria-label={logo.name}
            viewBox={logo.viewBox}
            width={logo.width}
            height={48}
            className={cn(
              "h-10 w-auto",
              brand ? "text-primary-on-brand" : "text-primary"
            )}
            dangerouslySetInnerHTML={{ __html: logo.markup }}
          />
          <blockquote
            className={cn(
              "text-display-md font-medium desktop:text-display-lg",
              brand ? "text-primary-on-brand" : "text-primary"
            )}
          >
            <p>{quote}</p>
          </blockquote>
          <figcaption className="flex flex-col items-center gap-2xl">
            <Avatar size="xl" shape="rounded">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <span className="flex flex-col gap-xs">
              <span
                className={cn(
                  "text-lg font-semibold",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                {name}
              </span>
              <span
                className={cn(
                  "text-md",
                  brand ? "text-tertiary-on-brand" : "text-tertiary"
                )}
              >
                {role}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
