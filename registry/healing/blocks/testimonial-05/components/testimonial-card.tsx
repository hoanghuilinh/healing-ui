import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

// Block testimonial-05 (Figma Testimonial section 1377:11884, type card): nền bg-primary, đệm trên dưới 96 (mobile 64), khung 1280
// lề 20 (mobile 16). Thẻ bo 16, đệm 64 (mobile 40 24), căn giữa, hai khối cách 32 (mobile 24): dòng phụ Text sm Semibold
// text-brand-secondary cách trích dẫn 12, trích dẫn Display md Medium (36, mobile Display sm 24); Avatar xl rounded cách tên 16,
// tên Text md Semibold, chức danh Text sm cách 4. Avatar dùng chữ viết tắt thay ảnh.
// theme default: thẻ bg-secondary; theme brand: thẻ bg-brand-section, chữ on-brand (nền section vẫn bg-primary như Figma).

type TestimonialCardProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  quote?: React.ReactNode
  name?: React.ReactNode
  role?: React.ReactNode
  initials?: string
}

export function TestimonialCard({
  theme = "default",
  subheading = "Financial Services",
  quote = "Healing UI has saved us thousands of hours of work. We’re able to spin up projects and features faster.",
  name = "Fleur Cook",
  role = "Web Developer, Sisyphus",
  initials = "FC",
  className,
  ...props
}: TestimonialCardProps) {
  const brand = theme === "brand"
  return (
    <section
      data-slot="testimonial-card"
      data-theme={theme}
      aria-label={props["aria-label"] ?? "Testimonial"}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <figure
          className={cn(
            "flex flex-col items-center gap-4xl rounded-2xl px-4xl py-6xl text-center tablet:gap-5xl tablet:p-8xl print:break-inside-avoid",
            brand ? "bg-brand-section" : "bg-secondary"
          )}
        >
          <div className="flex flex-col gap-xl">
            <p
              className={cn(
                "text-sm font-semibold",
                brand ? "text-secondary-on-brand" : "text-brand-secondary"
              )}
            >
              {subheading}
            </p>
            <blockquote
              className={cn(
                "text-display-sm font-medium desktop:text-display-md",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              <p>{quote}</p>
            </blockquote>
          </div>
          <figcaption className="flex flex-col items-center gap-2xl">
            <Avatar size="xl" shape="rounded">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <span className="flex flex-col gap-xs">
              <span
                className={cn(
                  "text-md font-semibold",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                {name}
              </span>
              <span
                className={cn(
                  "text-sm",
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
