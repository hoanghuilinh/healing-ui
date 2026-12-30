import * as React from "react"
import BadgeCheckIcon from "@healing-icons/react/fill/badge-check"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

import { COMPANY_LOGOS, type CompanyLogo } from "./company-logos-testimonial-13"

// Block testimonial-13 (Figma Testimonial section 1377:11884, type social-cards-03): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16), đầu và lưới cách 64. Đầu căn giữa rộng 768: tiêu đề Display md Semibold cách mô tả Text xl (mobile lg) 20 (mobile 16).
// Desktop: 3 cột so le cách 32 (cột đầu lùi xuống 32, cột ba 40), mỗi cột 3 thẻ cách 32; khung cao 980, phần thẻ tràn bị cắt.
// Dưới desktop: một cột 4 thẻ đầu cách 20. Đáy khung mờ dần 200 (Figma Gradient mask, CSS mask-image).
// Thẻ bo 12 viền trong border-secondary nền bg-primary-alt, đệm 32 (mobile 24), hai khối cách 48 (mobile 32): logo cao 32 cách
// trích dẫn Text md 12; người: Avatar xl tròn cách 12, tên Text md Semibold kèm tích xanh 16, chức danh Text md.
// Figma dùng gạch ngang dài trong trích dẫn đầu và gõ "Mangolia"; code đổi thành dấu phẩy và "Magnolia".
// Avatar dùng chữ viết tắt thay ảnh; logo là logo hư cấu (company-logos.ts), thay bằng logo thật khi dùng.
// theme brand: nền bg-brand-section, thẻ bg-brand-section-subtle không viền, chữ và logo on-brand.

type Review = {
  quote: string
  name: string
  role: string
  initials: string
  logo: CompanyLogo
}

const L = COMPANY_LOGOS
const REVIEWS: Review[] = [
  {
    quote:
      "Healing UI has been a lifesaver for our team, everything we need is right at our fingertips, and it helps us jump right into new design projects.",
    name: "Nikolas Gibbons",
    role: "Product Designer, Powersurge",
    initials: "NG",
    logo: L[0]!,
  },
  {
    quote:
      "We love Healing UI! It’s made the design process super streamlined.",
    name: "Marco Kelly",
    role: "UI Designer, Railspeed",
    initials: "MK",
    logo: L[1]!,
  },
  {
    quote:
      "Starting projects used to feel daunting, but Healing UI simplifies everything. We’ve used it for both small and large projects, and it never disappoints.",
    name: "Zaid Schwartz",
    role: "Founder, Wildcrafted",
    initials: "ZS",
    logo: L[2]!,
  },
  {
    quote:
      "Healing UI is our secret weapon for staying ahead of deadlines. It gives us everything we need to get started quickly.",
    name: "Ammar Foley",
    role: "UX Designer, Goodwell",
    initials: "AF",
    logo: L[3]!,
  },
  {
    quote:
      "Healing UI is hands down the best design library we’ve used. It has literally everything we need to get started for any possible project.",
    name: "Florence Shaw",
    role: "Web Designer, Quixotic",
    initials: "FS",
    logo: L[4]!,
  },
  {
    quote:
      "With Healing UI, we can focus more on design and less on the tedious setup work. Best money ever spent.",
    name: "Owen Garcia",
    role: "CTO, Solaris Energy",
    initials: "OG",
    logo: L[5]!,
  },
  {
    quote:
      "Our workflow has improved dramatically since we started using Healing UI and it’s become an integral part of our workflow. It’s easy to use, and the resources are top-notch. I recommend it to everyone!",
    name: "Mathilde Lewis",
    role: "Project Lead, Stack3d Lab",
    initials: "ML",
    logo: L[6]!,
  },
  {
    quote:
      "Healing UI is an absolute game-changer for our projects. We can’t imagine going back to how we used to work without it.",
    name: "Stefan Sears",
    role: "UI/UX Designer, Magnolia",
    initials: "SS",
    logo: L[7]!,
  },
  {
    quote:
      "Healing UI has been a real time-saver for us. It’s organized, efficient, and keeps us moving forward with every project.",
    name: "Harriet Rojas",
    role: "Product Designer, Ikigai Labs",
    initials: "HR",
    logo: L[8]!,
  },
]

// Cột so le như Figma: cột đầu lùi 32, cột giữa 0, cột ba 40.
const COLUMN_OFFSET = ["desktop:pt-5xl", "", "desktop:pt-6xl"]

type TestimonialMasonryProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  /** 9 đánh giá, chia lần lượt thành 3 cột. */
  reviews?: Review[]
}

export function TestimonialMasonry({
  theme = "default",
  title = "Our reviews",
  description = "Hear first-hand from our incredible community of customers.",
  reviews = REVIEWS,
  className,
  ...props
}: TestimonialMasonryProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  const perColumn = Math.ceil(reviews.length / 3)
  const columns = [0, 1, 2].map((c) =>
    reviews.slice(c * perColumn, (c + 1) * perColumn)
  )
  return (
    <section
      data-slot="testimonial-masonry"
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
        <div className="flex flex-col gap-3xl [mask-image:linear-gradient(to_bottom,black_calc(100%-200px),transparent)] desktop:h-[980px] desktop:flex-row desktop:items-start desktop:gap-5xl desktop:overflow-hidden print:h-auto print:[mask-image:none]">
          {columns.map((column, c) => (
            <div
              key={c}
              data-slot="testimonial-masonry-column"
              className={cn(
                "contents desktop:flex desktop:min-w-0 desktop:flex-1 desktop:flex-col desktop:gap-5xl",
                COLUMN_OFFSET[c]
              )}
            >
              {column.map((r, i) => (
                <figure
                  key={r.name}
                  className={cn(
                    "flex flex-col gap-5xl rounded-xl p-4xl forced-edge tablet:p-5xl desktop:gap-7xl print:break-inside-avoid",
                    brand
                      ? "bg-brand-section-subtle"
                      : "bg-primary-alt inset-ring inset-ring-(--color-border-secondary)",
                    // Dưới desktop chỉ hiện 4 thẻ đầu (Figma mobile).
                    c * perColumn + i >= 4 && "max-desktop:not-print:hidden"
                  )}
                >
                  <div className="flex flex-col items-start gap-xl">
                    <svg
                      fill="none"
                      role="img"
                      aria-label={r.logo.name}
                      viewBox={r.logo.viewBox}
                      width={r.logo.width}
                      height={48}
                      className={cn(
                        "h-8 w-auto",
                        brand ? "text-primary-on-brand" : "text-primary"
                      )}
                      dangerouslySetInnerHTML={{ __html: r.logo.markup }}
                    />
                    <blockquote
                      className={cn(
                        "text-md",
                        brand ? "text-tertiary-on-brand" : "text-tertiary"
                      )}
                    >
                      <p>{r.quote}</p>
                    </blockquote>
                  </div>
                  <figcaption className="flex min-w-0 items-center gap-xl">
                    <Avatar size="xl">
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
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
