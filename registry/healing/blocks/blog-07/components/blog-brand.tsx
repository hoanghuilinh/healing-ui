"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationDetails,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"

// Block blog-07 (Figma Blog page header 1398:3259, type simple-03): trang blog có đầu trang màu brand.
// Đầu trang nền bg-brand-section, chữ on-brand, chữ giữa; đệm trên 96 dưới 160 (mobile 64, 128); ô đăng ký email (Input lg cao
// 48, gợi ý surface on-brand, nút xl "Get started") rộng 448 cách chữ 48 (mobile 32, xếp dọc). Lưới bài kéo lên đè 96 (mobile 64).
// Thẻ bài (Figma Blog post card simple-03): ảnh tỉ lệ 3:2 bo 16 (mobile cao 240) cách nội dung 16; "Tác giả • ngày" Text sm
// Semibold brand cách tiêu đề 8; tiêu đề Text lg Semibold và mũi tên, tóm tắt Text md (cách 4); hàng tag Badge md outline-pill
// nhiều màu cách 24 (tag là chữ tĩnh, thẻ bấm được qua link ở tiêu đề).
// Lưới 3 cột cách 32, hàng cách 48 (tablet 2, mobile 1 cột, đủ bài như blog-02). Ảnh là ô nền bg-tertiary. Phân trang như blog-02.
// Khác Figma: mobile Figma đệm trên đầu trang 128 (các type khác 64); code dùng 64.

type Tag = { label: string; color: BadgeColor }

type BlogPost = {
  title: string
  excerpt: string
  href: string
  author: string
  date: string
  dateTime: string
  tags: Tag[]
}

const POSTS: BlogPost[] = [
  {
    title: "UX review presentations",
    excerpt: "How do you create compelling presentations that wow your colleagues and impress your managers?",
    href: "#ux-review-presentations",
    author: "Olivia Rhye",
    date: "20 Jan 2027",
    dateTime: "2027-01-20",
    tags: [{ label: "Design", color: "brand" }, { label: "Research", color: "indigo" }, { label: "Presentation", color: "pink" }],
  },
  {
    title: "Project planning 101",
    excerpt: "Boards help streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
    href: "#migrating-to-linear",
    author: "Phoenix Baker",
    date: "19 Jan 2027",
    dateTime: "2027-01-19",
    tags: [{ label: "Product", color: "sky" }, { label: "Tools", color: "pink" }, { label: "SaaS", color: "pink" }],
  },
  {
    title: "Building your API stack",
    excerpt: "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    href: "#building-your-api-stack",
    author: "Lana Steiner",
    date: "18 Jan 2027",
    dateTime: "2027-01-18",
    tags: [{ label: "Software Development", color: "success" }, { label: "Tools", color: "pink" }],
  },
  {
    title: "Leadership lessons from sports",
    excerpt: "Want to know the secrets of turning a struggling team into one that wins again and again?",
    href: "#bill-walsh-leadership-lessons",
    author: "Alec Whitten",
    date: "17 Jan 2027",
    dateTime: "2027-01-17",
    tags: [{ label: "Leadership", color: "brand" }, { label: "Management", color: "slate" }],
  },
  {
    title: "PM mental models",
    excerpt: "Mental models are simple expressions of complex processes or relationships.",
    href: "#pm-mental-models",
    author: "Demi Wilkinson",
    date: "16 Jan 2027",
    dateTime: "2027-01-16",
    tags: [{ label: "Product", color: "sky" }, { label: "Research", color: "indigo" }, { label: "Frameworks", color: "orange" }],
  },
  {
    title: "What is wireframing?",
    excerpt: "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
    href: "#what-is-wireframing",
    author: "Candice Wu",
    date: "15 Jan 2027",
    dateTime: "2027-01-15",
    tags: [{ label: "Design", color: "brand" }, { label: "Research", color: "indigo" }],
  },
  {
    title: "How collaboration makes us better designers",
    excerpt: "Collaboration can make our teams stronger, and our individual designs better.",
    href: "#collaboration-better-designers",
    author: "Natali Craig",
    date: "14 Jan 2027",
    dateTime: "2027-01-14",
    tags: [{ label: "Design", color: "brand" }, { label: "Research", color: "indigo" }],
  },
  {
    title: "Our top 10 Javascript frameworks to use",
    excerpt: "JavaScript frameworks make development easy with extensive features and functionalities.",
    href: "#top-javascript-frameworks",
    author: "Drew Cano",
    date: "13 Jan 2027",
    dateTime: "2027-01-13",
    tags: [{ label: "Software Development", color: "success" }, { label: "Tools", color: "pink" }, { label: "SaaS", color: "pink" }],
  },
  {
    title: "Podcast: Creating a better CX Community",
    excerpt: "Starting a community doesn’t need to be complicated, but how do you get started?",
    href: "#better-cx-community",
    author: "Orlando Diggs",
    date: "12 Jan 2027",
    dateTime: "2027-01-12",
    tags: [{ label: "Podcasts", color: "brand" }, { label: "Customer Success", color: "slate" }],
  },
]

const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div aria-hidden="true" className="h-[240px] w-full rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto" />
      <div className="flex flex-col gap-4xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">
            {post.author} • <time dateTime={post.dateTime}>{post.date}</time>
          </p>
          <div className="flex flex-col gap-xs">
            <h2 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
              <ArrowUpRightIcon aria-hidden="true" className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100" />
            </h2>
            <p className="line-clamp-2 text-md text-tertiary">{post.excerpt}</p>
          </div>
        </div>
        <ul aria-label="Tags" className="flex flex-wrap gap-md">
          {post.tags.map((t) => (
            <li key={t.label} className="flex max-w-full">
              <Badge type="outline-pill" size="md" color={t.color}>
                {t.label}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function EmailCapture() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <form
      className="flex w-full flex-col gap-2xl text-start tablet:w-[448px] tablet:flex-row tablet:items-start print:break-inside-avoid"
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
    >
      <Field className="flex-1">
        <FieldLabel htmlFor={`${id}-email`} className="sr-only">
          Email
        </FieldLabel>
        <Input id={`${id}-email`} name="email" type="email" size="lg" className="py-xl" placeholder="Enter your email" autoComplete="email" required />
        <FieldDescription surface="on-brand">
          We care about your data in our{" "}
          <a href="#privacy" className="rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring">
            privacy policy
          </a>
          .
        </FieldDescription>
      </Field>
      <Button type="submit" size="xl">
        Get started
      </Button>
      <p role="status" className="text-sm text-secondary-on-brand empty:hidden">
        {done ? "Thanks for subscribing. Check your inbox to confirm." : ""}
      </p>
    </form>
  )
}

type BlogBrandProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
}

export function BlogBrand({
  subheading = "Our blog",
  title = "Stories and interviews",
  description = "The blog is the best source of information for interviews, tips, guides, industry best practices, and news. Subscribe for updates in your inbox every week.",
  posts = POSTS,
  className,
  ...props
}: BlogBrandProps) {
  const [page, setPage] = React.useState(1)
  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-brand" className={cn("bg-primary", className)} {...props}>
      <header data-theme="brand" className="bg-brand-section pt-8xl pb-[128px] tablet:pt-10xl tablet:pb-[160px]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:gap-7xl tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-secondary-on-brand tablet:text-md">{subheading}</p>
              <h1 className="text-display-lg font-semibold text-primary-on-brand">{title}</h1>
            </div>
            <p className="text-lg text-tertiary-on-brand tablet:text-xl">{description}</p>
          </div>
          <EmailCapture />
        </div>
      </header>
      <section aria-label="Posts" className="relative -mt-8xl pb-8xl tablet:-mt-10xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl print:block print:space-y-7xl">
          <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
            {posts.map((p) => (
              <li key={p.href} className="flex print:break-inside-avoid">
                <BlogPostCard post={p} />
              </li>
            ))}
          </ul>
          <Pagination size="sm" shape="circle" aria-label="Blog pages" className="w-full justify-between pt-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t tablet:pt-3xl">
            <PaginationPrevious variant="icon" className="tablet:hidden" disabled={page === 1} onClick={() => setPage(page - 1)} />
            <PaginationPrevious className="hidden tablet:inline-flex" disabled={page === 1} onClick={() => setPage(page - 1)} />
            <PaginationContent className="hidden tablet:flex">
              {pageItems.map((p, i) => (
                <PaginationItem key={p ?? `gap-${i}`}>
                  {p === null ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink render={<button type="button" />} isActive={p === page} onClick={() => setPage(p)} aria-label={`Page ${p}`}>
                      {p}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
            </PaginationContent>
            <PaginationDetails className="tablet:hidden">
              Page {page} of {PAGES}
            </PaginationDetails>
            <PaginationNext className="hidden tablet:inline-flex" disabled={page === PAGES} onClick={() => setPage(page + 1)} />
            <PaginationNext variant="icon" className="tablet:hidden" disabled={page === PAGES} onClick={() => setPage(page + 1)} />
          </Pagination>
        </div>
      </section>
    </div>
  )
}
