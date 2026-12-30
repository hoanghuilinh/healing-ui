"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { smoothScroll } from "@/registry/healing/lib/media-query"
import { isRtl } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block team-12 (Figma Team section 1497:249247, type image-glass-04): đầu trang chữ trái (tiêu đề Display md, mobile Display sm, mô tả Text xl,
// mobile lg; không dòng phụ), bên phải hai nút xl "Read our principles", "We’re hiring!". Cách 64 (mobile 48) là dải thẻ cuộn ngang 384x512
// (mobile 280x373) cách 32 (mobile 24), bắt đầu thẳng lề nội dung, tràn mép phải; dưới dải cách 32 hai nút mũi tên tròn 56 cách 32 (mobile 48
// cách 16) cuộn một thẻ. Thẻ focus được bằng Tab.
// Thẻ thành viên (Figma Team member image-glass-full-width): ảnh nền (ô bg-primary-solid, thay bằng ảnh thật), khung tên ở đáy: lớp chuyển tối,
// đệm trên 96 (mobile 64), sát mép; thẻ nền đen 60% viền trong trắng 30% mờ nền 24, không bo, đệm 20, đáy 24, cách 16:
// tên Text xl Semibold là liên kết có mũi tên chéo (Figma Heading and icon), chức danh Text md Semibold, giới thiệu Text md (mobile Text sm)
// cách 2; logo mạng xã hội 20 trắng cách 20. Chữ trắng.

type Social = "x" | "linkedin" | "dribbble"

type TeamMember = {
  name: string
  role: string
  bio: string
  href: string
  socials?: Partial<Record<Social, string>>
}

const ALL_SOCIALS = { x: "#", linkedin: "#", dribbble: "#" }

// Tiểu sử mẫu dùng tên công ty hư cấu (Figma ghi tên công ty thật).
const MEMBERS: TeamMember[] = [
  {
    name: "Alisa Hester",
    role: "Founder & CEO",
    bio: "Former co-founder of Hourglass. Early staff at Layers and Catalog.",
    href: "#alisa-hester",
    socials: ALL_SOCIALS,
  },
  {
    name: "Rich Wilson",
    role: "Engineering Manager",
    bio: "Lead engineering teams at Sisyphus, Quotient, and Capsule.",
    href: "#rich-wilson",
    socials: ALL_SOCIALS,
  },
  {
    name: "Annie Stanley",
    role: "Product Manager",
    bio: "Former PM for Layers, Warpspeed, Railspeed, and Quixotic.",
    href: "#annie-stanley",
    socials: ALL_SOCIALS,
  },
  {
    name: "Johnny Bell",
    role: "Frontend Developer",
    bio: "Former frontend dev for Catalog, GlobalBank, and Railspeed.",
    href: "#johnny-bell",
    socials: ALL_SOCIALS,
  },
  {
    name: "Mia Ward",
    role: "Backend Developer",
    bio: "Lead backend dev at Quotient. Former Capsule and Goodwell.",
    href: "#mia-ward",
    socials: ALL_SOCIALS,
  },
  {
    name: "Archie Young",
    role: "Product Designer",
    bio: "Founding design team at Layers. Former Ikigai Labs and Hourglass.",
    href: "#archie-young",
    socials: ALL_SOCIALS,
  },
]

const LINKEDIN =
  "M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5562 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2937 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516V20.4516Z"

const SOCIAL_LABEL: Record<Social, string> = {
  x: "X",
  linkedin: "LinkedIn",
  dribbble: "Dribbble",
}

function SocialIcon({ social }: { social: Social }) {
  if (social === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="size-5 shrink-0"
      >
        <path d={LINKEDIN} fill="currentColor" />
      </svg>
    )
  }
  return <SocialLogo social={social} variant="mono" className="size-5" />
}

function SocialLinks({ member }: { member: TeamMember }) {
  if (!member.socials) return null
  return (
    <ul
      aria-label={`${member.name} social links`}
      className="flex items-center gap-3xl"
    >
      {(Object.keys(member.socials) as Social[]).map((s) => (
        <li key={s} className="flex">
          <a
            href={member.socials![s]}
            aria-label={`${member.name} on ${SOCIAL_LABEL[s]}`}
            className="rounded-xs text-white outline-none hover:opacity-80 focus-visible:shadow-focus-ring-inverse"
          >
            <SocialIcon social={s} />
          </a>
        </li>
      ))}
    </ul>
  )
}

const ARROW =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary text-fg-quaternary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring tablet:size-14 [&>svg]:size-5 tablet:[&>svg]:size-6"

type TeamGlassCarouselProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  title?: React.ReactNode
  description?: React.ReactNode
  members?: TeamMember[]
}

export function TeamGlassCarousel({
  title = "We’re a fast-growing team",
  description = "We’re always on the lookout for passionate, dynamic, and talented individuals.",
  members = MEMBERS,
  className,
  ...props
}: TeamGlassCarouselProps) {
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
      data-slot="team-glass-carousel"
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
              render={<a href="#principles" />}
            >
              Read our principles
            </Button>
            <Button size="xl" render={<a href="#careers" />}>
              We’re hiring!
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5xl">
        <ul
          ref={trackRef}
          aria-label="Team members"
          className="flex snap-x snap-mandatory scroll-ps-2xl [scrollbar-width:none] gap-4xl overflow-x-auto ps-2xl pe-2xl tablet:scroll-ps-3xl tablet:gap-5xl tablet:ps-3xl tablet:pe-3xl desktop:scroll-ps-[max(20px,calc((100%-1240px)/2))] desktop:ps-[max(20px,calc((100%-1240px)/2))] print:flex-wrap print:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {members.map((m) => (
            <li
              key={m.name}
              data-slot="team-glass-carousel-member"
              className="relative flex min-h-[373px] w-[280px] shrink-0 snap-start flex-col justify-end overflow-hidden tablet:min-h-[512px] tablet:w-[384px] print:break-inside-avoid"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-primary-solid"
              />
              <div
                data-theme="dark"
                className="relative bg-(image:--gradient-overlay-shade) pt-8xl tablet:pt-10xl"
              >
                <div className="flex flex-col gap-2xl bg-overlay-control px-3xl pt-3xl pb-4xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset">
                  <div className="flex flex-col gap-md">
                    <h3 className="text-xl font-semibold">
                      <a
                        href={m.href}
                        className="flex items-start justify-between gap-2xl rounded-xs outline-none focus-visible:shadow-focus-ring-inverse"
                      >
                        {m.name}
                        <ArrowUpRightIcon
                          aria-hidden="true"
                          className="mt-xs size-6 shrink-0 tablet:mt-sm rtl:-scale-x-100"
                        />
                      </a>
                    </h3>
                    <p className="flex flex-col gap-xxs">
                      <span className="text-md font-semibold">{m.role}</span>
                      <span className="text-sm tablet:text-md">{m.bio}</span>
                    </p>
                  </div>
                  <SocialLinks member={m} />
                </div>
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
