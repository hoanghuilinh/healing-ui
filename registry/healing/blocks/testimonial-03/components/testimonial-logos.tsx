"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

import { COMPANY_LOGOS, type CompanyLogo } from "./company-logos-testimonial-03"

// Block testimonial-03 (Figma Testimonial section 1377:11884, type simple-centered-03): đệm trên dưới 96 (mobile 64), khung 1280
// lề 20 (mobile 16). Trích dẫn Display lg Medium (48, mobile Display md 30) cách phần tên 32; Avatar xl rounded cách tên 16; tên
// Text lg Semibold, chức danh Text md cách 4. Dưới cùng (cách 48, mobile 40) là dải logo khách hàng:
// desktop 5 logo cao 40 chia đều cột, cách 32; dưới desktop (không đủ chỗ cho 5 logo) là một logo cao 32 giữa hai nút mũi tên
// (Figma .Testimonial carousel arrow type arrow) để xem lần lượt từng logo; logo đổi thì trình đọc màn hình đọc tên (aria-live).
// Avatar dùng chữ viết tắt thay ảnh; logo là logo hư cấu (company-logos.ts), thay bằng logo thật khi dùng.
// theme brand: nền bg-brand-section, chữ và logo on-brand.

/** Mũi tên dài 34 x 14 trong ô 40 x 20 (Figma .Testimonial carousel arrow), chỉ về cuối dòng. */
function LongArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.667"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-10", className)}
    >
      <path d="M3.2 10h33.6M30 3.2l6.8 6.8-6.8 6.8" />
    </svg>
  )
}

type TestimonialLogosProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  logos?: CompanyLogo[]
  quote?: React.ReactNode
  name?: React.ReactNode
  role?: React.ReactNode
  initials?: string
}

function Logo({ logo, className }: { logo: CompanyLogo; className?: string }) {
  return (
    <svg
      fill="none"
      role="img"
      aria-label={logo.name}
      viewBox={logo.viewBox}
      width={logo.width}
      height={48}
      className={cn("w-auto", className)}
      dangerouslySetInnerHTML={{ __html: logo.markup }}
    />
  )
}

export function TestimonialLogos({
  theme = "default",
  logos = COMPANY_LOGOS,
  quote = "Healing UI has saved us thousands of hours of work. We’re able to spin up projects and features faster.",
  name = "Ammar Foley",
  role = "UX Designer, GlobalBank",
  initials = "AF",
  className,
  ...props
}: TestimonialLogosProps) {
  const brand = theme === "brand"
  // Figma mobile mở đầu bằng logo thứ ba (GlobalBank, công ty của người trích dẫn).
  const [index, setIndex] = React.useState(Math.min(2, logos.length - 1))
  const step = (d: number) =>
    setIndex((i) => (i + d + logos.length) % logos.length)
  const logoColor = brand ? "text-primary-on-brand" : "text-primary"
  const arrow = cn(
    "flex h-5 w-10 items-center justify-center rounded-xs outline-none focus-visible:shadow-focus-ring",
    brand
      ? "text-tertiary-on-brand hover:text-primary-on-brand"
      : "text-fg-quaternary hover:text-fg-quaternary-hover"
  )
  return (
    <section
      data-slot="testimonial-logos"
      data-theme={theme}
      aria-label={props["aria-label"] ?? "Testimonial"}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6xl px-2xl tablet:px-3xl desktop:gap-7xl">
        <figure className="flex flex-col items-center gap-5xl text-center print:break-inside-avoid">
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
        <ul
          aria-label="Customers"
          className="grid grid-cols-5 gap-5xl max-desktop:hidden"
        >
          {logos.map((logo) => (
            <li key={logo.name} className="flex justify-center">
              <Logo logo={logo} className={cn("h-10", logoColor)} />
            </li>
          ))}
        </ul>
        <div
          data-slot="testimonial-logos-pager"
          className="flex h-8 items-center justify-between desktop:hidden"
        >
          <button
            type="button"
            aria-label="Previous customer"
            className={arrow}
            onClick={() => step(-1)}
          >
            <LongArrow className="-scale-x-100 rtl:scale-x-100" />
          </button>
          <div aria-live="polite" className="flex">
            <Logo logo={logos[index]!} className={cn("h-8", logoColor)} />
          </div>
          <button
            type="button"
            aria-label="Next customer"
            className={arrow}
            onClick={() => step(1)}
          >
            <LongArrow className="rtl:-scale-x-100" />
          </button>
        </div>
      </div>
    </section>
  )
}
