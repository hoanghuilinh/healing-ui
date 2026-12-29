"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { cn } from "@/registry/healing/lib/utils"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-08 (Figma Testimonial section 1377:11884, type split-image-02, chỉ có theme default): đệm trên dưới 96 (mobile
// 64), khung 1280 lề 20 (mobile 16). Desktop: cột chữ 588 căn giữa dọc, cách 64 là ảnh 588 x 720; mobile: chữ ở trên, cách 48 là ảnh
// cao 560. Cột chữ: Rating md cách trích dẫn 32 (mobile 24), trích dẫn Display lg Medium (48, mobile Display md 30) cách hàng tên 48
// (mobile 32); hàng tên: tên Text lg Semibold, công ty Text md cách 4, bên phải (mobile bên dưới, cách 24) hai nút mũi tên tròn 56
// cách 32 (mobile 48 cách 16). Ảnh có khung tên trải hết bề ngang ở đáy (Figma .Quote image bottom panel full-width): lớp chuyển tối
// 0 đến 40%, đệm trên 96 (mobile 64), thẻ vuông góc nền đen 60% viền trong trắng 30% mờ nền 24, đệm 24 (mobile 16 16 20), chữ trắng.
// Carousel tự dựng (APG carousel: vùng aria-roledescription, nút Previous, Next, thông báo slide qua aria-live): các slide xếp chồng
// cùng một ô nên khối cao theo slide dài nhất; slide ẩn có inert.
// Ảnh là ô nền tối bg-primary-solid; thay bằng ảnh thật khi dùng.

type Testimonial = {
  quote: string
  name: string
  company: string
  role: string
  team: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Healing UI has saved us thousands of hours of work. We’re able to spin up projects and features faster.",
    name: "Lulu Meyers",
    company: "Hourglass",
    role: "PM, Hourglass",
    team: "Web Design Agency",
  },
  {
    quote:
      "Our designers and developers finally speak the same language. Handoff takes minutes, not days.",
    name: "Candice Wu",
    company: "Catalog",
    role: "Design Lead, Catalog",
    team: "Ecommerce Platform",
  },
  {
    quote:
      "The docs are clear, the components are flexible, and support has been fantastic from day one.",
    name: "Drew Cano",
    company: "Quotient",
    role: "CTO, Quotient",
    team: "Fintech Platform",
  },
]

function Arrows({
  onPrev,
  onNext,
}: {
  onPrev: () => void
  onNext: () => void
}) {
  const cls =
    "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary text-fg-quaternary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring tablet:size-14 [&>svg]:size-6"
  return (
    <div className="flex shrink-0 gap-2xl tablet:gap-5xl">
      <button
        type="button"
        aria-label="Previous testimonial"
        className={cls}
        onClick={onPrev}
      >
        <ArrowLeftIcon className="rtl:-scale-x-100" />
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        className={cls}
        onClick={onNext}
      >
        <ArrowRightIcon className="rtl:-scale-x-100" />
      </button>
    </div>
  )
}

/** Các slide xếp chồng một ô lưới: khối cao theo slide dài nhất, slide không xem thì ẩn và inert. */
function Stack<T>({
  items,
  index,
  render,
  className,
}: {
  items: T[]
  index: number
  render: (t: T) => React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("grid", className)}>
      {items.map((t, i) => (
        <div
          key={i}
          className={cn("col-start-1 row-start-1", i !== index && "invisible")}
          inert={i !== index}
        >
          {render(t)}
        </div>
      ))}
    </div>
  )
}

type TestimonialImagePanelProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & { testimonials?: Testimonial[] }

export function TestimonialImagePanel({
  testimonials = TESTIMONIALS,
  className,
  ...props
}: TestimonialImagePanelProps) {
  const [index, setIndex] = React.useState(0)
  const count = testimonials.length
  const step = (d: number) => setIndex((i) => (i + d + count) % count)
  return (
    <section
      data-slot="testimonial-image-panel"
      aria-roledescription="carousel"
      aria-label={props["aria-label"] ?? "Testimonials"}
      className={cn(
        "bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:gap-8xl">
        <div className="flex min-w-0 flex-col gap-5xl desktop:flex-1 desktop:gap-7xl">
          <Stack
            items={testimonials}
            index={index}
            render={(t) => (
              <div className="flex flex-col gap-4xl desktop:gap-5xl">
                <Rating
                  value={5}
                  size="md"
                  showValue={false}
                  label="Rated 5 out of 5"
                />
                <blockquote className="text-display-md font-medium text-primary desktop:text-display-lg">
                  <p>{t.quote}</p>
                </blockquote>
              </div>
            )}
          />
          <div className="flex flex-col gap-4xl desktop:flex-row desktop:items-center desktop:gap-xl print:break-inside-avoid">
            <Stack
              className="min-w-0 flex-1"
              items={testimonials}
              index={index}
              render={(t) => (
                <p className="flex flex-col gap-xs">
                  <span className="text-lg font-semibold text-primary">
                    {t.name}
                  </span>
                  <span className="text-md text-tertiary">{t.company}</span>
                </p>
              )}
            />
            <Arrows onPrev={() => step(-1)} onNext={() => step(1)} />
          </div>
        </div>
        <div className="relative h-[560px] overflow-hidden bg-primary-solid desktop:h-[720px] desktop:flex-1 print:break-inside-avoid desktop:print:h-[560px]">
          <Stack
            className="absolute inset-x-0 bottom-0"
            items={testimonials}
            index={index}
            render={(t) => (
              <div
                data-theme="dark"
                className="bg-(image:--gradient-overlay-shade) pt-8xl tablet:pt-10xl"
              >
                <div className="flex flex-col gap-sm bg-overlay-control px-2xl pt-2xl pb-3xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset tablet:gap-md tablet:p-4xl">
                  <div className="flex flex-col-reverse gap-2xl tablet:flex-row tablet:items-center tablet:justify-between">
                    <p className="text-xl font-semibold tablet:text-display-xs">
                      {t.name}
                    </p>
                    <Rating
                      value={5}
                      size="md"
                      showValue={false}
                      label="Rated 5 out of 5"
                    />
                  </div>
                  <p className="flex flex-col gap-xxs">
                    <span className="text-md font-semibold">{t.role}</span>
                    <span className="text-sm font-medium">{t.team}</span>
                  </p>
                </div>
              </div>
            )}
          />
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {`Testimonial ${index + 1} of ${count}: ${testimonials[index]!.name}`}
      </p>
    </section>
  )
}
