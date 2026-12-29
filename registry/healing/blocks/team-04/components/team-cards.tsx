import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { SocialLogo } from "@/registry/healing/ui/social-button"
// Block team-04 (Figma Team section 1497:249247, type simple-04): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Đầu trang căn giữa rộng 768 (dòng phụ, tiêu đề Display md, mobile Display sm, mô tả Text xl, mobile lg), cách 32 hai nút xl
// "About us" (secondary) và "Open positions" (primary); mobile xếp dọc full rộng, nút chính lên trên. Cách 64 (mobile 48) là lưới thẻ
// 4 cột cách 32 (tablet 2 cột, mobile 1 cột cách 24). Thẻ nền bg-secondary đệm 24, không bo; thành viên căn giữa (Figma Team member
// simple-center-aligned bản desktop ở mọi màn hình): Avatar rounded 96 cách 20 phần chữ (tên, chức danh màu brand, giới thiệu cách 8),
// logo mạng xã hội cách 16. Avatar chữ viết tắt thay ảnh. Mô tả Figma có gạch ngang dài, code dùng dấu hai chấm.

type Social = "x" | "linkedin" | "dribbble"

type TeamMember = {
  name: string
  role: string
  bio: string
  initials: string
  socials?: Partial<Record<Social, string>>
}

const ALL_SOCIALS = { x: "#", linkedin: "#", dribbble: "#" }

// Tiểu sử mẫu dùng tên công ty hư cấu (Figma ghi tên công ty thật).
const MEMBERS: TeamMember[] = [
  {
    name: "Amélie Laurent",
    role: "Founder & CEO",
    bio: "Former co-founder of Hourglass. Early staff at Layers and Catalog.",
    initials: "AL",
    socials: ALL_SOCIALS,
  },
  {
    name: "Nikolas Gibbons",
    role: "Engineering Manager",
    bio: "Lead engineering teams at Sisyphus, Quotient, and Capsule.",
    initials: "NG",
    socials: ALL_SOCIALS,
  },
  {
    name: "Sienna Hewitt",
    role: "Product Manager",
    bio: "Former PM for Layers, Warpspeed, and Command+R.",
    initials: "SH",
    socials: ALL_SOCIALS,
  },
  {
    name: "Lily-Rose Chedjou",
    role: "Frontend Developer",
    bio: "Former frontend dev for Catalog, GlobalBank, and Railspeed.",
    initials: "LC",
    socials: ALL_SOCIALS,
  },
  {
    name: "Zahra Christensen",
    role: "Backend Developer",
    bio: "Lead backend dev at Quotient. Former Capsule and Goodwell.",
    initials: "ZC",
    socials: ALL_SOCIALS,
  },
  {
    name: "Caitlyn King",
    role: "Product Designer",
    bio: "Founding design team at Layers. Former Ikigai Labs and Hourglass.",
    initials: "CK",
    socials: ALL_SOCIALS,
  },
  {
    name: "Zaid Schwartz",
    role: "UX Researcher",
    bio: "Lead user research for Sisyphus. Contractor for Catalog and Quixotic.",
    initials: "ZS",
    socials: ALL_SOCIALS,
  },
  {
    name: "Marco Kelly",
    role: "Customer Success",
    bio: "Lead CX at GlobalBank. Former Warpspeed and Eightball.",
    initials: "MK",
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
      className={cn("flex items-center gap-2xl", className)}
    >
      {(Object.keys(member.socials) as Social[]).map((s) => (
        <li key={s} className="flex">
          <a
            href={member.socials![s]}
            aria-label={`${member.name} on ${SOCIAL_LABEL[s]}`}
            className="rounded-xs text-fg-quaternary outline-none hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring-shadow-xs"
          >
            <SocialIcon social={s} />
          </a>
        </li>
      ))}
    </ul>
  )
}

type TeamCardsProps = Omit<React.ComponentProps<"section">, "children"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  members?: TeamMember[]
}

export function TeamCards({
  subheading = "We’re hiring!",
  title = "Meet our team",
  description = "Our philosophy is simple: hire a team of diverse, passionate people and foster a culture that empowers you to do your best work.",
  members = MEMBERS,
  className,
  ...props
}: TeamCardsProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-cards"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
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
              render={<a href="#about" />}
            >
              About us
            </Button>
            <Button size="xl" render={<a href="#careers" />}>
              Open positions
            </Button>
          </div>
        </div>
        <ul className="grid grid-cols-1 gap-4xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-4">
          {members.map((m) => (
            <li
              key={m.name}
              className="flex flex-col items-center gap-3xl bg-secondary p-4xl text-center forced-edge print:break-inside-avoid"
            >
              <Avatar size="3xl" shape="rounded" className="size-24">
                <AvatarFallback>{m.initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-center gap-2xl">
                <div className="flex flex-col gap-md">
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-primary">
                      {m.name}
                    </h3>
                    <p className="text-md text-brand-secondary">{m.role}</p>
                  </div>
                  <p className="text-md text-tertiary">{m.bio}</p>
                </div>
                <SocialLinks member={m} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
