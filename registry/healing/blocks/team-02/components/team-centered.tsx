import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

// Block team-02 (Figma Team section 1497:249247, type simple-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Đầu trang căn giữa rộng 768: dòng phụ Text md Semibold màu brand (mobile Text sm) cách 12 tiêu đề Display md (mobile Display sm),
// mô tả Text xl (mobile lg) cách 20 (mobile 16). Cách 64 (mobile 48) là lưới thành viên 4 cột cách 32 ngang, 48 dọc (tablet 2 cột,
// mobile 1 cột). Thành viên (Figma Team member simple-center-aligned): Avatar rounded 96 (mobile 80) cách 20 (mobile 16) tên Text lg
// Semibold và chức danh Text md màu brand, căn giữa. Avatar chữ viết tắt thay ảnh. Mô tả Figma có gạch ngang dài, code dùng dấu hai chấm.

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

type TeamCenteredProps = Omit<React.ComponentProps<"section">, "children"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  members?: TeamMember[]
}

export function TeamCentered({
  subheading = "We’re hiring!",
  title = "Meet our team",
  description = "Our philosophy is simple: hire a team of diverse, passionate people and foster a culture that empowers you to do your best work.",
  members = MEMBERS,
  className,
  ...props
}: TeamCenteredProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-centered"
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
        </div>
        <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-4">
          {members.map((m) => (
            <li
              key={m.name}
              className="flex flex-col items-center gap-2xl text-center tablet:gap-3xl print:break-inside-avoid"
            >
              <Avatar
                size="3xl"
                shape="rounded"
                className="size-20 tablet:size-24"
              >
                <AvatarFallback>{m.initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold text-primary">{m.name}</h3>
                <p className="text-md text-brand-secondary">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
