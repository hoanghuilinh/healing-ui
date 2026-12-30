"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { cn } from "@/registry/healing/lib/utils"
import { Rating } from "@/registry/healing/ui/rating"

// Ảnh kèm thẻ trích dẫn ở đáy (Figma .Quote image bottom panel): lớp chuyển tối 0 đến 40%, thẻ nền đen 60% mờ nền 24, viền trong trắng
// 30%, chữ trắng: trích dẫn Display sm Semibold (mobile Text xl), tên Display xs (mobile Text xl) kèm 5 sao (mobile không sao), chức danh
// Text md Semibold (mobile Text lg), đơn vị Text sm (mobile Text md); hai nút mũi tên tròn 56 viền trắng 50% (mobile 48, xuống dưới chữ).
// variant floating: thẻ bo 16 (mobile 12) cách mép 32 (mobile 16), đệm 24/20 (mobile 24/16). flush: thẻ sát đáy ảnh, chỉ viền trên, đệm
// 32 (mobile 24/20/32/20). Carousel tự dựng như testimonial-07 (APG: vùng aria-roledescription, nút Previous, Next, aria-live); các
// slide xếp chồng một ô, slide ẩn có inert. Ảnh là ô nền tối bg-primary-solid; thay bằng ảnh thật khi dùng.

export type Testimonial = {
  quote: string
  name: string
  role: string
  team: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "“We’ve been using Healing UI to kick start every new project and can’t imagine working without it.”",
    name: "Lana Steiner",
    role: "Designer, Layers",
    team: "Web Design Agency",
  },
  {
    quote:
      "“The components are a joy to use. Our team ships polished screens in days instead of weeks.”",
    name: "Olivia Rhye",
    role: "Founder, Sisyphus",
    team: "Product Studio",
  },
  {
    quote:
      "“Accessibility is built in, so our audits are clean and our users notice the difference.”",
    name: "Phoenix Baker",
    role: "Engineer, Quotient",
    team: "Fintech Platform",
  },
]

const ARROW =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full text-fg-white ring-1 ring-(--color-border-overlay-card) outline-none ring-inset hover:bg-overlay-ghost-hover focus-visible:shadow-focus-ring-inverse tablet:size-14 [&>svg]:size-5 tablet:[&>svg]:size-6"

type QuoteImageProps = React.ComponentProps<"div"> & {
  variant?: "floating" | "flush"
  testimonials?: Testimonial[]
}

export function QuoteImage({
  variant = "floating",
  testimonials = TESTIMONIALS,
  className,
  ...props
}: QuoteImageProps) {
  const [index, setIndex] = React.useState(0)
  const count = testimonials.length
  const step = (d: number) => setIndex((i) => (i + d + count) % count)
  const floating = variant === "floating"
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      data-slot="quote-image"
      className={cn(
        "relative flex min-h-[680px] flex-col justify-end overflow-hidden bg-primary-solid print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <div
        data-theme="dark"
        className={cn(
          "bg-(image:--gradient-overlay-shade) pt-8xl tablet:pt-10xl",
          floating
            ? "px-2xl pb-2xl tablet:px-5xl tablet:pb-5xl"
            : "rounded-b-[inherit]"
        )}
      >
        <div
          className={cn(
            "relative bg-overlay-control text-white backdrop-blur-lg",
            floating
              ? "rounded-xl px-2xl py-4xl ring-1 ring-(--color-border-overlay-card) ring-inset tablet:rounded-2xl tablet:px-3xl"
              : "rounded-b-[inherit] border-t border-overlay-card px-3xl pt-4xl pb-5xl tablet:p-5xl"
          )}
        >
          <div className="grid">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={cn(
                  "col-start-1 row-start-1 flex flex-col gap-3xl tablet:gap-5xl",
                  i !== index && "invisible"
                )}
                inert={i !== index}
              >
                <blockquote className="text-xl font-semibold tablet:text-display-sm">
                  <p>{t.quote}</p>
                </blockquote>
                <div className="flex flex-col gap-md tablet:gap-xl">
                  <div className="flex items-center justify-between gap-2xl">
                    <p className="text-xl font-semibold tablet:text-display-xs">
                      {t.name}
                    </p>
                    <Rating
                      className="hidden tablet:flex"
                      value={5}
                      size="md"
                      showValue={false}
                      label="Rated 5 out of 5"
                    />
                  </div>
                  <p className="flex flex-col gap-xxs tablet:min-h-14 tablet:gap-xs tablet:pe-[156px] print:break-inside-avoid">
                    <span className="text-lg font-semibold tablet:text-md">
                      {t.role}
                    </span>
                    <span className="text-md tablet:text-sm tablet:font-medium">
                      {t.team}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            className={cn(
              "mt-3xl flex gap-2xl tablet:absolute tablet:mt-0 tablet:gap-5xl",
              floating
                ? "tablet:end-3xl tablet:bottom-4xl"
                : "tablet:end-5xl tablet:bottom-5xl"
            )}
          >
            <button
              type="button"
              aria-label="Previous testimonial"
              className={ARROW}
              onClick={() => step(-1)}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              className={ARROW}
              onClick={() => step(1)}
            >
              <ArrowRightIcon className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {`Testimonial ${index + 1} of ${count}: ${testimonials[index]!.name}`}
      </p>
    </div>
  )
}
