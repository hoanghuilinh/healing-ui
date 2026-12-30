"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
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

// Block blog-03 (Figma Blog page header 1398:3259, type featured-post-01): trang blog có bài nổi bật.
// Đầu trang chữ trái, đệm trên dưới 96 (mobile 64); tiêu đề Display lg, mô tả Text xl (mobile lg), khung 1280 lề 20 (mobile 16).
// Bài nổi bật (từ tablet): ảnh bo 16 tỉ lệ 1240:734; dải dưới phủ gradient overlay-scrim, đệm trên 160 để chữ nằm ở phần đã tối;
// khối chữ đệm 32, chữ trắng (text-white): tiêu đề Display xs Semibold và mũi tên 24, mô tả Text md; hàng dưới cách 24:
// "Written by" (Avatar lg và tên Text sm Semibold), "Published on" (ngày Text md Semibold) cách 32, bên phải "File under" và
// các tag viền trắng (Badge sm outline-pill, chữ fg-white). Mobile bài nổi bật là thẻ bài thường (Blog post card simple-01).
// Ảnh là ô nền bg-overlay (tối, để chữ trắng đủ tương phản khi chưa có ảnh thật); ảnh thật nên giữ dải phủ tối ở dưới.
// Hàng lọc: Tabs line lg rộng đầy (gạch dưới chạy hết hàng, mobile cuộn ngang) và Select lg rộng 168; mobile xếp dọc cách 32.
// Lưới 3 cột cách 32, hàng cách 48 (tablet 2, mobile 1 cột, đủ bài như blog-02). Phân trang như blog-02.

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
const CATEGORIES = ["Design", "Product", "Software Engineering", "Customer Success"]
const SORTS = [
  { value: "recent", label: "Most recent" },
  { value: "oldest", label: "Oldest first" },
]
const PAGES = 10

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl print:break-inside-avoid">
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


const FEATURED = {
  category: "Design",
  title: "Improve your design skills: Develop an “eye” for design",
  excerpt: "Tools and trends change, but good design is timeless. Learn how to quickly develop an “eye” for design.",
  href: "#develop-an-eye-for-design",
  author: "Amélie Laurent",
  initials: "AL",
  date: "10 April 2027",
  dateTime: "2027-04-10",
  tags: [
    { label: "Design", href: "#tag-design" },
    { label: "Research", href: "#tag-research" },
    { label: "Presentation", href: "#tag-presentation" },
  ],
}

function FeaturedArticle({ post }: { post: typeof FEATURED }) {
  return (
    <article className="group/post relative hidden aspect-[1240/734] rounded-2xl bg-overlay outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:block print:break-inside-avoid">
      {/* Lớp phủ trùm cả thẻ: link kéo dài (after) và viền focus ôm trọn thẻ, không chỉ phần chữ. */}
      <div className="absolute inset-0 flex flex-col justify-end">
        <div data-theme="dark" className="rounded-b-2xl bg-(image:--gradient-overlay-scrim) pt-12xl">
          <div className="flex flex-col gap-4xl p-5xl text-white">
            <div className="flex flex-col gap-md">
              <h2 className="flex items-start justify-between gap-2xl text-display-xs font-semibold">
                <a
                  href={post.href}
                  className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
                >
                  {post.title}
                </a>
                <ArrowUpRightIcon aria-hidden="true" className="mt-xs size-6 shrink-0 text-fg-white rtl:-scale-x-100" />
              </h2>
              <p className="text-md">{post.excerpt}</p>
            </div>
            <div className="flex flex-wrap items-start justify-between gap-4xl">
              <dl className="flex gap-5xl">
                <div className="flex flex-col gap-md">
                  <dt className="text-sm font-semibold">Written by</dt>
                  <dd className="flex items-center gap-md">
                    <Avatar size="lg">
                      <AvatarFallback>{post.initials}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">{post.author}</span>
                  </dd>
                </div>
                <div className="flex flex-col gap-md">
                  <dt className="text-sm font-semibold">Published on</dt>
                  <dd className="flex h-10 items-center text-md font-semibold">
                    <time dateTime={post.dateTime}>{post.date}</time>
                  </dd>
                </div>
              </dl>
              <div className="flex flex-col gap-md">
                <p className="text-sm font-semibold">File under</p>
                <ul className="flex h-10 flex-wrap items-center gap-md">
                  {post.tags.map((t) => (
                    <li key={t.href}>
                      <a
                        href={t.href}
                        className="relative z-10 inline-flex rounded-full px-md py-xxs text-xs font-medium text-fg-white outline-none inset-ring inset-ring-(--color-fg-white) focus-visible:shadow-focus-ring"
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

type BlogFeaturedProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  featured?: typeof FEATURED
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogFeatured({
  subheading = "Our blog",
  title = "Resources and insights",
  description = "The latest industry news, interviews, technologies, and resources.",
  featured = FEATURED,
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ...props
}: BlogFeaturedProps) {
  const [sort, setSort] = React.useState("recent")
  const [page, setPage] = React.useState(1)

  const visible = (category: string) =>
    posts
      .filter((p) => category === ALL || p.category === category)
      .sort((a, b) => (sort === "recent" ? b.dateTime.localeCompare(a.dateTime) : a.dateTime.localeCompare(b.dateTime)))

  const pageItems: (number | null)[] = [1, 2, 3, null, 8, 9, 10]

  return (
    <div data-slot="blog-featured" className={cn("bg-primary", className)} {...props}>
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
          <FeaturedArticle post={featured} />
          <div className="tablet:hidden">
            <BlogPostCard post={featured} />
          </div>
          <Tabs defaultValue={ALL} className="flex flex-col gap-7xl tablet:gap-8xl">
            <div className="flex flex-col gap-5xl tablet:flex-row tablet:items-center tablet:gap-5xl">
              <div className="min-w-0 tablet:flex-1">
                <TabsList type="line" size="lg" aria-label="Categories">
                  <TabsTrigger value={ALL}>View all</TabsTrigger>
                  {categories.map((c) => (
                    <TabsTrigger key={c} value={c}>
                      {c}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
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
            {[ALL, ...categories].map((category) => (
              <TabsContent key={category} value={category} className="flex-none">
                <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
                  {visible(category).map((p) => (
                    <li key={p.href} className="flex print:break-inside-avoid">
                      <BlogPostCard post={p} />
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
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
