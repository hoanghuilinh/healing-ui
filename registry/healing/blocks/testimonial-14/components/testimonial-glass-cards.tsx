"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { smoothScroll } from "@/registry/healing/lib/media-query"
import { isRtl } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-14 (Figma Testimonial section 1377:11884, type glassmorphic-cards-01 và 02, chỉ có theme default). Hai type chỉ khác
// khung tên nên gộp thành prop panel: "floating" (01, thẻ nổi bo góc cách mép ảnh) và "full" (02, thẻ sát mép ảnh, không bo).
// Đầu: tiêu đề Display md (mobile Display sm) và mô tả Text xl (mobile Text lg) cách 20 (mobile 16), rộng 768; bên phải hai nút xl
// "Our customers" (secondary) và "Create account" (primary); mobile xếp dọc full rộng, nút primary lên trước. Cách 64 (mobile 48).
// Dải ảnh cuộn ngang: thẻ ảnh 360x480 (mobile 288x384) cách 32 (mobile 24), bắt đầu thẳng lề nội dung và tràn ra mép phải màn hình.
// Dưới dải, cách 32, hai nút mũi tên tròn 56 cách 32 (mobile 48 cách 16) cuộn một thẻ.
// Khung tên ở đáy ảnh (Figma .Quote image bottom panel size sm): lớp chuyển tối, đệm trên 96 (mobile 64); thẻ kính tối (nền đen 60%, viền
// trong trắng 30%, mờ nền 24), chữ trắng: sao, tên Display xs (mobile Text xl) cách 16, chức danh Text md Semibold, đơn vị Text sm Medium cách 2.
// floating: lề 16 (mobile 12), thẻ bo 16 đệm 20 cách 8 (mobile bo 12, đệm 24 và 16, cách 6). full: thẻ đệm 24 cách 8 (mobile 16, đáy 20, cách 6).
// Trích dẫn (Figma bản hover quote=true, Text xl Semibold, nằm trong thẻ kính, cách phần tên 24): luôn có cho trình đọc màn hình; rê chuột
// hoặc focus vào thẻ thì thẻ kính cao lên trong 200 ms để hiện (thẻ focus được bằng Tab nên vùng cuộn dùng được bằng phím). Ảnh là ô nền tối bg-primary-solid; thay bằng ảnh thật khi dùng.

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

const ARROW =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary text-fg-quaternary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring tablet:size-14 [&>svg]:size-5 tablet:[&>svg]:size-6"

type TestimonialGlassCardsProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  /** Kiểu khung tên: floating (Figma glassmorphic-cards-01) hoặc full (glassmorphic-cards-02). */
  panel?: "floating" | "full"
  testimonials?: Testimonial[]
}

export function TestimonialGlassCards({
  panel = "floating",
  testimonials = TESTIMONIALS,
  className,
  ...props
}: TestimonialGlassCardsProps) {
  const trackRef = React.useRef<HTMLUListElement>(null)
  const scroll = (dir: number) => {
    const track = trackRef.current
    const card = track?.querySelector("li")
    if (!track || !card) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollBy?.({
      left: (isRtl(track) ? -dir : dir) * (card.offsetWidth + gap),
      behavior: smoothScroll(),
    })
  }
  const floating = panel === "floating"
  return (
    <section
      data-slot="testimonial-glass-cards"
      data-panel={panel}
      aria-label={props["aria-label"] ?? "Testimonials"}
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl tablet:gap-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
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
      </div>
      <div className="flex flex-col gap-5xl">
        <ul
          ref={trackRef}
          aria-label="Customer stories"
          className="-my-xs flex snap-x snap-mandatory scroll-ps-2xl [scrollbar-width:none] gap-4xl overflow-x-auto py-xs ps-2xl pe-2xl tablet:scroll-ps-3xl tablet:gap-5xl tablet:ps-3xl tablet:pe-3xl desktop:scroll-ps-[max(20px,calc((100%-1240px)/2))] desktop:ps-[max(20px,calc((100%-1240px)/2))] print:flex-wrap print:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <li
              key={t.name}
              tabIndex={0}
              className="group flex min-h-[384px] w-[288px] shrink-0 snap-start flex-col justify-end overflow-hidden bg-primary-solid outline-none focus-visible:shadow-focus-ring tablet:min-h-[480px] tablet:w-[360px] print:break-inside-avoid"
            >
              <div
                data-theme="dark"
                className={cn(
                  "bg-(image:--gradient-overlay-shade) pt-8xl tablet:pt-10xl",
                  floating && "px-xl pb-xl tablet:px-2xl tablet:pb-2xl"
                )}
              >
                <figure
                  className={cn(
                    "bg-overlay-control text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset",
                    floating
                      ? "rounded-xl px-2xl py-4xl tablet:rounded-2xl tablet:p-3xl"
                      : "px-2xl pt-2xl pb-3xl tablet:p-4xl"
                  )}
                >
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
        <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl print:hidden">
          <div className="flex gap-2xl tablet:gap-5xl">
            <button
              type="button"
              aria-label="Previous testimonials"
              className={ARROW}
              onClick={() => scroll(-1)}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              className={ARROW}
              onClick={() => scroll(1)}
            >
              <ArrowRightIcon className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
