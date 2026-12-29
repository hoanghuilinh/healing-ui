"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { smoothScroll } from "@/registry/healing/lib/media-query"
import { isRtl } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block team-08 (Figma Team section 1497:249247, type image-card-04): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Đầu trang chữ trái rộng 768 (tiêu đề Display md, mobile Display sm, mô tả Text xl, mobile lg; không dòng phụ), bên phải hai nút xl
// "About us", "Open positions" (mobile xếp dọc full rộng, nút chính lên trên). Cách 64 (mobile 48) là dải thành viên cuộn ngang: thẻ
// rộng 280 cách 32 (mobile 24), bắt đầu thẳng lề nội dung và tràn ra mép phải; dưới dải cách 32 hai nút mũi tên tròn 56 cách 32 (mobile
// 48 cách 16) cuộn một thẻ. Thành viên (Figma Team member image-top): ảnh vuông 280 cách 16 phần chữ (tên, chức danh màu brand, giới thiệu
// cách 8). Thẻ focus được bằng Tab nên vùng cuộn dùng được bằng phím. Ảnh là ô nền bg-tertiary; thay bằng ảnh thật.

type Social = "x" | "linkedin" | "dribbble"

type TeamMember = {
  name: string
  role: string
  bio: string
  socials?: Partial<Record<Social, string>>
}

const ALL_SOCIALS = { x: "#", linkedin: "#", dribbble: "#" }

// Tiểu sử mẫu dùng tên công ty hư cấu (Figma ghi tên công ty thật).
const MEMBERS: TeamMember[] = [
  {
    name: "Amélie Laurent",
    role: "Founder & CEO",
    bio: "Former co-founder of Hourglass. Early staff at Layers and Catalog.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Nikolas Gibbons",
    role: "Engineering Manager",
    bio: "Lead engineering teams at Sisyphus, Quotient, and Capsule.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Sienna Hewitt",
    role: "Product Manager",
    bio: "Former PM for Layers, Warpspeed, and Command+R.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Lily-Rose Chedjou",
    role: "Frontend Developer",
    bio: "Former frontend dev for Catalog, GlobalBank, and Railspeed.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Zahra Christensen",
    role: "Backend Developer",
    bio: "Lead backend dev at Quotient. Former Capsule and Goodwell.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Caitlyn King",
    role: "Product Designer",
    bio: "Founding design team at Layers. Former Ikigai Labs and Hourglass.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Zaid Schwartz",
    role: "UX Researcher",
    bio: "Lead user research for Sisyphus. Contractor for Catalog and Quixotic.",
    socials: ALL_SOCIALS,
  },
  {
    name: "Marco Kelly",
    role: "Customer Success",
    bio: "Lead CX at GlobalBank. Former Warpspeed and Eightball.",
    socials: ALL_SOCIALS,
  },
]

const ARROW =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary text-fg-quaternary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring tablet:size-14 [&>svg]:size-5 tablet:[&>svg]:size-6"

type TeamCarouselProps = Omit<React.ComponentProps<"section">, "children"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  members?: TeamMember[]
}

export function TeamCarousel({
  title = "We’re a fast-growing team",
  description = "We’re always on the lookout for passionate, dynamic, and talented individuals.",
  members = MEMBERS,
  className,
  ...props
}: TeamCarouselProps) {
  const id = React.useId()
  const headingId = `${id}-title`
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
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-carousel"
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl tablet:gap-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col gap-5xl desktop:flex-row desktop:items-start desktop:justify-between">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
            <h2
              id={headingId}
              className="text-display-md font-semibold text-primary"
            >
              {title}
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
            <Button
              size="xl"
              hierarchy="secondary"
              render={<a href="#about" />}
            >
              About us
            </Button>
            <Button size="xl" render={<a href="#careers" />}>
              Open positions
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5xl">
        <ul
          ref={trackRef}
          aria-label="Team members"
          className="-my-xs flex snap-x snap-mandatory scroll-ps-2xl [scrollbar-width:none] gap-4xl overflow-x-auto py-xs ps-2xl pe-2xl tablet:scroll-ps-3xl tablet:gap-5xl tablet:ps-3xl tablet:pe-3xl desktop:scroll-ps-[max(20px,calc((100%-1240px)/2))] desktop:ps-[max(20px,calc((100%-1240px)/2))] print:flex-wrap print:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {members.map((m) => (
            <li
              key={m.name}
              tabIndex={0}
              data-slot="team-carousel-member"
              className="flex w-[280px] shrink-0 snap-start flex-col gap-2xl outline-none focus-visible:shadow-focus-ring print:break-inside-avoid"
            >
              <div
                aria-hidden="true"
                className="aspect-square w-full bg-tertiary"
              />
              <div className="flex flex-col gap-md">
                <div className="flex flex-col">
                  <h3 className="text-lg font-semibold text-primary">
                    {m.name}
                  </h3>
                  <p className="text-md text-brand-secondary">{m.role}</p>
                </div>
                <p className="text-md text-tertiary">{m.bio}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl print:hidden">
          <div className="flex gap-2xl tablet:gap-5xl">
            <button
              type="button"
              aria-label="Previous team members"
              className={ARROW}
              onClick={() => scroll(-1)}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              aria-label="Next team members"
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
