"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block blog-04 (Figma Blog page header 1398:3259, type sidebar-01): trang blog có thanh bên lọc chủ đề.
// Đầu trang nền bg-secondary, chữ trái (Display lg, mô tả Text xl, mobile lg), đệm trên dưới 96 (mobile 64); ô đăng ký email
// (Input lg cao 48 kèm gợi ý, nút xl "Get started") rộng 448 cách chữ 48 (mobile 32); mobile xếp dọc, cách 16, nút rộng đầy.
// Phần bài: đệm trên dưới 96 (mobile 64), các khối cách 64 (mobile 48). Từ tablet thanh bên rộng 280 cách lưới 64: ô tìm
// Input lg, rồi "Blog categories" (Text sm Semibold brand) cách Tabs dọc pill-gray lg 20; mobile chỉ còn Tabs dọc rộng đầy.
// Thẻ bài (Figma Blog post card simple-04): ảnh tỉ lệ 3:2 (mobile cao 240), dải kính tối cao 80 ở đáy ảnh (nền đen 60%, viền trên
// trắng 30%, mờ nền 24, sau là gradient overlay-shade), đệm 20, chữ trắng Text sm: tác giả Semibold và ngày bên trái, chủ đề bên phải; dưới ảnh
// cách 16: tiêu đề Text lg Semibold, tóm tắt Text md (cách 4), Link md "Read post" có mũi tên (cách 20).
// Lưới 2 cột cách 32, hàng cách 48 (tablet 1 cột vì thanh bên chiếm chỗ; mobile đủ bài như blog-02).
// Ảnh là ô nền bg-overlay tối để chữ trắng đủ tương phản khi chưa có ảnh thật.
// Phân trang page-minimal-center-aligned: Previous, Next là Button secondary hai đầu, số ở giữa; mobile nút icon.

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
const CATEGORIES = ["Design", "Product", "Software Development", "Customer Success", "Leadership", "Management"]
const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex w-full flex-col gap-2xl">
      <div className="relative h-[240px] w-full overflow-hidden bg-overlay outline-1 -outline-offset-1 outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto">
        <div data-theme="dark" className="absolute inset-x-0 bottom-0 bg-(image:--gradient-overlay-shade)">
          <div className="flex items-start justify-between gap-4xl bg-overlay-control p-3xl text-sm text-white shadow-[inset_0_1px_0_var(--color-border-overlay-card)] forced-colors:border-t backdrop-blur-lg">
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

type BlogSidebarProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogSidebar({
  subheading = "Resources",
  title = "Healing UI blog",
  description = "Tools and strategies modern teams need to help their companies grow.",
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogSidebarProps) {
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
    <div data-slot="blog-sidebar" className={cn("bg-primary", className)} {...props}>
      <header className="bg-secondary py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5xl px-2xl tablet:gap-7xl tablet:px-3xl">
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
      <section aria-label="Posts" className="py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
          <Tabs
            defaultValue={ALL}
            orientation="vertical"
            className="gap-7xl max-tablet:data-[orientation=vertical]:flex-col tablet:items-start tablet:gap-8xl"
          >
            <div className="flex w-full flex-col gap-5xl tablet:w-[280px] tablet:shrink-0">
              <InputGroup size="lg" className="hidden tablet:flex">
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
                <p className="hidden text-sm font-semibold text-brand-secondary tablet:block">Blog categories</p>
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
                  {list.length === 0 ? <p className="py-5xl text-center text-md text-tertiary">No posts in this category yet.</p> : null}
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
