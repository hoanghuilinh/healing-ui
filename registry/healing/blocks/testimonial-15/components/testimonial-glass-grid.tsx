"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-15 (Figma Testimonial section 1377:11884, type glassmorphic-cards-03, chỉ có theme default).
// Đầu giống testimonial-14: tiêu đề Display md (mobile Display sm) và mô tả Text xl (mobile Text lg), bên phải hai nút xl "Our customers",
// "Create account" (mobile xếp dọc full rộng, primary lên trước); cách 64 (mobile 48).
// Lưới thẻ ảnh 3 cột cách 32, thẻ cao 480 (desktop 392 rộng); mobile 1 cột cách 24, thẻ cao 400, chỉ hiện 3 thẻ và nút secondary xl
// "Load more" căn giữa cách 32 (tablet 2 cột, cũng 3 thẻ và nút). Bấm Load more thì hiện hết, focus chuyển sang thẻ đầu tiên vừa hiện.
// Khung tên nổi ở đáy ảnh (Figma .Quote image bottom panel size sm floating): như testimonial-14 kiểu floating.
// Trích dẫn nằm trong thẻ kính, luôn có cho trình đọc màn hình, hiện ra khi rê chuột hoặc focus vào thẻ. Ảnh là ô nền tối bg-primary-solid; thay bằng ảnh thật.

type Testimonial = {
  quote: string
  name: string
  role: string
  team: string
}

const TESTIMONIALS: Testimonial[] = [
  { name: "Alisa Hester", role: "PM, Hourglass", team: "Web Design Agency" },
  {
    name: "Rich Wilson",
    role: "COO, Command+R",
    team: "Web Development Agency",
  },
  { name: "Annie Stanley", role: "Designer, Catalog", team: "UX Agency" },
  { name: "Johnny Bell", role: "PM, Sisyphus", team: "Machine Learning" },
  {
    name: "Mia Ward",
    role: "Fullstack Dev, Quotient",
    team: "Performance Marketing",
  },
  { name: "Archie Young", role: "Marketing, Layers", team: "Machine Learning" },
].map((t) => ({
  ...t,
  quote: "“We’ve really sped up our workflow using Healing UI.”",
}))

/** Số thẻ hiện trước khi bấm Load more (dưới desktop). */
const INITIAL = 3

type TestimonialGlassGridProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & { testimonials?: Testimonial[] }

export function TestimonialGlassGrid({
  testimonials = TESTIMONIALS,
  className,
  ...props
}: TestimonialGlassGridProps) {
  const [expanded, setExpanded] = React.useState(false)
  const listRef = React.useRef<HTMLUListElement>(null)
  const loadMore = () => {
    setExpanded(true)
    requestAnimationFrame(() =>
      listRef.current?.querySelectorAll("li")[INITIAL]?.focus()
    )
  }
  return (
    <section
      data-slot="testimonial-glass-grid"
      aria-label={props["aria-label"] ?? "Testimonials"}
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl tablet:gap-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex flex-col gap-5xl desktop:flex-row desktop:items-start desktop:justify-between">
          <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:max-w-[768px]">
            <h2 className="text-display-md font-semibold text-primary">
              Don’t just take our word for it
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
              Hear from some of our amazing customers who are building faster.
            </p>
          </div>
          <div className="flex flex-col-reverse gap-xl tablet:flex-row">
            <Button
              size="xl"
              hierarchy="secondary"
              render={<a href="#customers" />}
            >
              Our customers
            </Button>
            <Button size="xl" render={<a href="#create-account" />}>
              Create account
            </Button>
          </div>
        </div>
        <div className="flex flex-col items-center gap-5xl">
          <ul
            ref={listRef}
            className="grid w-full grid-cols-1 gap-4xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-3"
          >
            {testimonials.map((t, i) => (
              <li
                key={t.name}
                tabIndex={0}
                data-slot="testimonial-glass-grid-card"
                className={cn(
                  "group flex min-h-[400px] flex-col justify-end overflow-hidden bg-primary-solid outline-none focus-visible:shadow-focus-ring tablet:min-h-[480px] print:break-inside-avoid",
                  !expanded && i >= INITIAL && "max-desktop:not-print:hidden"
                )}
              >
                <div
                  data-theme="dark"
                  className="bg-(image:--gradient-overlay-shade) px-xl pt-8xl pb-xl tablet:px-2xl tablet:pt-10xl tablet:pb-2xl"
                >
                  <figure className="rounded-xl bg-overlay-control px-2xl py-4xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset tablet:rounded-2xl tablet:p-3xl">
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-enter group-focus-within:grid-rows-[1fr] group-hover:grid-rows-[1fr] motion-reduce:transition-none print:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]">
                      <blockquote className="overflow-hidden text-xl font-semibold">
                        <p className="pb-4xl">{t.quote}</p>
                      </blockquote>
                    </div>
                    <figcaption className="flex flex-col gap-sm tablet:gap-md">
                      <span className="flex flex-col gap-2xl">
                        <Rating
                          value={5}
                          size="md"
                          showValue={false}
                          label="Rated 5 out of 5"
                        />
                        <span className="text-xl font-semibold tablet:text-display-xs">
                          {t.name}
                        </span>
                      </span>
                      <span className="flex flex-col gap-xxs">
                        <span className="text-md font-semibold">{t.role}</span>
                        <span className="text-sm font-medium">{t.team}</span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </li>
            ))}
          </ul>
          {!expanded && testimonials.length > INITIAL && (
            <Button
              size="xl"
              hierarchy="secondary"
              iconLeading={<ArrowDownIcon />}
              className="desktop:hidden print:hidden"
              onClick={loadMore}
            >
              Load more
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
