import * as React from "react"
import BadgeCheckIcon from "@healing-icons/react/fill/badge-check"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

import { COMPANY_LOGOS, type CompanyLogo } from "./company-logos-testimonial-11"

// Block testimonial-11 (Figma Testimonial section 1377:11884, type social-cards-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16), đầu và lưới cách 64. Đầu căn giữa rộng 768: tiêu đề Display md Semibold cách mô tả Text xl (mobile lg) 20 (mobile 16).
// Lưới 2 cột cách 24 (mobile 1 cột cách 20). Thẻ bo 12 viền trong border-secondary nền bg-primary-alt, đệm 32 (mobile 24):
// desktop trích dẫn Text xl Medium ở trên, hàng dưới là người (Avatar xl rounded cách 12, tên Text md Semibold kèm tích xanh 16,
// chức danh Text md) và logo công ty cao 32 bên phải; thẻ cao tối thiểu 256 như Figma. Mobile: logo lên đầu, cách trích dẫn Text lg
// 12, cách hàng người 48. Đổi chỗ logo bằng lưới CSS, không vẽ hai lần.
// Avatar dùng chữ viết tắt thay ảnh; logo là logo hư cấu (company-logos.ts), thay bằng logo thật khi dùng.
// theme brand: nền bg-brand-section, thẻ bg-brand-section-subtle không viền, chữ và logo on-brand.

type Review = {
  quote: string
  name: string
  role: string
  initials: string
  logo: CompanyLogo
}

const REVIEWS: Review[] = [
  {
    quote:
      "We’ve been using Healing UI to kick start every new project and can’t imagine working without it.",
    name: "Sienna Hewitt",
    role: "Project Manager, Warpspeed",
    initials: "SH",
    logo: COMPANY_LOGOS[0]!,
  },
  {
    quote:
      "Healing UI has become an essential part of our design process. It speeds up our workflow and ensures every project starts with a solid foundation.",
    name: "Caitlyn King",
    role: "COO, OdeaoLabs",
    initials: "CK",
    logo: COMPANY_LOGOS[1]!,
  },
  {
    quote:
      "Every project starts with Healing UI, and it’s made a huge difference in our output. It’s a game-changer for our design team.",
    name: "Olly Schroeder",
    role: "Designer, Nietzsche",
    initials: "OS",
    logo: COMPANY_LOGOS[2]!,
  },
  {
    quote:
      "Using Healing UI has streamlined our entire design process. It’s an invaluable part of our studio!",
    name: "Riley O’Moore",
    role: "Design Engineer, QuartzAI",
    initials: "RO",
    logo: COMPANY_LOGOS[3]!,
  },
]

type TestimonialLogoCardsProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  reviews?: Review[]
}

export function TestimonialLogoCards({
  theme = "default",
  title = "Our reviews",
  description = "Hear first-hand from our incredible community of customers.",
  reviews = REVIEWS,
  className,
  ...props
}: TestimonialLogoCardsProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="testimonial-logo-cards"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <h2
            id={headingId}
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
        <ul className="grid gap-3xl tablet:grid-cols-2 tablet:gap-4xl">
          {reviews.map((r) => (
            // Logo cạnh tên khi chính thẻ đủ rộng: hai cột ở máy tính bảng thì mỗi thẻ hẹp như trên điện thoại.
            <li key={r.name} className="@container print:break-inside-avoid">
              <figure
                className={cn(
                  "grid h-full grid-cols-[1fr_auto] grid-rows-[auto_1fr_auto] rounded-xl p-4xl forced-edge @[440px]:min-h-64 @[440px]:grid-rows-[1fr_auto] @[440px]:gap-x-xl @[440px]:p-5xl",
                  brand
                    ? "bg-brand-section-subtle"
                    : "bg-primary-alt inset-ring inset-ring-(--color-border-secondary)"
                )}
              >
                <blockquote
                  className={cn(
                    "col-span-2 mt-xl text-lg font-medium @[440px]:row-start-1 @[440px]:mt-0 @[440px]:mb-5xl @[440px]:text-xl",
                    brand ? "text-primary-on-brand" : "text-primary"
                  )}
                >
                  <p>{r.quote}</p>
                </blockquote>
                <figcaption className="col-span-2 mt-7xl flex min-w-0 items-center gap-xl @[440px]:col-span-1 @[440px]:row-start-2 @[440px]:mt-0">
                  <Avatar size="xl" shape="rounded">
                    <AvatarFallback>{r.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-col">
                    <span
                      className={cn(
                        "flex items-center gap-xs text-md font-semibold",
                        brand ? "text-primary-on-brand" : "text-primary"
                      )}
                    >
                      {r.name}
                      {/* Đốm trắng sau icon: dấu tích (phần khoét) luôn trắng như Figma, không chìm vào thẻ màu. */}
                      <BadgeCheckIcon
                        title="Verified"
                        className="size-4 shrink-0 bg-[radial-gradient(circle_closest-side,var(--color-white)_60%,transparent_62%)] text-utility-blue-500"
                      />
                    </span>
                    <span
                      className={cn(
                        "text-md",
                        brand ? "text-tertiary-on-brand" : "text-tertiary"
                      )}
                    >
                      {r.role}
                    </span>
                  </span>
                </figcaption>
                <svg
                  fill="none"
                  role="img"
                  aria-label={r.logo.name}
                  viewBox={r.logo.viewBox}
                  width={r.logo.width}
                  height={48}
                  className={cn(
                    "col-span-2 row-start-1 h-8 w-auto @[440px]:col-span-1 @[440px]:col-start-2 @[440px]:row-start-2 @[440px]:self-center",
                    brand ? "text-primary-on-brand" : "text-primary"
                  )}
                  dangerouslySetInnerHTML={{ __html: r.logo.markup }}
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
