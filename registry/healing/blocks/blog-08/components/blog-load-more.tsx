"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"

// Block blog-08 (Figma Blog page header 1398:3259, type simple-04): trang blog đầu trang brand, nút "Load more".
// Đầu trang nền bg-brand-section, chữ on-brand, chữ giữa, đệm trên dưới 96 (mobile 64); ô đăng ký email (Input lg cao 48, gợi ý
// surface on-brand, nút xl "Subscribe") rộng 448 cách chữ 48 (mobile 32, xếp dọc).
// Phần bài: đệm trên dưới 96 (mobile 64), lưới 3 cột cách 32, hàng cách 48 (tablet 2, mobile 1 cột, 6 bài); thẻ Blog post
// card simple-04 như blog-04 (dải kính tối ở đáy ảnh, Link "Read post"). Nút Button secondary xl "Load more" có
// mũi tên xuống, giữa, cách lưới 64 (mobile 48): bấm thì hiện thêm bài (mobile hiện cả các bài đang ẩn), báo qua role status, focus chuyển tới bài mới đầu tiên.
// Ảnh là ô nền bg-overlay tối để chữ trắng đủ tương phản khi chưa có ảnh thật.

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

const MORE_POSTS: BlogPost[] = [
  {
    category: "Design",
    title: "Running better design critiques",
    excerpt: "Feedback sessions work best with a clear goal, a small group, and a shared way to talk about trade-offs.",
    href: "#better-design-critiques",
    author: "Sienna Hewitt",
    initials: "SH",
    date: "11 Jan 2027",
    dateTime: "2027-01-11",
  },
  {
    category: "Product",
    title: "Writing release notes people read",
    excerpt: "Short, specific, and focused on what changed for the reader. A simple template for every release.",
    href: "#release-notes",
    author: "Koray Okumus",
    initials: "KO",
    date: "10 Jan 2027",
    dateTime: "2027-01-10",
  },
  {
    category: "Software Development",
    title: "Testing interfaces with real keyboards",
    excerpt: "Tab through every flow before shipping. Most accessibility bugs show up in the first five minutes.",
    href: "#testing-with-keyboards",
    author: "Ammar Foley",
    initials: "AF",
    date: "9 Jan 2027",
    dateTime: "2027-01-09",
  },
]

// Figma mobile: 6 bài trước khi bấm Load more (desktop 9).
const MOBILE_POSTS = 6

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
        <FieldDescription surface="on-brand">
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
      <p role="status" className="text-sm text-secondary-on-brand empty:hidden">
        {done ? "Thanks for subscribing. Check your inbox to confirm." : ""}
      </p>
    </form>
  )
}

type BlogLoadMoreProps = React.ComponentProps<"div"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  morePosts?: BlogPost[]
}

export function BlogLoadMore({
  subheading = "Resources",
  title = "Healing UI blog",
  description = "Tools and strategies modern teams need to help their companies grow.",
  posts = POSTS,
  morePosts = MORE_POSTS,
  className,
  ...props
}: BlogLoadMoreProps) {
  const [expanded, setExpanded] = React.useState(false)
  const listRef = React.useRef<HTMLUListElement>(null)
  const list = expanded ? [...posts, ...morePosts] : posts

  // Nút biến mất sau khi bấm: chuyển focus tới link của bài mới đầu tiên để người dùng bàn phím không mất chỗ.
  const loadMore = () => {
    setExpanded(true)
    requestAnimationFrame(() => listRef.current?.querySelectorAll<HTMLAnchorElement>("article a")[posts.length]?.focus())
  }

  return (
    <div data-slot="blog-load-more" className={cn("bg-primary", className)} {...props}>
      <header data-theme="brand" className="bg-brand-section py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:gap-7xl tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-secondary-on-brand tablet:text-md">{subheading}</p>
              <h1 className="text-display-lg font-semibold text-primary-on-brand">{title}</h1>
            </div>
            <p className="text-lg text-tertiary-on-brand tablet:text-xl">{description}</p>
          </div>
          <EmailCapture />
        </div>
      </header>
      <section aria-label="Posts" className="py-8xl tablet:py-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl print:block print:space-y-7xl">
          <ul ref={listRef} className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
            {list.map((p, i) => (
              <li key={p.href} className={cn("flex print:break-inside-avoid", !expanded && i >= MOBILE_POSTS && "hidden print:flex tablet:flex print:break-inside-avoid")}>
                <BlogPostCard post={p} />
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center">
            {expanded ? null : (
              <Button hierarchy="secondary" size="xl" iconLeading={<ArrowDownIcon />} onClick={loadMore}>
                Load more
              </Button>
            )}
            <p role="status" className="text-sm text-tertiary empty:hidden">
              {expanded ? `Showing all ${list.length} posts.` : ""}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
