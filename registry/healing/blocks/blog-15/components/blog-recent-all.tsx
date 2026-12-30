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

// Block blog-15 (Figma Blog page header 1398:3259, type alt-layout-02): trang blog chia hai phần "Recent blog posts" và
// "All blog posts". Đầu trang chữ giữa (Display lg, mô tả Text xl, mobile lg), đệm trên dưới 96 (mobile 64); ô đăng ký email
// (Input lg cao 48 kèm gợi ý, nút xl "Get started") rộng 448 cách chữ 48 (mobile 32, xếp dọc).
// Mỗi phần không đệm trên, đệm dưới 96 (mobile 64); tiêu đề phần Display xs Semibold (mobile Text xl) cách nội dung 32.
// Recent (desktop): thẻ simple-03 dọc lớn bên trái, cột phải hai thẻ simple-03 ngang (ảnh 320 x 213 cách nội dung 16, không
// mũi tên) cách nhau 32; dưới desktop là 3 thẻ dọc cách 48. All: lưới 3 cột cách 32, hàng cách 48 (tablet 2, mobile 1 cột,
// đủ bài như blog-02), phân trang page-default cách 64 (mobile 32).
// Thẻ simple-03: ảnh 3:2 bo 16 (mobile cao 240) cách nội dung 16; "Tác giả • ngày" Text sm Semibold brand cách tiêu đề 8;
// tiêu đề Text lg Semibold và mũi tên, tóm tắt Text md (cách 4); hàng tag Badge md outline-pill nhiều màu cách 24.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry).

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
const RECENT = 3

function BlogPostCard({ post, horizontal }: { post: BlogPost; horizontal?: boolean }) {
  return (
    <article className={cn("group/post relative flex w-full flex-col gap-2xl", horizontal && "desktop:flex-row")}>
      <div
        aria-hidden="true"
        className={cn(
          "h-[240px] w-full shrink-0 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto",
          horizontal && "desktop:aspect-auto desktop:h-[213px] desktop:w-[min(320px,100%-240px)]"
        )}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-4xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">
            {post.author} • <time dateTime={post.dateTime}>{post.date}</time>
          </p>
          <div className="flex flex-col gap-xs">
            <h3 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
              <ArrowUpRightIcon
                aria-hidden="true"
                className={cn(
                  "mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100",
                  horizontal && "desktop:hidden"
                )}
              />
            </h3>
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
        <FieldDescription>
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
      <p role="status" className="text-sm text-secondary empty:hidden">
        {done ? "Thanks for subscribing. Check your inbox to confirm." : ""}
      </p>
    </form>
  )
}

type BlogRecentAllProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
}

export function BlogRecentAll({
  subheading = "Our blog",
  title = "Stories and interviews",
  description = "Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  posts = POSTS,
  className,
  ...props
}: BlogRecentAllProps) {
  const id = React.useId()
  const [page, setPage] = React.useState(1)
  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]
  const recent = posts.slice(0, RECENT)
  const all = posts.slice(RECENT)

  return (
    <div data-slot="blog-recent-all" className={cn("bg-primary", className)} {...props}>
      <header className="py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:gap-7xl tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
              <h1 className="text-display-lg font-semibold text-primary">{title}</h1>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
          </div>
          <EmailCapture />
        </div>
      </header>
      <section aria-labelledby={`${id}-recent`} className="pb-8xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5xl px-2xl tablet:px-3xl">
          <h2 id={`${id}-recent`} className="text-xl font-semibold text-primary tablet:text-display-xs">
            Recent blog posts
          </h2>
          <ul className="grid grid-cols-1 gap-y-7xl desktop:grid-cols-2 desktop:grid-rows-[auto_1fr] desktop:gap-5xl">
            {recent.map((p, i) => (
              <li key={p.href} className={cn("flex items-start print:break-inside-avoid", i === 0 && "desktop:row-span-2")}>
                <BlogPostCard post={p} horizontal={i > 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby={`${id}-all`} className="pb-8xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5xl px-2xl tablet:gap-8xl tablet:px-3xl">
          <div className="flex flex-col gap-5xl">
            <h2 id={`${id}-all`} className="text-xl font-semibold text-primary tablet:text-display-xs">
              All blog posts
            </h2>
            <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
              {all.map((p) => (
                <li key={p.href} className="flex print:break-inside-avoid">
                  <BlogPostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
          <Pagination size="sm" aria-label="Blog pages" className="w-full justify-between pt-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t tablet:pt-3xl">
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
