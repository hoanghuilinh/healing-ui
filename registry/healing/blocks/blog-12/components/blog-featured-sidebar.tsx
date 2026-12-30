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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block blog-12 (Figma Blog page header 1398:3259, type featured-post-02): trang blog có bài nổi bật và thanh bên lọc chủ đề.
// Đầu trang chữ giữa (Display lg, mô tả Text xl, mobile lg), đệm trên dưới 96 (mobile 64). Phần bài không đệm trên, đệm dưới
// 96 (mobile 64). Bài nổi bật (tablet+): ảnh tỉ lệ 1240:734, góc trái trên có tai gấp 80 (nửa trên trái màu nền trang, nửa
// dưới phải bg-primary-solid); dải dưới phủ gradient overlay-scrim (đệm trên 160), đệm 32: tiêu đề Display xs,
// tóm tắt Text md (cách 8) bên trái, tác giả (Avatar lg 40, tên Semibold và ngày Text sm) bên phải cách 24, chữ trắng.
// Mobile bài nổi bật là thẻ simple-01 (ảnh bo 16, chủ đề brand, tiêu đề, tóm tắt, tác giả).
// Dưới bài nổi bật cách 64 (mobile 48): thanh bên rộng 280 (mobile rộng đầy) gồm ô tìm Input lg, rồi "Blog categories"
// (Text sm Semibold brand) cách Tabs dọc line lg 20; cột bài cách thanh bên 64: lưới 2 cột thẻ simple-02 cách 32, hàng cách 48
// (tablet và mobile 1 cột, đủ bài như blog-02), phân trang cách 64 (mobile 48).
// Thẻ simple-02: ảnh 3:2 không bo, viền 1 vẽ phía trong (mobile cao 240); nhãn tĩnh kiểu Badge group badge-modern (chủ đề và thời gian đọc).
// Phân trang page-minimal-center-aligned shape square: Previous, Next là Button secondary hai đầu; mobile nút icon.
// Ảnh là ô nền (bg-overlay tối dưới chữ trắng, bg-tertiary ở thẻ), ảnh mẫu của Figma không đưa vào registry.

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

const FEATURED: BlogPost = {
  category: "Design",
  title: "Improve your design skills: Develop an “eye” for design",
  excerpt: "Tools and trends change, but good design is timeless. Learn how to quickly develop an “eye” for design.",
  href: "#develop-an-eye-for-design",
  author: "Amélie Laurent",
  initials: "AL",
  date: "10 April 2027",
  dateTime: "2027-04-10",
}

const ALL = "all"
const CATEGORIES = ["Design", "Product", "Software Development", "Customer Success", "Leadership", "Management"]
const PAGES = 10

function FeaturedArticle({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative hidden aspect-[1240/734] bg-overlay outline-1 -outline-offset-1 outline-(--color-alpha-black-10) tablet:block print:break-inside-avoid">
      <div aria-hidden="true" className="absolute top-0 start-0 size-20 bg-(--color-bg-primary-solid)">
        <div className="size-full bg-primary [clip-path:polygon(0_0,100%_0,0_100%)] rtl:-scale-x-100" />
      </div>
      {/* Lớp phủ trùm cả thẻ: link kéo dài (after) và viền focus ôm trọn thẻ, không chỉ phần chữ. */}
      <div className="absolute inset-0 flex flex-col justify-end">
        <div data-theme="dark" className="bg-(image:--gradient-overlay-scrim) pt-12xl">
          <div className="flex items-start gap-4xl p-5xl text-white">
            <div className="flex min-w-0 flex-1 flex-col gap-md">
              <h2 className="text-display-xs font-semibold">
                <a
                  href={post.href}
                  className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:after:shadow-focus-ring"
                >
                  {post.title}
                </a>
              </h2>
              <p className="text-md">{post.excerpt}</p>
            </div>
            <div className="flex shrink-0 items-center gap-md">
              <Avatar size="lg">
                <AvatarFallback>{post.initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm">
                <p className="font-semibold">{post.author}</p>
                <time dateTime={post.dateTime}>{post.date}</time>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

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

function PostTitle({ post, rounded }: { post: BlogPost; rounded?: boolean }) {
  return (
    <div className="flex flex-col gap-xs">
      <h2 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
        <a
          href={post.href}
          className={cn(
            "rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:after:shadow-focus-ring",
            rounded && "after:rounded-2xl"
          )}
        >
          {post.title}
        </a>
        <ArrowUpRightIcon aria-hidden="true" className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100" />
      </h2>
      <p className="line-clamp-2 text-md text-tertiary">{post.excerpt}</p>
    </div>
  )
}

// Thẻ simple-01 (bài nổi bật trên mobile).
function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl print:break-inside-avoid">
      <div aria-hidden="true" className="h-[240px] w-full rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-(--color-alpha-black-10)" />
      <div className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">{post.category}</p>
          <PostTitle post={post} rounded />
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
          <p className="inline-flex h-7 w-fit max-w-full items-center gap-md rounded-lg bg-primary py-xs ps-xs pe-xl text-xs font-medium whitespace-nowrap text-secondary shadow-xs inset-ring inset-ring-(--color-border-primary) print:break-inside-avoid">
            <Badge type="modern" size="sm" color="brand" dot className="min-w-0 shrink [&_[data-slot=badge-dot]]:before:ring-3 forced-colors:[&_[data-slot=badge-dot]]:before:ring-0">
              {post.category}
            </Badge>
            <span className="sr-only">, </span>
            {post.readTime ?? "8 min read"}
          </p>
          <PostTitle post={post} />
        </div>
        <PostAuthor post={post} />
      </div>
    </article>
  )
}

type BlogFeaturedSidebarProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  featured?: BlogPost
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogFeaturedSidebar({
  subheading = "Our blog",
  title = "The latest writings from our team",
  description = "The latest industry news, interviews, technologies, and resources.",
  featured = FEATURED,
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogFeaturedSidebarProps) {
  const [query, setQuery] = React.useState("")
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
    <div data-slot="blog-featured-sidebar" className={cn("bg-primary", className)} {...props}>
      <header className="py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center px-2xl text-center tablet:px-3xl">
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
          <FeaturedArticle post={featured} />
          <div className="tablet:hidden">
            <FeaturedCard post={featured} />
          </div>
          <Tabs
            defaultValue={ALL}
            orientation="vertical"
            className="gap-7xl max-tablet:data-[orientation=vertical]:flex-col tablet:items-start tablet:gap-8xl"
          >
            <div className="flex w-full flex-col gap-5xl tablet:w-[280px] tablet:shrink-0">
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
                <TabsList type="line" size="lg" aria-label="Blog categories" className="data-[orientation=vertical]:w-full">
                  <TabsTrigger value={ALL}>View all</TabsTrigger>
                  {categories.map((c) => (
                    <TabsTrigger key={c} value={c}>
                      {c}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-7xl tablet:gap-8xl max-desktop:print:basis-auto">
              {[ALL, ...categories].map((category) => {
                const list = visible(category)
                return (
                  <TabsContent key={category} value={category} className="flex-none">
                    {list.length === 0 ? <p className="py-5xl text-center text-md text-tertiary">No posts match your search.</p> : null}
                    <ul className="grid grid-cols-1 gap-y-7xl desktop:grid-cols-2 desktop:gap-x-5xl">
                      {list.map((p) => (
                        <li key={p.href} className="flex print:break-inside-avoid">
                          <BlogPostCard post={p} />
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                )
              })}
              <Pagination size="sm" aria-label="Blog pages" className="w-full justify-between pt-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t tablet:pt-3xl">
                <PaginationPrevious variant="icon" className="desktop:hidden" disabled={page === 1} onClick={() => setPage(page - 1)} />
                <PaginationPrevious variant="button" className="hidden desktop:inline-flex" disabled={page === 1} onClick={() => setPage(page - 1)} />
                <PaginationContent className="hidden desktop:flex">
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
                <PaginationDetails className="desktop:hidden">
                  Page {page} of {PAGES}
                </PaginationDetails>
                <PaginationNext variant="button" className="hidden desktop:inline-flex" disabled={page === PAGES} onClick={() => setPage(page + 1)} />
                <PaginationNext variant="icon" className="desktop:hidden" disabled={page === PAGES} onClick={() => setPage(page + 1)} />
              </Pagination>
            </div>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
