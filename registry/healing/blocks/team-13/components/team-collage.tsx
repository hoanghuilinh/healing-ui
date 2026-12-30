import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block team-13 (Figma Team section 1497:249247, type image-collage-01): đầu trang căn giữa rộng 768 (dòng phụ, tiêu đề Display md,
// mobile Display sm, mô tả Text xl, mobile lg), cách 32 hai nút xl "Read our principles", "We’re hiring!" (mobile xếp dọc full rộng,
// nút chính lên trên). Cách 64 (mobile 48) là cụm ảnh: desktop lưới 3 cột sát nhau (Figma không có khe ngang), 5 hàng cao 360 cách 24;
// 3 thẻ lớn chiếm 2 hàng (Alisa và Amanda chiếm thêm 2 cột) hiện giới thiệu, 5 thẻ nhỏ ẩn giới thiệu. Dưới desktop thẻ 3:4 xếp lưới
// 1 cột cách 24 (tablet 2 cột cách 32), mọi thẻ hiện giới thiệu.
// Thẻ (Figma Team member image-glass-floating): ảnh nền (ô bg-primary-solid, thay bằng ảnh thật), khung tên kính mờ nổi ở đáy như team-09.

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
// area: ô trên lưới desktop 3 cột (hàng cao 360 cách 24); thẻ lớn chiếm 2 cột, 2 hàng và hiện giới thiệu, thẻ nhỏ ẩn giới thiệu.
const MEMBERS: (TeamMember & { area: string; large?: boolean })[] = [
  {
    name: "Alisa Hester",
    role: "Founder & CEO",
    bio: "Former co-founder of Hourglass. Early staff at Layers and Catalog.",
    href: "#alisa-hester",
    socials: ALL_SOCIALS,
    area: "desktop:col-span-2 desktop:col-start-1 desktop:row-span-2 desktop:row-start-1",
    large: true,
  },
  {
    name: "Amanda Carr",
    role: "UI Designer",
    bio: "Founding design team at Layers. Former Ikigai Labs and Hourglass.",
    href: "#amanda-carr",
    socials: ALL_SOCIALS,
    area: "desktop:col-span-2 desktop:col-start-2 desktop:row-span-2 desktop:row-start-4",
    large: true,
  },
  {
    name: "Rich Wilson",
    role: "Engineering Manager",
    bio: "Lead engineering teams at Sisyphus, Quotient, and Capsule.",
    href: "#rich-wilson",
    socials: ALL_SOCIALS,
    area: "desktop:col-start-3 desktop:row-start-1",
  },
  {
    name: "Annie Stanley",
    role: "Product Manager",
    bio: "Former PM for Layers, Warpspeed, Railspeed, and Quixotic.",
    href: "#annie-stanley",
    socials: ALL_SOCIALS,
    area: "desktop:col-start-3 desktop:row-start-2",
  },
  {
    name: "Johnny Bell",
    role: "Frontend Developer",
    bio: "Former frontend dev for Catalog, GlobalBank, and Railspeed.",
    href: "#johnny-bell",
    socials: ALL_SOCIALS,
    area: "desktop:col-start-1 desktop:row-span-2 desktop:row-start-3",
    large: true,
  },
  {
    name: "Mia Ward",
    role: "Backend Developer",
    bio: "Lead backend dev at Quotient. Former Capsule and Goodwell.",
    href: "#mia-ward",
    socials: ALL_SOCIALS,
    area: "desktop:col-start-2 desktop:row-start-3",
  },
  {
    name: "Mason Phillips",
    role: "UI Designer",
    bio: "Founding design team at Catalog. Former Quotient and Eightball.",
    href: "#mason-phillips",
    socials: ALL_SOCIALS,
    area: "desktop:col-start-1 desktop:row-start-5",
  },
  {
    name: "Archie Young",
    role: "Product Designer",
    bio: "Founding design team at Sisyphus. Former Layers and Goodwell.",
    href: "#archie-young",
    socials: ALL_SOCIALS,
    area: "desktop:col-start-3 desktop:row-start-3",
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

function SocialLinks({
  member,
  className,
}: {
  member: TeamMember
  className?: string
}) {
  if (!member.socials) return null
  return (
    <ul
      aria-label={`${member.name} social links`}
      className={cn("flex items-center gap-3xl", className)}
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

type TeamCollageProps = Omit<React.ComponentProps<"section">, "children"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  members?: (TeamMember & { area: string; large?: boolean })[]
}

export function TeamCollage({
  subheading = "Join our team",
  title = "We’re just getting started",
  description = "Our philosophy is simple: hire a team of diverse, passionate people and foster a culture that empowers you to do your best work.",
  members = MEMBERS,
  className,
  ...props
}: TeamCollageProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-collage"
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl tablet:gap-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col items-center gap-5xl text-center">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                {subheading}
              </p>
              <h2
                id={headingId}
                className="text-display-md font-semibold text-primary"
              >
                {title}
              </h2>
            </div>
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
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <ul className="grid grid-cols-1 gap-4xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-3 desktop:grid-rows-[repeat(5,minmax(360px,auto))] desktop:gap-4xl desktop:print:grid-rows-[repeat(5,minmax(340px,auto))]">
          {members.map((m) => (
            <li
              key={m.name}
              className={cn(
                "relative flex aspect-[3/4] flex-col justify-end overflow-clip desktop:aspect-auto print:break-inside-avoid",
                m.area
              )}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-primary-solid"
              />
              <div
                data-theme="dark"
                className="relative bg-(image:--gradient-overlay-shade) px-xl pt-8xl pb-xl tablet:px-2xl tablet:pt-10xl tablet:pb-2xl"
              >
                <div className="flex flex-col gap-2xl rounded-xl bg-overlay-control px-2xl pt-3xl pb-4xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset tablet:px-3xl">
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
                      <span
                        className={cn(
                          "text-sm tablet:text-md",
                          !m.large && "desktop:hidden"
                        )}
                      >
                        {m.bio}
                      </span>
                    </p>
                  </div>
                  <SocialLinks
                    member={m}
                    className={m.large ? undefined : "desktop:hidden"}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
