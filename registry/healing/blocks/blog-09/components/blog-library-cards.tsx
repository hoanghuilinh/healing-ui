"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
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

// Block blog-09 (Figma Blog page header 1398:3259, type simple-05): thư viện bài viết thẻ lớn hai cột.
// Đầu trang như blog-06 (space-between, ô đăng ký email) nhưng nền bg-secondary. Phần bài: đệm trên dưới 96 (mobile 64).
// Hàng lọc: Tabs pill-gray lg; mobile thay bằng Select lg rộng đầy (Figma Tabs breakpoint mobile là ô chọn). Khối cách 48.
// Thẻ bài (Figma Blog post card simple-04, như blog-04): ảnh tỉ lệ 3:2 (mobile cao 240) có dải kính tối ở đáy, tiêu đề,
// tóm tắt, Link "Read post". Lưới 2 cột cách 32 từ tablet, hàng cách 48; mobile đủ bài như blog-02.
// Ảnh là ô nền bg-overlay tối để chữ trắng đủ tương phản khi chưa có ảnh thật. Phân trang minimal-center như blog-04.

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
]

const ALL = "all"
const CATEGORIES = ["Design", "Product", "Software Development", "Customer Success"]
const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex w-full flex-col gap-2xl">
      <div className="relative h-[240px] w-full overflow-hidden bg-overlay outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto">
        <div data-theme="dark" className="absolute inset-x-0 bottom-0 bg-(image:--gradient-overlay-shade)">
          <div className="flex items-start justify-between gap-4xl bg-overlay-control p-2xl text-sm tablet:p-3xl text-white shadow-[inset_0_1px_0_var(--color-border-overlay-card)] forced-colors:border-t backdrop-blur-lg">
            <div className="flex max-w-2/3 shrink-0 flex-col">
              <p className="font-semibold">{post.author}</p>
              <time dateTime={post.dateTime}>{post.date}</time>
            </div>
            <p className="text-end font-semibold">{post.category}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-xs">
          <h2 className="text-lg font-semibold text-primary">{post.title}</h2>
          <p className="line-clamp-2 text-md text-tertiary">{post.excerpt}</p>
        </div>
        <Link href={post.href} size="md" className="self-start" iconTrailing={<ArrowUpRightIcon className="rtl:-scale-x-100" />}>
          Read post<span className="sr-only">: {post.title}</span>
        </Link>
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

type BlogLibraryCardsProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogLibraryCards({
  subheading = "Blog",
  title = "Resource library",
  description = "Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogLibraryCardsProps) {
  const [category, setCategory] = React.useState(ALL)
  const [page, setPage] = React.useState(1)
  const options = [{ value: ALL, label: "View all" }, ...categories.map((c) => ({ value: c, label: c }))]
  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-library-cards" className={cn("bg-primary", className)} {...props}>
      <header className="bg-secondary py-8xl tablet:py-10xl">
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
      <section aria-label="Posts" className="py-8xl tablet:py-10xl">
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
            <TabsList type="pill-gray" size="lg" aria-label="Categories" className="hidden w-fit tablet:flex">
              {options.map((o) => (
                <TabsTrigger key={o.value} value={o.value}>
                  {o.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {options.map((o) => (
              <TabsContent key={o.value} value={o.value} className="flex-none">
                <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl">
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
