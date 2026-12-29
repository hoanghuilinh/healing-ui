"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-09 (Figma Testimonial section 1377:11884, type split-image-03, chỉ có theme default): đệm trên dưới 96
// (mobile 64), khung 1280 lề 20 (mobile 16). Desktop: cột chữ 588 căn giữa dọc, cách 64 là ảnh 588 x 720; mobile: chữ ở trên, cách 48 là ảnh cao 400.
// Cột chữ: Rating md cách trích dẫn 48 (mobile 24), trích dẫn Display lg Medium (48, mobile Display md 30) cách hàng tên 48 (mobile
// 32); hàng tên: Avatar 2xl rounded cách tên 16, tên Text lg Semibold, chức danh Text md cách 2; bên phải (mobile bên dưới, cách 24)
// hai nút mũi tên tròn 56 cách 32 (mobile 48 cách 16; Figma .Testimonial carousel arrow button-arrow).
// Carousel tự dựng (APG carousel: vùng aria-roledescription, nút Previous, Next, thông báo slide qua aria-live): các slide xếp chồng
// cùng một ô nên khối cao theo slide dài nhất; slide ẩn có inert.
// Avatar dùng chữ viết tắt thay ảnh; ảnh là ô nền bg-tertiary, thay bằng ảnh thật khi dùng.

type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Love the simplicity of the service and the prompt customer support. We can’t imagine working without it.",
    name: "Caitlyn King",
    role: "Data Engineer, Sisyphus",
    initials: "CK",
  },
  {
    quote:
      "Our designers and developers finally speak the same language. Handoff takes minutes, not days.",
    name: "Koray Okumus",
    role: "Product Designer, Layers",
    initials: "KO",
  },
  {
    quote:
      "The docs are clear, the components are flexible, and support has been fantastic from day one.",
    name: "Zahir Mays",
    role: "Frontend Lead, Quotient",
    initials: "ZM",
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

type TestimonialImageRightProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & { testimonials?: Testimonial[] }

export function TestimonialImageRight({
  testimonials = TESTIMONIALS,
  className,
  ...props
}: TestimonialImageRightProps) {
  const [index, setIndex] = React.useState(0)
  const count = testimonials.length
  const step = (d: number) => setIndex((i) => (i + d + count) % count)
  return (
    <section
      data-slot="testimonial-image-right"
      aria-roledescription="carousel"
      aria-label={props["aria-label"] ?? "Testimonials"}
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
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
              <div className="flex flex-col gap-4xl desktop:gap-7xl">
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
                <div className="flex items-center gap-2xl">
                  <Avatar size="2xl" shape="rounded">
                    <AvatarFallback>{t.initials}</AvatarFallback>
                  </Avatar>
                  <p className="flex min-w-0 flex-col gap-xxs">
                    <span className="text-lg font-semibold text-primary">
                      {t.name}
                    </span>
                    <span className="text-md text-tertiary">{t.role}</span>
                  </p>
                </div>
              )}
            />
            <Arrows onPrev={() => step(-1)} onNext={() => step(1)} />
          </div>
        </div>
        <div
          aria-hidden
          className="h-[400px] bg-tertiary desktop:h-[720px] desktop:flex-1 desktop:print:h-[560px]"
        />
      </div>
      <p aria-live="polite" className="sr-only">
        {`Testimonial ${index + 1} of ${count}: ${testimonials[index]!.name}`}
      </p>
    </section>
  )
}
