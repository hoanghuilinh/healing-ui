"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block blog-06 (Figma Blog page header 1398:3259, type simple-06): trang blog với thẻ bài nằm ngang.
// Đầu trang (Header section space-between, email-capture): đệm trên dưới 96 (mobile 64); "Our blog" cách 12; từ tablet hai cột:
// trái tiêu đề Display lg và ô đăng ký email (Input lg cao 48, nút xl) cách 32, phải mô tả Text xl rộng 448 (đệm trên ngang
// tiêu đề); mobile xếp dọc: tiêu đề, mô tả (cách 16), ô đăng ký (cách 32, nút rộng đầy).
// Hàng lọc: Tabs track-compact lg; mobile thay bằng Select lg rộng đầy (Figma Tabs breakpoint mobile là ô chọn) điều khiển cùng
// giá trị. Khối cách 48.
// Thẻ bài (Figma Blog post card simple-01 horizontal) từ tablet: ảnh 320x213 bo 16 cách nội dung 16; chủ đề Text sm Semibold
// brand, tiêu đề Text lg Semibold, tóm tắt Text md hai dòng, tác giả (Avatar lg) cách 20. Lưới 2 cột từ desktop cách 32, hàng
// cách 48 (tablet 1 cột). Mobile là thẻ dọc như blog-02 (ảnh cao 240), đủ bài.
// Ảnh là ô nền bg-tertiary. Phân trang page-minimal-center-aligned như blog-04.

type BlogPost = {
  category: string
  title: string
  excerpt: string
  href: string
  author: string
  initials: string
  date: string
  dateTime: string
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
    category: "Software Development",
    title: "Building your API stack",
    excerpt: "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    href: "#building-your-api-stack",
    author: "Lana Steiner",
    initials: "LS",
    date: "18 Jan 2027",
    dateTime: "2027-01-18",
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

const ALL = "all"
const CATEGORIES = ["Design", "Product", "Software Development", "Customer Success"]
const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl tablet:flex-row">
      <div aria-hidden="true" className="h-[240px] w-full shrink-0 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:h-[213px] tablet:w-[min(320px,100%-240px)]" />
      <div className="flex min-w-0 flex-col gap-3xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">{post.category}</p>
          <div className="flex flex-col gap-xs">
            <h2 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
              <ArrowUpRightIcon aria-hidden="true" className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover tablet:hidden rtl:-scale-x-100" />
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
      className="flex w-full flex-col gap-2xl tablet:w-[448px] tablet:flex-row tablet:items-start print:break-inside-avoid"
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

type BlogStoriesProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogStories({
  subheading = "Our blog",
  title = "Stories and interviews",
  description = "Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogStoriesProps) {
  const [category, setCategory] = React.useState(ALL)
  const [page, setPage] = React.useState(1)
  const options = [{ value: ALL, label: "View all" }, ...categories.map((c) => ({ value: c, label: c }))]
  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-stories" className={cn("bg-primary", className)} {...props}>
      <header className="py-8xl tablet:py-10xl">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 px-2xl tablet:grid-cols-[minmax(0,1fr)_448px] tablet:gap-x-5xl tablet:px-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
            <h1 className="text-display-lg font-semibold text-primary">{title}</h1>
          </div>
          <p className="mt-2xl text-lg text-tertiary tablet:col-start-2 tablet:row-start-1 tablet:mt-0 desktop:row-span-2 tablet:pt-7xl tablet:text-xl print:break-inside-avoid">
            {description}
          </p>
          <div className="mt-5xl tablet:col-span-2 desktop:col-span-1 desktop:col-start-1 desktop:row-start-2">
            <EmailCapture />
          </div>
        </div>
      </header>
      <section aria-label="Posts" className="pb-8xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl">
          <Tabs value={category} onValueChange={(value) => setCategory(String(value))} className="gap-7xl">
            <Select size="lg" items={options} value={category} onValueChange={(value) => value && setCategory(value)}>
              <SelectTrigger aria-label="Categories" className="tablet:hidden">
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
            <TabsList type="track-compact" size="lg" aria-label="Categories" className="hidden w-fit tablet:flex">
              {options.map((o) => (
                <TabsTrigger key={o.value} value={o.value}>
                  {o.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {options.map((o) => (
              <TabsContent key={o.value} value={o.value} className="flex-none">
                <ul className="grid grid-cols-1 gap-y-7xl desktop:grid-cols-2 desktop:gap-x-5xl">
                  {posts
                    .filter((p) => o.value === ALL || p.category === o.value)
                    .map((p) => (
                      <li key={p.href} className="flex print:break-inside-avoid">
                        <BlogPostCard post={p} />
                      </li>
                    ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
          <Pagination size="sm" aria-label="Blog pages" className="w-full justify-between pt-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t tablet:pt-3xl">
            <PaginationPrevious variant="icon" className="tablet:hidden" disabled={page === 1} onClick={() => setPage(page - 1)} />
            <PaginationPrevious variant="button" className="hidden tablet:inline-flex" disabled={page === 1} onClick={() => setPage(page - 1)} />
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
            <PaginationNext variant="button" className="hidden tablet:inline-flex" disabled={page === PAGES} onClick={() => setPage(page + 1)} />
            <PaginationNext variant="icon" className="tablet:hidden" disabled={page === PAGES} onClick={() => setPage(page + 1)} />
          </Pagination>
        </div>
      </section>
    </div>
  )
}
