"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

// Block blog-16 (Figma Blog page header 1398:3259, type alt-layout-03): thư viện bài viết có bài nổi bật, tab lọc chủ đề kèm
// ô tìm kiếm và nút "Load more".
// Đầu trang chữ trái (Display lg, mô tả Text xl, mobile lg), đệm trên dưới 96 (mobile 64); ô đăng ký email (Input lg cao 48
// kèm gợi ý, nút xl "Get started") rộng 448 cách chữ 48 (mobile 32, xếp dọc). Phần bài không đệm trên, đệm dưới 96 (mobile 64).
// Bài nổi bật (desktop): ảnh cao 424 bo 16 (rộng phần còn lại) cách nội dung 32; nội dung rộng 360: Badge group brand, tiêu đề
// Display xs và tóm tắt Text md (cách 8, cách Badge 16), tác giả Avatar lg 40 (cách 24). Dưới desktop là thẻ đầu của lưới.
// Cách 64: hàng Tabs pill-brand lg (lọc theo tag) và ô tìm Input lg rộng 280 cách 32; mobile chỉ ô tìm rộng đầy (Figma).
// Lưới 3 cột thẻ simple-03 cách 32, hàng cách 48 (tablet 2, mobile 1 cột), cách hàng tab 48; mobile 6 thẻ kể cả bài nổi bật.
// Nút Button secondary xl "Load more" có mũi tên xuống, giữa (mobile rộng đầy), cách lưới 64 (mobile 48): bấm thì hiện thêm
// bài, báo qua role status, focus chuyển tới bài mới đầu tiên.
// Thẻ simple-03: ảnh 3:2 bo 16 (mobile cao 240); "Tác giả • ngày" brand; tiêu đề Text lg và mũi tên; hàng tag Badge md.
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

const ALL = "all"
const CATEGORIES = ["Design", "Product", "Software Development", "Customer Success"]
// Figma: 6 bài trên lưới trước khi bấm Load more; mobile 6 thẻ kể cả bài nổi bật nên lưới chỉ 5.
const INITIAL = 6
const MOBILE_POSTS = 5

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)

// Badge group pill-color brand dựng tĩnh (Badge group là nút, không lồng trong thẻ có link).
function ReadTimeBadge({ label }: { label: string }) {
  return (
    <p className="inline-flex h-7 w-fit max-w-full items-center gap-md rounded-full bg-utility-brand-50 py-xs pe-xl ps-xs text-xs font-medium whitespace-nowrap text-utility-brand-700 inset-ring inset-ring-utility-brand-200 print:break-inside-avoid">
      <Badge type="outline-pill" size="sm" color="brand" className="min-w-0 shrink">
        {label}
      </Badge>
      <span className="sr-only">, </span>8 min read
    </p>
  )
}

// Bài nổi bật (desktop): ảnh bên trái, nội dung rộng 360 bên phải.
function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative hidden w-full gap-5xl desktop:flex">
      <div aria-hidden="true" className="h-[424px] min-w-0 flex-1 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10)" />
      <div className="flex w-[360px] shrink-0 flex-col gap-4xl">
        <div className="flex flex-col gap-2xl">
          <ReadTimeBadge label={post.tags[0]?.label ?? "Blog"} />
          <div className="flex flex-col gap-md">
            <h2 className="text-display-xs font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
            </h2>
            <p className="text-md text-tertiary">{post.excerpt}</p>
          </div>
        </div>
        <div className="flex items-center gap-md">
          <Avatar size="lg">
            <AvatarFallback>{initials(post.author)}</AvatarFallback>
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

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div aria-hidden="true" className="h-[240px] w-full shrink-0 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto" />
      <div className="flex min-w-0 flex-1 flex-col gap-4xl">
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

type BlogFeaturedTabsProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  categories?: string[]
}

export function BlogFeaturedTabs({
  subheading = "Blog",
  title = "Resource library",
  description = "Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  posts = POSTS,
  categories = CATEGORIES,
  className,
  ref,
  ...props
}: BlogFeaturedTabsProps) {
  const [query, setQuery] = React.useState("")
  const [expanded, setExpanded] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => rootRef.current!, [])
  const [featured, ...rest] = posts

  const visible = (category: string) => {
    const q = query.trim().toLowerCase()
    return rest.filter(
      (p) =>
        (category === ALL || p.tags.some((t) => t.label === category)) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
    )
  }

  // Nút biến mất sau khi bấm: chuyển focus tới link của bài mới đầu tiên trong panel đang mở.
  const loadMore = () => {
    setExpanded(true)
    requestAnimationFrame(() =>
      rootRef.current?.querySelector<HTMLAnchorElement>("[role=tabpanel]:not([hidden]) [data-first-more] a")?.focus()
    )
  }

  return (
    <div ref={rootRef} data-slot="blog-featured-tabs" className={cn("bg-primary", className)} {...props}>
      <header className="py-8xl tablet:py-10xl">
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
      <section aria-label="Posts" className="pb-8xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
          {featured ? <FeaturedCard post={featured} /> : null}
          <Tabs defaultValue={ALL} className="flex flex-col gap-7xl">
            <div className="flex flex-col gap-5xl tablet:flex-row tablet:items-center">
              <div className="hidden min-w-0 tablet:block tablet:flex-1">
                <TabsList type="pill-brand" size="lg" aria-label="Categories" className="w-fit">
                  <TabsTrigger value={ALL}>View all</TabsTrigger>
                  {categories.map((c) => (
                    <TabsTrigger key={c} value={c}>
                      {c}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              <InputGroup size="lg" className="tablet:w-[280px] tablet:shrink-0">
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
            {[ALL, ...categories].map((category) => {
              const list = visible(category)
              const shown = expanded ? list : list.slice(0, INITIAL)
              const withFeatured = featured && category === ALL && !query.trim()
              return (
                <TabsContent key={category} value={category} className="flex-none">
                  {list.length === 0 ? <p className="py-5xl text-center text-md text-tertiary">No posts match your search.</p> : null}
                  <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
                    {withFeatured ? (
                      <li className="flex desktop:hidden print:break-inside-avoid">
                        <BlogPostCard post={featured} />
                      </li>
                    ) : null}
                    {shown.map((p, i) => (
                      <li
                        key={p.href}
                        data-first-more={i === INITIAL ? "" : undefined}
                        className={cn("flex print:break-inside-avoid", !expanded && i >= MOBILE_POSTS && "hidden print:flex tablet:flex print:break-inside-avoid")}
                      >
                        <BlogPostCard post={p} />
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              )
            })}
          </Tabs>
          <div className="flex flex-col items-center">
            {expanded ? null : (
              <Button hierarchy="secondary" size="xl" iconLeading={<ArrowDownIcon />} className="w-full tablet:w-auto" onClick={loadMore}>
                Load more
              </Button>
            )}
            <p role="status" className="text-sm text-tertiary empty:hidden">
              {expanded ? "Showing all posts." : ""}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
