import * as React from "react"
import BadgeCheckIcon from "@healing-icons/react/fill/badge-check"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-12 (Figma Testimonial section 1377:11884, type social-cards-02): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16), đầu và lưới cách 64. Đầu căn giữa rộng 768: tiêu đề Display md Semibold cách mô tả Text xl (mobile lg) 20 (mobile 16).
// Lưới 3 cột cách 24 (mobile 1 cột cách 20). Thẻ bo 12 nền bg-secondary, đệm 32 (mobile 24), hai khối cách 32: Rating md cách trích
// dẫn Text md Medium 16; người: Avatar xl rounded cách 12, tên Text md Semibold kèm tích xanh 16, tên tài khoản Text md.
// Avatar dùng chữ viết tắt thay ảnh. theme brand: nền bg-brand-section, thẻ bg-brand-section-subtle, chữ on-brand,
// sao ghim giao diện tối (vàng sáng, đủ 3:1 trên nền đậm).

type Review = { quote: string; name: string; handle: string; initials: string }

const REVIEWS: Review[] = [
  {
    quote:
      "We’ve been using Healing UI to kick start every new project and can’t imagine working without it.",
    name: "Sienna Hewitt",
    handle: "@siennahewitt",
    initials: "SH",
  },
  {
    quote:
      "From concept to completion, Healing UI helps us deliver outstanding designs faster than ever.",
    name: "Kari Rasmussen",
    handle: "@itskari",
    initials: "KR",
  },
  {
    quote:
      "Every project starts with Healing UI which has 10x’d our output. It saves us time while keeping the quality top-notch.",
    name: "Amélie Laurent",
    handle: "@alaurent_",
    initials: "AL",
  },
  {
    quote:
      "Healing UI has quickly become our go-to resource for every design project. The results are consistently amazing.",
    name: "Aliah Lane",
    handle: "@aliah_ux",
    initials: "AL",
  },
  {
    quote:
      "Healing UI offers exactly what we need to get started quickly. It’s helped us cut down on design time significantly!",
    name: "Eduard Franz",
    handle: "@eduardfranz",
    initials: "EF",
  },
  {
    quote:
      "Healing UI offers everything we need to get started on UI projects quickly. We go from zero to one, insanely fast.",
    name: "Lily-Rose Chedjou",
    handle: "@lilyrose",
    initials: "LC",
  },
]

type TestimonialWallProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  reviews?: Review[]
}

export function TestimonialWall({
  theme = "default",
  title = "Wall of love",
  description = "Hear first-hand from our incredible community of customers.",
  reviews = REVIEWS,
  className,
  ...props
}: TestimonialWallProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="testimonial-wall"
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
        <ul className="grid gap-3xl tablet:grid-cols-2 tablet:gap-4xl desktop:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="print:break-inside-avoid">
              <figure
                className={cn(
                  "flex h-full flex-col gap-5xl rounded-xl p-4xl forced-edge tablet:p-5xl print:break-inside-avoid",
                  brand ? "bg-brand-section-subtle" : "bg-secondary"
                )}
              >
                <div className="flex flex-col gap-2xl">
                  <Rating
                    data-theme={brand ? "dark" : undefined}
                    value={5}
                    size="md"
                    showValue={false}
                    label="Rated 5 out of 5"
                  />
                  <blockquote
                    className={cn(
                      "text-md font-medium",
                      brand ? "text-primary-on-brand" : "text-primary"
                    )}
                  >
                    <p>{r.quote}</p>
                  </blockquote>
                </div>
                <figcaption className="flex min-w-0 items-center gap-xl">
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
                      <bdi>{r.handle}</bdi>
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
