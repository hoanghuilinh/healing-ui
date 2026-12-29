"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { cn } from "@/registry/healing/lib/utils"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-07 (Figma Testimonial section 1377:11884, type split-image-01, chỉ có theme default).
// Desktop: nửa trái đệm trên dưới 96, khung chữ 576 (lề 20, đệm phải 32) dạt về giữa trang, căn giữa dọc; nửa phải là ảnh vuông
// 720 sát mép. Mobile: chữ ở trên (đệm 64, lề 16), cách 48 là ảnh cao 560.
// Chữ: trích dẫn Display lg Medium (48, mobile Display md 30) cách hàng tên 40 (mobile 32); hàng tên: tên Text lg Semibold, công ty
// Text md cách 4, bên phải hai nút mũi tên tròn 56 cách 32 (mobile 48 cách 16; Figma .Testimonial carousel arrow button-arrow).
// Ảnh có khung tên nổi ở đáy (Figma .Quote image bottom panel floating): lớp chuyển tối 0 đến 40%, đệm trên 96 (mobile 64), thẻ
// bo 16 (mobile 12) nền đen 60% viền trong trắng 30% mờ nền 24, chữ trắng: tên Display xs (mobile Text xl, sao ở trên) và sao,
// chức danh Text md Semibold, đơn vị Text sm Medium.
// Carousel tự dựng (APG carousel: vùng aria-roledescription, nút Previous, Next, thông báo slide qua aria-live): các slide xếp chồng
// cùng một ô nên khối cao theo slide dài nhất; slide ẩn có inert. Ảnh là ô nền tối bg-primary-solid; thay bằng ảnh thật khi dùng.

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
      "We’ve been using Healing UI to kick start every new project and can’t imagine working without it.",
    name: "Lana Steiner",
    company: "Layers",
    role: "Designer, Layers",
    team: "Web Design Agency",
  },
  {
    quote:
      "The components are a joy to use. Our team ships polished screens in days instead of weeks.",
    name: "Olivia Rhye",
    company: "Sisyphus",
    role: "Founder, Sisyphus",
    team: "Product Studio",
  },
  {
    quote:
      "Accessibility is built in, so our audits are clean and our users notice the difference.",
    name: "Phoenix Baker",
    company: "Quotient",
    role: "Engineer, Quotient",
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

type TestimonialSplitImageProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & { testimonials?: Testimonial[] }

export function TestimonialSplitImage({
  testimonials = TESTIMONIALS,
  className,
  ...props
}: TestimonialSplitImageProps) {
  const [index, setIndex] = React.useState(0)
  const count = testimonials.length
  const step = (d: number) => setIndex((i) => (i + d + count) % count)
  return (
    <section
      data-slot="testimonial-split-image"
      aria-roledescription="carousel"
      aria-label={props["aria-label"] ?? "Testimonials"}
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl tablet:py-10xl desktop:flex-row desktop:gap-0 desktop:py-0",
        className
      )}
      {...props}
    >
      <div className="flex desktop:flex-1 desktop:items-center desktop:justify-end desktop:py-10xl">
        <div className="w-full px-2xl tablet:px-3xl desktop:w-[576px]">
          <div className="flex flex-col gap-5xl desktop:gap-6xl desktop:pe-5xl">
            <Stack
              items={testimonials}
              index={index}
              render={(t) => (
                <blockquote className="text-display-md font-medium text-primary desktop:text-display-lg">
                  <p>{t.quote}</p>
                </blockquote>
              )}
            />
            <div className="flex items-center gap-xl">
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
        </div>
      </div>
      <div className="px-2xl tablet:px-3xl desktop:flex-1 desktop:px-0">
        <div className="relative h-[560px] overflow-hidden bg-primary-solid desktop:h-[720px] print:break-inside-avoid desktop:print:h-[560px]">
          <Stack
            className="absolute inset-x-0 bottom-0"
            items={testimonials}
            index={index}
            render={(t) => (
              <div
                data-theme="dark"
                className="bg-(image:--gradient-overlay-shade) px-xl pt-8xl pb-xl tablet:px-3xl tablet:pt-10xl tablet:pb-3xl"
              >
                <div className="flex flex-col gap-sm rounded-xl bg-overlay-control px-2xl py-4xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset tablet:gap-md tablet:rounded-2xl tablet:p-3xl">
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
