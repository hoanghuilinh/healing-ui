"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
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

// Block blog-13 (Figma Blog page header 1398:3259, type sidebar-02): trang blog có thanh bên lọc chủ đề, bài đầu nổi bật.
// Đầu trang chữ trái (Display lg, mô tả Text xl, mobile lg), đệm trên dưới 96 (mobile 64). Phần bài không đệm trên, đệm dưới
// 96 (mobile 64). Thanh bên rộng 280: ô tìm Input lg, cách 32 "Blog categories" (Text sm Semibold brand) cách Tabs dọc
// pill-gray lg 20; cột bài cách thanh bên 64: lưới 2 cột thẻ simple-02 cách 32, hàng cách 48. Bài đầu (desktop) chiếm cả hàng:
// ảnh cao 334 (rộng phần còn lại) cách nội dung 32; nội dung rộng 280: Badge group brand, tiêu đề Display xs và tóm tắt
// Text md (cách 8, cách Badge 16), tác giả Avatar lg 40 (cách 24). Phân trang rộng cả hai cột, cách 64.
// Mobile (Figma Tabs breakpoint mobile là ô chọn): Select lg rộng đầy thay thanh bên, cách bài 48; mọi thẻ là simple-02 thường, đủ bài như blog-02.
// Thẻ simple-02: ảnh 3:2 không bo, viền 1 vẽ phía trong (mobile cao 240); Badge group brand tĩnh (chủ đề và thời gian đọc).
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry).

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
const CATEGORIES = ["Design", "Product", "Software Development", "Customer Success", "Leadership", "Management"]
const PAGES = 10

function PostAuthor({ post }: { post: BlogPost }) {
  return (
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
  )
}

function PostTitle({ post }: { post: BlogPost }) {
  return (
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
  )
}

// Badge group pill-color brand dựng tĩnh (Badge group là nút, không lồng trong thẻ có link).
function ReadTimeBadge({ post }: { post: BlogPost }) {
  return (
    <p className="inline-flex h-7 w-fit max-w-full items-center gap-md rounded-full bg-utility-brand-50 py-xs pe-xl ps-xs text-xs font-medium whitespace-nowrap text-utility-brand-700 inset-ring inset-ring-utility-brand-200 print:break-inside-avoid">
      <Badge type="outline-pill" size="sm" color="brand" className="min-w-0 shrink">
        {post.category}
      </Badge>
      <span className="sr-only">, </span>
      {post.readTime ?? "8 min read"}
    </p>
  )
}

// Bài đầu nổi bật (desktop): ảnh bên trái, nội dung rộng 280 bên phải.
function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full gap-5xl">
      <div aria-hidden="true" className="h-[334px] min-w-0 flex-1 bg-tertiary outline-1 -outline-offset-1 outline-(--color-alpha-black-10)" />
      <div className="flex w-[280px] shrink-0 flex-col gap-4xl">
        <div className="flex flex-col gap-2xl">
          <ReadTimeBadge post={post} />
          <div className="flex flex-col gap-md">
            <h2 className="text-display-xs font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
            </h2>
            <p className="text-md text-tertiary">{post.excerpt}</p>
          </div>
        </div>
        <PostAuthor post={post} />
      </div>
    </article>
  )
}

// Thẻ simple-02.
function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div aria-hidden="true" className="h-[240px] w-full bg-tertiary outline-1 -outline-offset-1 outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto" />
      <div className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-xl">
          <ReadTimeBadge post={post} />
          <PostTitle post={post} />
        </div>
        <PostAuthor post={post} />
      </div>
    </article>
  )
}

type BlogSidebarFeaturedProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogSidebarFeatured({
  subheading = "Our blog",
  title = "Resources and insights",
  description = "The latest industry news, interviews, technologies, and resources.",
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogSidebarFeaturedProps) {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState(ALL)
  const options = [{ value: ALL, label: "View all" }, ...categories.map((c) => ({ value: c, label: c }))]
  const [page, setPage] = React.useState(1)

  const visible = (category: string) => {
    const q = query.trim().toLowerCase()
    return posts.filter(
      (p) =>
        (category === ALL || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
    )
  }

  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-sidebar-featured" className={cn("bg-primary", className)} {...props}>
      <header className="py-8xl tablet:py-10xl">
        <div className="mx-auto max-w-[1280px] px-2xl tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
              <h1 className="text-display-lg font-semibold text-primary">{title}</h1>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
          </div>
        </div>
      </header>
      <section aria-label="Posts" className="pb-8xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
          <Tabs
            value={category}
            onValueChange={(value) => setCategory(String(value))}
            orientation="vertical"
            className="gap-7xl max-tablet:data-[orientation=vertical]:flex-col tablet:items-start tablet:gap-8xl"
          >
            <Select size="lg" items={options} value={category} onValueChange={(value) => value && setCategory(value)}>
              <SelectTrigger aria-label="Blog categories" className="tablet:hidden">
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
            <div className="hidden w-[280px] shrink-0 flex-col gap-5xl tablet:flex">
              <InputGroup size="lg">
                <InputGroupAddon>
                  <MagnifierIcon />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  aria-label="Search posts"
                  placeholder="Search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </InputGroup>
              <div className="flex flex-col gap-3xl">
                <p className="text-sm font-semibold text-brand-secondary">Blog categories</p>
                <TabsList type="pill-gray" size="lg" aria-label="Blog categories" className="data-[orientation=vertical]:w-full">
                  <TabsTrigger value={ALL}>View all</TabsTrigger>
                  {categories.map((c) => (
                    <TabsTrigger key={c} value={c}>
                      {c}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
            </div>
            {[ALL, ...categories].map((category) => {
              const list = visible(category)
              return (
                <TabsContent key={category} value={category} className="min-w-0 flex-1 max-tablet:print:basis-auto">
                  {list.length === 0 ? <p className="py-5xl text-center text-md text-tertiary">No posts match your search.</p> : null}
                  <ul className="grid grid-cols-1 gap-y-7xl desktop:grid-cols-2 desktop:gap-x-5xl">
                    {list.map((p, i) => (
                      <li key={p.href} className={cn("flex print:break-inside-avoid", i === 0 && "desktop:col-span-2")}>
                        {i === 0 ? (
                          <>
                            <div className="hidden w-full desktop:flex">
                              <FeaturedCard post={p} />
                            </div>
                            <div className="flex w-full desktop:hidden">
                              <BlogPostCard post={p} />
                            </div>
                          </>
                        ) : (
                          <BlogPostCard post={p} />
                        )}
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              )
            })}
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
