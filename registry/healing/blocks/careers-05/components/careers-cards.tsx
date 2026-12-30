"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import ClockIcon from "@healing-icons/react/outline/clock"
import GlobeIcon from "@healing-icons/react/outline/globe"
import LocationIcon from "@healing-icons/react/outline/location"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block careers-05 đến 08 (Figma Careers section 1507:252424, type card-01 đến card-04): tin tuyển dụng dạng thẻ (Job post
// card-01, card-02): viền border-secondary bo 16, đệm 24, các phần cách 20; thẻ cách 24 (mobile 16).
// card-01: nhóm phòng ban Text sm Semibold màu brand trên tên, Badge outline-pill md có chấm, link "View job" (mũi tên chéo) bên
// phải (mobile ẩn link, phòng ban và Badge cùng hàng trên tên); địa điểm, hình thức. Cả thẻ bấm được qua link ở tên.
// card-02: tên, Badge modern md có chấm (phòng ban) và Badge cờ (địa điểm) bên phải; mobile hai Badge xuống dưới tên; hình
// thức và mức lương.
// card-01 (careers-05): đầu trang giữa, Tabs track lg lọc theo phòng ban (mobile là Select lg rộng đầy), danh sách 768 giữa.
// card-02 (careers-06): chữ trái 588, bên phải ô lọc địa điểm "Filter by location" và Select 240 (mobile Select rộng đầy).
// card-03 (careers-07): đầu trang giữa có Badge outline-pill lg brand, ảnh 1240 x 560 (mobile 240), nhóm theo phòng ban 768
// giữa trang (tiêu đề Text xl Semibold, mobile lg), nhóm cách 64 (mobile 32).
// card-04 (careers-08): đầu trang trái, ô lọc "Location:" bên phải; mỗi nhóm có vạch trên, cách 48, cột chữ 320 và danh sách 768
// cách 64; ảnh 1240 x 720 cuối section (mobile 240). Mobile bỏ vạch.
// Ảnh là ô nền (bg-tertiary), thay bằng ảnh thật. Figma đặt cờ quốc gia trong Badge; code dùng GlobeIcon.
// Bộ lọc chạy thật: Tabs, Select đổi danh sách hiện ra.
// Figma: mô tả có dấu gạch ngang dài (code dùng dấu hai chấm); "Backend Beveloper" (code sửa "Backend Developer"); lương lúc
// "80k" lúc "$80k" (code dùng "$80k - $100k"); tab "Software Engineering" khác phòng ban "Software Development" (code dùng
// "Software Development").

export type CareersCardsType = "card-01" | "card-02" | "card-03" | "card-04"

type Department = {
  name: string
  short: string
  color: BadgeColor
  blurb: string
}

const DEPARTMENTS: Department[] = [
  {
    name: "Design",
    short: "Design",
    color: "blue",
    blurb: "Open positions in our design team.",
  },
  {
    name: "Software Development",
    short: "Software",
    color: "pink",
    blurb: "Open positions in our software team.",
  },
  {
    name: "Customer Success",
    short: "CX",
    color: "success",
    blurb: "Open positions in our CX team.",
  },
  {
    name: "Sales",
    short: "Sales",
    color: "indigo",
    blurb: "Open positions in our sales team.",
  },
  {
    name: "Marketing",
    short: "Marketing",
    color: "orange",
    blurb: "Open positions in our marketing team.",
  },
]

type Job = {
  title: string
  department: string
  description: string
  location: string
  /** Địa điểm ngắn (Badge mobile). */
  locationShort: string
  remote: boolean
  salary: string
  href: string
}

const MELBOURNE = {
  location: "Melbourne, Australia",
  locationShort: "Melbourne, AU",
}

/** Tin card-01 (5 phòng ban, làm từ xa). */
const OPEN_ROLES: Job[] = [
  {
    title: "Product Designer",
    department: "Design",
    description:
      "We’re looking for a mid-level product designer to join our team.",
  },
  {
    title: "Engineering Manager",
    department: "Software Development",
    description: "We’re looking for an engineering manager to join our team.",
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    description:
      "We’re looking for a customer success manager to join our team.",
  },
  {
    title: "Account Executive",
    department: "Sales",
    description: "We’re looking for an account executive to join our team.",
  },
  {
    title: "SEO Marketing Manager",
    department: "Marketing",
    description: "We’re looking for an SEO marketing manager to join our team.",
  },
].map((job) => ({
  ...job,
  ...MELBOURNE,
  remote: true,
  salary: "$80k - $100k",
  href: `#${job.title.toLowerCase().replace(/\s+/g, "-")}`,
}))

/** Tin card-02 (theo nhóm, có địa điểm và lương). */
const TEAM_ROLES: Job[] = [
  {
    title: "Product Designer",
    department: "Design",
    description:
      "We’re looking for a mid-level product designer to join our team.",
  },
  {
    title: "UX Designer",
    department: "Design",
    description: "We’re looking for a mid-level UX designer to join our team.",
  },
  {
    title: "Engineering Manager",
    department: "Software Development",
    description:
      "We’re looking for an experienced engineering manager to join our team.",
  },
  {
    title: "Frontend Developer",
    department: "Software Development",
    description:
      "We’re looking for an experienced frontend developer to join our team.",
  },
  {
    title: "Backend Developer",
    department: "Software Development",
    description:
      "We’re looking for an experienced backend developer to join our team.",
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    description:
      "We’re looking for a customer success manager to join our team.",
  },
].map((job) => ({
  ...job,
  ...MELBOURNE,
  remote: false,
  salary: "$80k - $100k",
  href: `#${job.title.toLowerCase().replace(/\s+/g, "-")}`,
}))

const LOCATIONS = [
  { value: "worldwide", label: "Worldwide" },
  { value: "melbourne", label: "Melbourne, Australia" },
  { value: "remote", label: "Remote" },
]

function dept(name: string) {
  return DEPARTMENTS.find((d) => d.name === name) ?? DEPARTMENTS[0]!
}

function matchesLocation(job: Job, location: string) {
  if (location === "worldwide") return true
  if (location === "remote") return job.remote
  return job.location.toLowerCase().startsWith(location)
}

const CARD =
  "group/job relative flex flex-col gap-3xl rounded-2xl bg-primary p-4xl inset-ring-1 inset-ring-(--color-border-secondary) has-[a:hover]:bg-primary-hover print:break-inside-avoid"

const TITLE_LINK =
  "rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"

function Detail({
  icon,
  children,
}: {
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <li className="flex items-center gap-sm [&>svg]:size-5 [&>svg]:text-fg-quaternary">
      {icon}
      {children}
    </li>
  )
}

/** Job post card-01: phòng ban, tên, Badge outline-pill, View job; địa điểm, hình thức. */
function JobCardCategory({ job }: { job: Job }) {
  const d = dept(job.department)
  const badge = (
    <Badge type="outline-pill" size="md" color={d.color} dot>
      {d.short}
    </Badge>
  )
  return (
    <li className={CARD}>
      <div className="flex flex-col gap-md">
        <div className="flex items-start justify-between gap-2xl">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-md tablet:block">
              <p className="text-sm font-semibold text-brand-secondary">
                {d.name}
              </p>
              <span className="flex tablet:hidden">{badge}</span>
            </div>
            <div className="flex min-h-7 items-center gap-md">
              <h3 className="text-md font-semibold text-primary">
                <a href={job.href} className={TITLE_LINK}>
                  {job.title}
                </a>
              </h3>
              <span className="hidden tablet:flex">{badge}</span>
            </div>
          </div>
          {/* Hình link "View job": cả thẻ đã là link ở tên, phần này chỉ để nhìn. */}
          <span
            aria-hidden
            className="hidden shrink-0 items-center gap-xs text-sm font-semibold text-brand-secondary underline underline-offset-2 tablet:flex"
          >
            View job
            <ArrowUpRightIcon className="size-5 rtl:-scale-x-100" />
          </span>
        </div>
        <p className="text-md text-tertiary">{job.description}</p>
      </div>
      <ul className="flex flex-wrap items-center gap-2xl text-sm font-semibold text-tertiary">
        <Detail icon={<LocationIcon aria-hidden />}>Remote</Detail>
        <Detail icon={<ClockIcon aria-hidden />}>Full-time</Detail>
      </ul>
    </li>
  )
}

/** Job post card-02: tên và Badge phòng ban, Badge địa điểm bên phải; hình thức, lương. */
function JobCardLocation({ job }: { job: Job }) {
  const d = dept(job.department)
  return (
    <li className={CARD}>
      <div className="flex flex-col gap-md">
        <div className="flex flex-col gap-md tablet:flex-row tablet:flex-wrap tablet:items-center tablet:justify-between">
          <div className="flex items-center gap-md">
            <h3 className="text-md font-semibold text-primary">
              <a href={job.href} className={TITLE_LINK}>
                {job.title}
              </a>
            </h3>
            <span className="hidden tablet:flex">
              <Badge type="modern" size="md" color={d.color} dot>
                {d.short === "CX" ? d.name : d.short}
              </Badge>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-md">
            <Badge type="modern" size="md" flag={<GlobeIcon />}>
              <span className="tablet:hidden">{job.locationShort}</span>
              <span className="hidden tablet:inline">{job.location}</span>
            </Badge>
            <span className="flex tablet:hidden">
              <Badge type="modern" size="md" color={d.color} dot>
                {d.short === "CX" ? d.name : d.short}
              </Badge>
            </span>
          </div>
        </div>
        <p className="text-md text-tertiary">{job.description}</p>
      </div>
      <ul className="flex flex-wrap items-center gap-2xl text-sm font-semibold text-tertiary">
        <Detail icon={<ClockIcon aria-hidden />}>Full-time</Detail>
        <Detail icon={<CircleDollarIcon aria-hidden />}>{job.salary}</Detail>
      </ul>
    </li>
  )
}

function JobList({
  jobs,
  variant,
  className,
}: {
  jobs: Job[]
  variant: "category" | "location"
  className?: string
}) {
  if (jobs.length === 0) {
    return (
      <p className={cn("text-md text-tertiary", className)}>
        No open positions here right now.
      </p>
    )
  }
  return (
    <ul className={cn("flex flex-col gap-2xl tablet:gap-4xl", className)}>
      {jobs.map((job) =>
        variant === "category" ? (
          <JobCardCategory key={job.href} job={job} />
        ) : (
          <JobCardLocation key={job.href} job={job} />
        )
      )}
    </ul>
  )
}

/** Select lg có icon địa điểm (Figma Select icon-leading). */
function LocationSelect({
  value,
  onChange,
  className,
}: {
  value: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <Select
      size="lg"
      items={LOCATIONS}
      value={value}
      onValueChange={(v) => v && onChange(String(v))}
    >
      <SelectTrigger aria-label="Location" className={className}>
        <SelectValue>
          {(v: string) => (
            <span className="flex items-center gap-md">
              <LocationIcon aria-hidden className="size-5 text-fg-quaternary" />
              {LOCATIONS.find((l) => l.value === v)?.label}
            </span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {LOCATIONS.map((l) => (
          <SelectItem key={l.value} value={l.value}>
            {l.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Header({
  id,
  badge,
  subheading,
  title,
  description,
  center,
  className,
}: {
  id: string
  badge?: string
  subheading?: string
  title: string
  description: string
  center?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl",
        center && "mx-auto items-center text-center",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-col",
          badge ? "items-center gap-xl tablet:gap-2xl" : "gap-xl"
        )}
      >
        {badge ? (
          <Badge type="outline-pill" size="lg" color="brand">
            {badge}
          </Badge>
        ) : null}
        {subheading ? (
          <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
            {subheading}
          </p>
        ) : null}
        <h2 id={id} className="text-display-md font-semibold text-primary">
          {title}
        </h2>
      </div>
      <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
    </div>
  )
}

const PHILOSOPHY =
  "Our philosophy is simple: hire a team of diverse, passionate people and foster a culture that empowers you to do your best work."
const REMOTE = "We’re a 100% remote team spread all across the world. Join us!"

/** card-01: Tabs lọc theo phòng ban. */
function CardOne({ id }: { id: string }) {
  const [department, setDepartment] = React.useState("all")
  const options = [
    { value: "all", label: "View all" },
    ...DEPARTMENTS.map((d) => ({ value: d.name, label: d.name })),
  ]
  const jobs = OPEN_ROLES.filter(
    (job) => department === "all" || job.department === department
  )
  return (
    <>
      <Header id={id} title="Open positions" description={REMOTE} center />
      <div className="flex flex-col gap-5xl tablet:gap-8xl">
        <Tabs
          value={department}
          onValueChange={(v) => setDepartment(String(v))}
          className="items-center"
        >
          <Select
            size="lg"
            items={options}
            value={department}
            onValueChange={(v) => v && setDepartment(String(v))}
          >
            <SelectTrigger aria-label="Department" className="tablet:hidden">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <TabsList
            type="track"
            size="lg"
            aria-label="Department"
            className="hidden w-fit self-center tablet:flex"
          >
            {options.map((o) => (
              <TabsTrigger key={o.value} value={o.value}>
                {o.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <JobList
          jobs={jobs}
          variant="category"
          className="mx-auto w-full max-w-[768px]"
        />
      </div>
    </>
  )
}

/** card-02: chữ trái, lọc địa điểm và danh sách phải. */
function CardTwo({ id }: { id: string }) {
  const [location, setLocation] = React.useState("worldwide")
  const jobs = OPEN_ROLES.filter((job) => matchesLocation(job, location))
  return (
    <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
      <Header
        id={id}
        subheading="We’re hiring!"
        title="Join our team"
        description={PHILOSOPHY}
        className="desktop:min-w-0 desktop:flex-1"
      />
      <div className="flex flex-col gap-5xl tablet:gap-4xl desktop:min-w-0 desktop:flex-1">
        <div className="flex items-center justify-end gap-2xl">
          <span className="hidden text-md font-medium text-tertiary tablet:inline">
            Filter by location
          </span>
          <LocationSelect
            value={location}
            onChange={setLocation}
            className="tablet:w-60"
          />
        </div>
        <JobList jobs={jobs} variant="category" />
      </div>
    </div>
  )
}

/** Nhóm theo phòng ban (card-03, card-04). */
function groups(location: string) {
  return DEPARTMENTS.map((d) => ({
    department: d,
    jobs: TEAM_ROLES.filter(
      (job) => job.department === d.name && matchesLocation(job, location)
    ),
  })).filter((g) => g.jobs.length > 0)
}

/** card-03: đầu trang giữa có Badge, ảnh, các nhóm 768 giữa trang. */
function CardThree({ id }: { id: string }) {
  return (
    <>
      <Header
        id={id}
        badge="Careers"
        title="We’re looking for talented people"
        description={REMOTE}
        center
      />
      <div
        aria-hidden
        className="-mx-2xl h-60 bg-tertiary tablet:mx-0 desktop:h-[560px]"
      />
      <div className="flex flex-col gap-5xl tablet:gap-8xl">
        {groups("worldwide").map(({ department, jobs }) => (
          <section
            key={department.name}
            aria-labelledby={`${id}-${department.short}`}
            className="mx-auto flex w-full max-w-[768px] flex-col gap-3xl"
          >
            <h3
              id={`${id}-${department.short}`}
              className="text-lg font-semibold text-primary tablet:text-xl"
            >
              {department.name}
            </h3>
            <JobList jobs={jobs} variant="location" />
          </section>
        ))}
      </div>
    </>
  )
}

/** card-04: đầu trang trái có lọc địa điểm, nhóm có cột chữ 320, ảnh cuối. */
function CardFour({ id }: { id: string }) {
  const [location, setLocation] = React.useState("worldwide")
  const list = groups(location)
  return (
    <>
      <div className="flex flex-col gap-7xl tablet:flex-row tablet:items-start tablet:justify-between tablet:gap-5xl">
        <Header
          id={id}
          title="Start doing work that matters"
          description={PHILOSOPHY}
        />
        <div className="flex items-center gap-2xl">
          <span className="hidden text-md font-medium text-tertiary tablet:inline">
            Location:
          </span>
          <LocationSelect
            value={location}
            onChange={setLocation}
            className="tablet:w-60"
          />
        </div>
      </div>
      <div className="-mt-2xl flex flex-col gap-5xl tablet:mt-0 tablet:gap-8xl">
        {list.length === 0 ? (
          <p className="text-md text-tertiary">
            No open positions here right now.
          </p>
        ) : null}
        {list.map(({ department, jobs }) => (
          <section
            key={department.name}
            aria-labelledby={`${id}-${department.short}`}
            className="flex flex-col gap-3xl tablet:gap-7xl tablet:border-t tablet:border-secondary tablet:pt-7xl desktop:flex-row desktop:justify-between desktop:gap-8xl"
          >
            <div className="flex flex-col gap-xs tablet:gap-md desktop:w-[320px] desktop:shrink-0">
              <h3
                id={`${id}-${department.short}`}
                className="text-lg font-semibold text-primary tablet:text-xl"
              >
                {department.name}
              </h3>
              <p className="text-md text-tertiary">{department.blurb}</p>
            </div>
            <JobList
              jobs={jobs}
              variant="location"
              className="desktop:max-w-[768px] desktop:min-w-0 desktop:flex-1"
            />
          </section>
        ))}
      </div>
      <div
        aria-hidden
        className="-mx-2xl h-60 bg-tertiary tablet:mx-0 desktop:h-[720px] desktop:print:h-[560px]"
      />
    </>
  )
}

type CareersCardsProps = React.ComponentProps<"section"> & {
  type?: CareersCardsType
}

export function CareersCards({
  type = "card-01",
  className,
  ...props
}: CareersCardsProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  const Body = {
    "card-01": CardOne,
    "card-02": CardTwo,
    "card-03": CardThree,
    "card-04": CardFour,
  }[type]
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="careers-cards"
      data-type={type}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <Body id={headingId} />
      </div>
    </section>
  )
}
