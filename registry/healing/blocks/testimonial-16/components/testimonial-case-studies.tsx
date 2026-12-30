"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { COMPANY_LOGOS } from "@/registry/healing/blocks/testimonial-16/components/company-logos-testimonial-16"
import { smoothScroll } from "@/registry/healing/lib/media-query"
import { isRtl } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Link } from "@/registry/healing/ui/link"

// Block testimonial-16 (Figma Testimonial section 1377:11884, type case-study-cards, chỉ có theme default).
// Đầu giống testimonial-14: tiêu đề Display md (mobile Display sm) và mô tả Text xl (mobile Text lg), bên phải hai nút xl "Our customers",
// "Create account" (mobile xếp dọc full rộng, primary lên trước); cách 64 (mobile 48).
// Dải thẻ cuộn ngang: thẻ màu 384x504 (mobile 304x472) cách 32 (mobile 24), bắt đầu thẳng lề nội dung và tràn ra mép phải màn hình;
// dưới dải, cách 32, hai nút mũi tên tròn 56 cách 32 (mobile 48 cách 16) cuộn một thẻ.
// Thẻ: nền màu đậm (Figma bg-brand-solid, Green 700, Blue 600, Indigo 600), đệm 20 (mobile 24): logo công ty bản tối (Figma Company logo darkMode
// true) ở góc trên cách mép 32 (mobile 24), cao 48 (mobile 40); dưới đáy là khung kính
// nền đen 10% (Figma trắng 30%: chữ trắng chỉ đạt 2,95 đến 3,58:1) viền trong trắng 30%, mờ nền 12, đệm 32 và 24 (mobile 20 và 16), cách 24: tên công ty Display xs Semibold và trích dẫn
// Text lg Medium cách 12, link "Read case study" md có mũi tên. Chữ trắng (text-on-brand-solid). Thẻ đặt data-theme="light" để màu nền giữ như Figma cả khi trang ở chế độ tối.
// Link: Figma dùng hierarchy gray nhưng chữ hiện trắng trên nền màu; code dùng hierarchy white để đủ tương phản.

type CaseStudy = {
  company: string
  quote: string
  href: string
  /** Lớp nền của thẻ. */
  tone: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    company: "Layers",
    quote:
      "“Healing UI has saved us thousands of hours of work. We’re able to spin up projects faster.”",
    href: "#case-study-layers",
    tone: "bg-brand-solid",
  },
  {
    company: "Sisyphus",
    quote:
      "“We’ve been using Healing UI to kick start every new project and can’t work without it.”",
    href: "#case-study-sisyphus",
    tone: "bg-utility-green-700",
  },
  {
    company: "Capsule",
    quote:
      "“Love the simplicity of the service and the prompt customer support.”",
    href: "#case-study-capsule",
    tone: "bg-utility-blue-600",
  },
  {
    company: "Catalog",
    quote:
      "“Healing UI has saved us thousands of hours of work. We’re able to spin up projects faster.”",
    href: "#case-study-catalog",
    tone: "bg-utility-indigo-600",
  },
]

const ARROW =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary text-fg-quaternary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring tablet:size-14 [&>svg]:size-5 tablet:[&>svg]:size-6"

type TestimonialCaseStudiesProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & { caseStudies?: CaseStudy[] }

export function TestimonialCaseStudies({
  caseStudies = CASE_STUDIES,
  className,
  ...props
}: TestimonialCaseStudiesProps) {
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
  return (
    <section
      data-slot="testimonial-case-studies"
      aria-label={props["aria-label"] ?? "Case studies"}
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
              We’ve helped hundreds of global companies
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
              Case studies from some of our amazing customers who are building
              faster.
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
          aria-label="Case studies"
          className="flex snap-x snap-mandatory scroll-ps-2xl [scrollbar-width:none] gap-4xl overflow-x-auto ps-2xl pe-2xl tablet:scroll-ps-3xl tablet:gap-5xl tablet:ps-3xl tablet:pe-3xl desktop:scroll-ps-[max(20px,calc((100%-1240px)/2))] desktop:ps-[max(20px,calc((100%-1240px)/2))] print:flex-wrap print:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {caseStudies.map((c, i) => {
            const logo = COMPANY_LOGOS.find((l) => l.name === c.company)
            return (
              <li
                key={`${c.company}-${i}`}
                data-theme="light"
                data-slot="testimonial-case-study"
                className={cn(
                  "flex h-[472px] w-[304px] shrink-0 snap-start flex-col gap-4xl p-4xl text-on-brand-solid forced-edge tablet:h-[504px] tablet:w-[384px] tablet:p-3xl print:break-inside-avoid",
                  c.tone
                )}
              >
                {logo && (
                  <svg
                    fill="none"
                    role="img"
                    aria-label={logo.name}
                    viewBox={logo.viewBox}
                    width={logo.width}
                    height={48}
                    className="h-10 w-auto self-start tablet:m-xl tablet:h-12"
                    dangerouslySetInnerHTML={{ __html: logo.markup }}
                  />
                )}
                <figure className="mt-auto flex flex-col gap-4xl bg-alpha-black-10 px-2xl py-3xl ring-1 ring-alpha-white-30 backdrop-blur-lg ring-inset tablet:px-4xl tablet:py-5xl">
                  <div className="flex flex-col gap-xl">
                    <figcaption className="text-display-sm font-semibold tablet:text-display-xs">
                      {c.company}
                    </figcaption>
                    <blockquote className="text-lg font-medium">
                      <p>{c.quote}</p>
                    </blockquote>
                  </div>
                  <Link
                    size="md"
                    hierarchy="white"
                    href={c.href}
                    aria-label={`Read case study: ${c.company}`}
                    className="self-start"
                    iconTrailing={
                      <ArrowUpRightIcon className="rtl:-scale-x-100" />
                    }
                  >
                    Read case study
                  </Link>
                </figure>
              </li>
            )
          })}
        </ul>
        <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl print:hidden">
          <div className="flex gap-2xl tablet:gap-5xl">
            <button
              type="button"
              aria-label="Previous case studies"
              className={ARROW}
              onClick={() => scroll(-1)}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              aria-label="Next case studies"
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
