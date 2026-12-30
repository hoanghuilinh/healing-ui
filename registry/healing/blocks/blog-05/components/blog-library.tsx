"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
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

// Block blog-05 (Figma Blog page header 1398:3259, type simple-02): thư viện bài viết có ô đăng ký ở đầu trang.
// Đầu trang nền bg-secondary, chữ giữa, đệm trên 96 dưới 160 (mobile 64, 128); tiêu đề Display lg, mô tả Text xl (mobile lg)
// rộng tối đa 768; ô đăng ký email (Input lg cao 48 kèm gợi ý, nút xl "Subscribe") rộng 448 cách chữ 48 (mobile 32, xếp dọc).
// Lưới bài kéo lên đè nền xám 96 (mobile 64), 3 cột cách 32, hàng cách 48 (tablet 2, mobile 1 cột, đủ bài như blog-02).
// Thẻ bài (Figma Blog post card simple-02): ảnh tỉ lệ 3:2 không bo, viền 1 vẽ phía trong (mobile cao 240) cách nội dung 16;
// Badge group pill-color brand md tĩnh (Badge chủ đề và thời gian đọc) cách tiêu đề 12; tiêu đề Text lg Semibold và mũi tên 20,
// tóm tắt Text md (cách 4); tác giả (Avatar lg, tên và ngày Text sm) cách 20. Cả thẻ bấm được qua link ở tiêu đề.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry). Phân trang như blog-02.

type BlogPost = {
  category: string
  title: string
  excerpt: string
  href: string
  author: string
  initials: string
  date: string
  dateTime: string
  readTime?: string
}

const POSTS: BlogPost[] = [
  {
    category: "Design",
    title: "UX review presentations",
    excerpt: "How do you create compelling presentations that wow your colleagues and impress your managers?",
    href: "#ux-review-presentations",
    author: "Olivia Rhye",
    initials: "OR",
    date: "20 Jan 2027",
    dateTime: "2027-01-20",
  },
  {
    category: "Product",
    title: "Project planning 101",
    excerpt: "Boards help streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
    href: "#migrating-to-linear",
    author: "Phoenix Baker",
    initials: "PB",
    date: "19 Jan 2027",
    dateTime: "2027-01-19",
  },
  {
    category: "Software Engineering",
    title: "Building your API stack",
    excerpt: "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    href: "#building-your-api-stack",
    author: "Lana Steiner",
    initials: "LS",
    date: "18 Jan 2027",
    dateTime: "2027-01-18",
  },
  {
    category: "Leadership",
    title: "Leadership lessons from sports",
    excerpt: "Want to know the secrets of turning a struggling team into one that wins again and again?",
    href: "#bill-walsh-leadership-lessons",
    author: "Alec Whitten",
    initials: "AW",
    date: "17 Jan 2027",
    dateTime: "2027-01-17",
  },
  {
    category: "Product",
    title: "PM mental models",
    excerpt: "Mental models are simple expressions of complex processes or relationships.",
    href: "#pm-mental-models",
    author: "Demi Wilkinson",
    initials: "DW",
    date: "16 Jan 2027",
    dateTime: "2027-01-16",
  },
  {
    category: "Design",
    title: "What is wireframing?",
    excerpt: "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
    href: "#what-is-wireframing",
    author: "Candice Wu",
    initials: "CW",
    date: "15 Jan 2027",
    dateTime: "2027-01-15",
  },
  {
    category: "Design",
    title: "How collaboration makes us better designers",
    excerpt: "Collaboration can make our teams stronger, and our individual designs better.",
    href: "#collaboration-better-designers",
    author: "Natali Craig",
    initials: "NC",
    date: "14 Jan 2027",
    dateTime: "2027-01-14",
  },
  {
    category: "Product",
    title: "Our top 10 Javascript frameworks to use",
    excerpt: "JavaScript frameworks make development easy with extensive features and functionalities.",
    href: "#top-javascript-frameworks",
    author: "Drew Cano",
    initials: "DC",
    date: "13 Jan 2027",
    dateTime: "2027-01-13",
  },
  {
    category: "Customer Success",
    title: "Podcast: Creating a better CX Community",
    excerpt: "Starting a community doesn’t need to be complicated, but how do you get started?",
    href: "#better-cx-community",
    author: "Orlando Diggs",
    initials: "OD",
    date: "12 Jan 2027",
    dateTime: "2027-01-12",
  },
]

const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div aria-hidden="true" className="h-[240px] w-full bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto" />
      <div className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-xl">
          <p className="inline-flex h-7 w-fit max-w-full items-center gap-md rounded-full bg-utility-brand-50 py-xs pe-xl ps-xs text-xs font-medium whitespace-nowrap text-utility-brand-700 inset-ring inset-ring-utility-brand-200 print:break-inside-avoid">
            <Badge type="outline-pill" size="sm" color="brand" className="min-w-0 shrink">
              {post.category}
            </Badge>
            <span className="sr-only">, </span>
            {post.readTime ?? "8 min read"}
          </p>
          <div className="flex flex-col gap-xs">
            <h2 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
              <ArrowUpRightIcon aria-hidden="true" className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100" />
            </h2>
            <p className="line-clamp-2 text-md text-tertiary">{post.excerpt}</p>
          </div>
        </div>
        <div className="flex items-center gap-md">
          <Avatar size="lg">
            <AvatarFallback>{post.initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col text-sm">
            <p className="font-semibold text-primary">{post.author}</p>
            <time dateTime={post.dateTime} className="text-tertiary">
              {post.date}
            </time>
          </div>
        </div>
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
        Subscribe
      </Button>
      <p role="status" className="text-sm text-secondary empty:hidden">
        {done ? "Thanks for subscribing. Check your inbox to confirm." : ""}
      </p>
    </form>
  )
}

type BlogLibraryProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
}

export function BlogLibrary({
  subheading = "Blog",
  title = "Resource library",
  description = "Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  posts = POSTS,
  className,
  ...props
}: BlogLibraryProps) {
  const [page, setPage] = React.useState(1)
  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-library" className={cn("bg-primary", className)} {...props}>
      <header className="bg-secondary pt-8xl pb-[128px] tablet:pt-10xl tablet:pb-[160px]">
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
