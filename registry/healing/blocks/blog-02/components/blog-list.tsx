"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PaperPlaneIcon from "@healing-icons/react/outline/paper-plane"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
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

// Block blog-02 (Figma Blog page header 1398:3259, type simple-01): trang danh sách bài viết.
// Đầu trang: chữ giữa, đệm trên dưới 96 (mobile 64); tiêu đề chính Display lg (48/60, mobile 36/44), mô tả Text xl (mobile lg),
// ô tìm kiếm Input lg rộng 320 (mobile rộng đầy) cách chữ 48.
// Phần bài viết: đệm dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16), các khối cách 64 (mobile 48).
// Hàng lọc: Tabs track-compact lg (mobile cuộn ngang) và Select lg "Most recent" rộng 168 bên phải; mobile xếp dọc cách 32, Select
// rộng đầy. Tab lọc theo chủ đề, ô tìm kiếm lọc theo tiêu đề và tóm tắt, Select đổi thứ tự ngày.
// Lưới: 3 cột cách 32, hàng cách 48 (tablet 2 cột, mobile 1 cột). Thẻ bài viết như blog-01. Thẻ đăng ký bản tin (Blog subscribe
// card) đứng ở ô thứ 4: đệm 32 (mobile 24), nền bg-secondary, viền border-secondary vẽ phía trong, bo 16; Featured icon xl modern gray, tiêu đề Text xl
// Semibold, mô tả Text md, ô email lg kèm gợi ý và nút lg rộng đầy.
// Khác Figma: hàng 2 của Figma có thẻ đăng ký rộng 436 và hai thẻ bài 370; code giữ lưới 3 cột đều để tab lọc và tìm kiếm không
// làm vỡ hàng (ghi ở docs/figma-map.md).
// Khác Figma: mobile của Figma chỉ vẽ 5 bài. Code hiện đủ, vì số trang dùng chung cho mọi máy: bài bị ẩn thì điện thoại không đọc được.
// Phân trang: Pagination md hình tròn (ô sm); mobile chỉ còn nút icon và "Page 1 of 10". Số trang ở đây là ví dụ (một trang dữ liệu).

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
const CATEGORIES = ["Design", "Product", "Software Engineering", "Customer Success"]
const SORTS = [
  { value: "recent", label: "Most recent" },
  { value: "oldest", label: "Oldest first" },
]
const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div aria-hidden="true" className="h-[240px] w-full rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto" />
      <div className="flex flex-col gap-3xl">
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

function SubscribeCard() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <div className="flex w-full flex-col gap-4xl rounded-2xl bg-secondary p-4xl shadow-xs inset-ring inset-ring-(--color-border-secondary) tablet:p-5xl print:break-inside-avoid">
      <FeaturedIcon type="modern" color="gray" size="xl">
        <PaperPlaneIcon className="rtl:-scale-x-100" />
      </FeaturedIcon>
      <div className="flex flex-col gap-xs">
        <h2 className="text-xl font-semibold text-primary">Weekly newsletter</h2>
        <p className="text-md text-tertiary">
          No spam. Just the latest releases and tips, interesting articles, and exclusive interviews in your inbox every week.
        </p>
      </div>
      <form
        className="flex flex-col gap-2xl"
        onSubmit={(event) => {
          event.preventDefault()
          setDone(true)
        }}
      >
        <Field>
          <FieldLabel htmlFor={`${id}-email`} className="sr-only">
            Email
          </FieldLabel>
          <Input id={`${id}-email`} name="email" type="email" size="lg" placeholder="Enter your email" autoComplete="email" required />
          <FieldDescription>
            Read about our{" "}
            <a href="#privacy" className="rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring">
              privacy policy
            </a>
            .
          </FieldDescription>
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Subscribe
        </Button>
        <p role="status" className="text-sm text-secondary empty:hidden">
          {done ? "Thanks for subscribing. Check your inbox to confirm." : ""}
        </p>
      </form>
    </div>
  )
}

type BlogListProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogList({
  subheading = "Our blog",
  title = "The latest writings from our team",
  description = "The latest industry news, interviews, technologies, and resources.",
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogListProps) {
  const [query, setQuery] = React.useState("")
  const [sort, setSort] = React.useState("recent")
  const [page, setPage] = React.useState(1)

  const visible = (category: string) => {
    const q = query.trim().toLowerCase()
    const list = posts.filter(
      (p) =>
        (category === ALL || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
    )
    return [...list].sort((a, b) => (sort === "recent" ? b.dateTime.localeCompare(a.dateTime) : a.dateTime.localeCompare(b.dateTime)))
  }

  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-list" className={cn("bg-primary", className)} {...props}>
      <header className="py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:gap-7xl tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
              <h1 className="text-display-lg font-semibold text-primary">{title}</h1>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
          </div>
          <InputGroup size="lg" className="w-full tablet:h-12 tablet:w-[320px]">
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
        </div>
      </header>
      <section aria-label="Posts" className="pb-8xl tablet:pb-10xl">
        <Tabs defaultValue={ALL} className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
          <div className="flex flex-col gap-5xl tablet:flex-row tablet:items-center tablet:justify-between">
            <TabsList type="track-compact" size="lg" aria-label="Categories" className="w-fit min-w-0 shrink">
              <TabsTrigger value={ALL}>View all</TabsTrigger>
              {categories.map((c) => (
                <TabsTrigger key={c} value={c}>
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
            <Select size="lg" items={SORTS} value={sort} onValueChange={(value) => value && setSort(value)}>
              <SelectTrigger aria-label="Sort posts" className="w-full shrink-0 tablet:w-[168px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORTS.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {[ALL, ...categories].map((category) => {
            const list = visible(category)
            return (
              <TabsContent key={category} value={category} className="flex-none">
                {list.length === 0 ? (
                  <p className="py-5xl text-center text-md text-tertiary">No posts match your search.</p>
                ) : null}
                <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
                  {list.map((p, i) => (
                    <React.Fragment key={p.href}>
                      {i === 3 ? (
                        <li className="flex items-start print:break-inside-avoid">
                          <SubscribeCard />
                        </li>
                      ) : null}
                      <li className="flex print:break-inside-avoid">
                        <BlogPostCard post={p} />
                      </li>
                    </React.Fragment>
                  ))}
                  {list.length <= 3 ? (
                    <li className="flex items-start">
                      <SubscribeCard />
                    </li>
                  ) : null}
                </ul>
              </TabsContent>
            )
          })}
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
        </Tabs>
      </section>
    </div>
  )
}
