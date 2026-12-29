import * as React from "react"
import ClockIcon from "@healing-icons/react/outline/clock"
import LocationIcon from "@healing-icons/react/outline/location"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"

// Block careers-01 (Figma Careers section 1507:252424, type simple-03): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16),
// hai khối cách 64 (mobile 48). Đầu trang chữ trái tối đa 768 (Display md Semibold 36, mobile 30; mô tả Text xl, mobile lg).
// Vị trí (Figma Job post simple): viền trên 1 border-secondary (bóng inset, như nét viền bên trong của Figma), đệm trên 24;
// tên Text md Semibold và Badge outline-pill md có chấm cách 8 (mobile xếp dọc); mô tả Text md cách 8; địa điểm và hình thức
// Text sm Semibold, icon 20 fg-quaternary cách 6, hai mục cách 16, cách phần chữ 20. Lưới 2 cột cách 64 ngang, 48 dọc; mobile
// 1 cột cách 32. Tên là link phủ cả mục (một điểm dừng Tab, vòng focus phủ mục).
// theme brand (Figma): nền bg-brand-section, viền border-brand-alt, chữ on-brand, không có Badge.
// Block careers-02, 03, 04 (type simple-01, simple-02, simple-04): danh sách một cột (vị trí cách 32).
// simple-01: đầu trang giữa không có tiêu đề nhỏ, danh sách 768 giữa trang (5 vị trí).
// simple-02: hai cột 588 cách 64: chữ trái, danh sách phải (5 vị trí); mobile xếp dọc.
// simple-04: đầu trang trái; dưới là danh sách 588 (4 vị trí) và ảnh 588 x 624 cách 64, canh giữa theo chiều dọc; mobile ảnh
// 240 cao nằm dưới danh sách. Ảnh là ô nền (bg-tertiary), thay bằng ảnh thật.
// Figma có dấu gạch ngang dài trong mô tả ("simple" và "hire"): code dùng dấu hai chấm.

type Job = {
  title: string
  department: string
  color: BadgeColor
  description: string
  location: string
  type: string
  href: string
}

const JOBS: Job[] = [
  {
    title: "Product Designer",
    department: "Design",
    color: "blue",
    description:
      "We’re looking for a mid-level product designer to join our team.",
    location: "Remote",
    type: "Full-time",
    href: "#product-designer",
  },
  {
    title: "Engineering Manager",
    department: "Software Development",
    color: "pink",
    description:
      "We’re looking for an experienced engineering manager to join our team.",
    location: "Remote",
    type: "Full-time",
    href: "#engineering-manager",
  },
  {
    title: "Customer Success Manager",
    department: "Careers",
    color: "success",
    description:
      "We’re looking for a customer success manager to join our team.",
    location: "Remote",
    type: "Full-time",
    href: "#customer-success-manager",
  },
  {
    title: "Account Executive",
    department: "Sales",
    color: "indigo",
    description: "We’re looking for an account executive to join our team.",
    location: "Remote",
    type: "Full-time",
    href: "#account-executive",
  },
  {
    title: "SEO Marketing Manager",
    department: "Marketing",
    color: "orange",
    description:
      "We’re looking for an experienced SEO marketing manager to join our team.",
    location: "Remote",
    type: "Full-time",
    href: "#seo-marketing-manager",
  },
  {
    title: "UX Researcher",
    department: "Design",
    color: "blue",
    description: "We’re looking for a senior user researcher to join our team.",
    location: "Remote",
    type: "Full-time",
    href: "#ux-researcher",
  },
]

export type CareersSectionType =
  "simple-01" | "simple-02" | "simple-03" | "simple-04"

const PHILOSOPHY =
  "Our philosophy is simple: hire a team of diverse, passionate people and foster a culture that empowers you to do your best work."

const DEFAULTS: Record<
  CareersSectionType,
  {
    subheading: React.ReactNode
    title: React.ReactNode
    description: React.ReactNode
    count: number
  }
> = {
  "simple-01": {
    subheading: null,
    title: "Open positions",
    description:
      "We’re a 100% remote team spread all across the world. Join us!",
    count: 5,
  },
  "simple-02": {
    subheading: "We’re hiring!",
    title: "Join our team",
    description: PHILOSOPHY,
    count: 5,
  },
  "simple-03": {
    subheading: "Open positions",
    title: "We’re looking for talented people",
    description:
      "We’re a 100% remote team spread all across the world. Join us!",
    count: 6,
  },
  "simple-04": {
    subheading: "We’re hiring!",
    title: "Start doing work that matters",
    description: PHILOSOPHY,
    count: 4,
  },
}

type CareersSectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  type?: CareersSectionType
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  jobs?: Job[]
}

export function CareersSection({
  type = "simple-03",
  theme = "default",
  subheading = DEFAULTS[type].subheading,
  title = DEFAULTS[type].title,
  description = DEFAULTS[type].description,
  jobs = JOBS.slice(0, DEFAULTS[type].count),
  className,
  ...props
}: CareersSectionProps) {
  const brand = theme === "brand"
  const center = type === "simple-01"
  const single = type !== "simple-03"
  const id = React.useId()
  const headingId = `${id}-title`
  const muted = brand ? "text-tertiary-on-brand" : "text-tertiary"
  const header = (
    <div
      className={cn(
        "flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl",
        center && "mx-auto text-center",
        type === "simple-02" && "desktop:min-w-0 desktop:flex-1"
      )}
    >
      <div className="flex flex-col gap-xl">
        {subheading ? (
          <p
            className={cn(
              "text-sm font-semibold tablet:text-md",
              brand ? "text-secondary-on-brand" : "text-brand-secondary"
            )}
          >
            {subheading}
          </p>
        ) : null}
        <h2
          id={headingId}
          className={cn(
            "text-display-md font-semibold",
            brand ? "text-primary-on-brand" : "text-primary"
          )}
        >
          {title}
        </h2>
      </div>
      <p className={cn("text-lg tablet:text-xl", muted)}>{description}</p>
    </div>
  )
  const list = (
    <ul
      className={cn(
        single
          ? "flex flex-col gap-5xl"
          : "grid grid-cols-1 gap-y-5xl tablet:grid-cols-2 tablet:gap-x-8xl tablet:gap-y-7xl",
        center && "mx-auto w-full max-w-[768px]",
        (type === "simple-02" || type === "simple-04") &&
          "desktop:min-w-0 desktop:flex-1"
      )}
    >
      {jobs.map((job) => (
        <li
          key={job.href}
          className={cn(
            "group/job relative flex flex-col gap-3xl pt-4xl print:break-inside-avoid",
            brand
              ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t"
          )}
        >
          <div className="flex flex-col gap-md">
            <div className="flex flex-col items-start gap-md tablet:flex-row tablet:flex-wrap tablet:items-center">
              <h3
                className={cn(
                  "text-md font-semibold",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                <a
                  href={job.href}
                  className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:after:shadow-focus-ring"
                >
                  {job.title}
                </a>
              </h3>
              {!brand && (
                <Badge type="outline-pill" size="md" color={job.color} dot>
                  {job.department}
                </Badge>
              )}
            </div>
            <p className={cn("text-md", muted)}>{job.description}</p>
          </div>
          <ul
            className={cn(
              "flex flex-wrap items-center gap-2xl text-sm font-semibold",
              muted
            )}
          >
            <li className="flex items-center gap-sm">
              <LocationIcon
                aria-hidden
                className={cn("size-5", !brand && "text-fg-quaternary")}
              />
              {job.location}
            </li>
            <li className="flex items-center gap-sm">
              <ClockIcon
                aria-hidden
                className={cn("size-5", !brand && "text-fg-quaternary")}
              />
              {job.type}
            </li>
          </ul>
        </li>
      ))}
    </ul>
  )
  const body =
    type === "simple-02" ? (
      <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
        {header}
        {list}
      </div>
    ) : type === "simple-04" ? (
      <>
        {header}
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl desktop:print:items-start">
          {list}
          <div
            aria-hidden
            className="h-60 w-full bg-tertiary desktop:h-[624px] desktop:min-w-0 desktop:flex-1 desktop:print:h-[560px]"
          />
        </div>
      </>
    ) : (
      <>
        {header}
        {list}
      </>
    )
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-theme={theme}
      data-slot="careers-section"
      className={cn(
        "py-8xl tablet:py-10xl desktop:print:py-7xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        {body}
      </div>
    </section>
  )
}
