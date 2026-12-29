import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { SocialLogo } from "@/registry/healing/ui/social-button"
// Block team-03 (Figma Team section 1497:249247, type simple-02): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Đầu trang chữ trái rộng 768 (dòng phụ, tiêu đề Display md, mobile Display sm, mô tả Text xl, mobile lg). Cách 64 (mobile 48) là lưới
// thành viên 4 cột cách 32 ngang, 48 dọc (tablet 2 cột, mobile 1 cột). Thành viên (Figma Team member simple-left-top): Avatar rounded
// 96 (mobile 80) ở trên, cách 20 (mobile 16) phần chữ: tên Text lg Semibold, chức danh Text md màu brand, giới thiệu Text md cách 8;
// logo mạng xã hội 20 xám cách 16 (X, LinkedIn, Dribbble), cách phần chữ 16. Avatar chữ viết tắt thay ảnh; LinkedIn vẽ tại block
// (Social button chưa có LinkedIn) như team-01.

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

type TeamGridProps = Omit<React.ComponentProps<"section">, "children"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  members?: TeamMember[]
}

export function TeamGrid({
  subheading = "Our team",
  title = "Some of the people you’ll be working with",
  description = "We’re a 100% remote team spread all across the world. Join us!",
  members = MEMBERS,
  className,
  ...props
}: TeamGridProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-grid"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex flex-col gap-5xl">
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
        </div>
        <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-4">
          {members.map((m) => (
            <li
              key={m.name}
              className="flex flex-col items-start gap-2xl tablet:gap-3xl print:break-inside-avoid"
            >
              <Avatar
                size="3xl"
                shape="rounded"
                className="size-20 tablet:size-24"
              >
                <AvatarFallback>{m.initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-2xl">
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
