import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block team-06 (Figma Team section 1497:249247, type image-card-02): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Đầu trang chữ trái rộng 768 (dòng phụ, tiêu đề Display md, mobile Display sm, mô tả Text xl, mobile lg), bên phải hai nút xl
// "About us", "Open positions" (dưới desktop xếp dưới, cách 32; mobile xếp dọc full rộng, nút chính lên trên). Cách 64 (mobile 48) là
// lưới 4 cột cách 32 ngang, 48 dọc (tablet 2 cột, mobile 1 cột). Thành viên (Figma Team member image-top, không giới thiệu): ảnh vuông
// cách 16 tên Text lg Semibold và chức danh Text md màu brand. Ảnh là ô nền bg-tertiary; thay bằng ảnh thật.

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

type TeamImageGridProps = Omit<React.ComponentProps<"section">, "children"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  members?: TeamMember[]
}

export function TeamImageGrid({
  subheading = "Our team",
  title = "Some of the people you’ll be working with",
  description = "We’re a 100% remote team spread all across the world. Join us!",
  members = MEMBERS,
  className,
  ...props
}: TeamImageGridProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-image-grid"
      className={cn(
        "flex flex-col gap-7xl bg-primary py-8xl tablet:gap-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col gap-5xl desktop:flex-row desktop:items-start desktop:justify-between">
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
      </div>
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-7xl desktop:grid-cols-4">
          {members.map((m) => (
            <li
              key={m.name}
              className="flex flex-col gap-2xl print:break-inside-avoid"
            >
              <div
                aria-hidden="true"
                className="aspect-square w-full bg-tertiary"
              />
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
