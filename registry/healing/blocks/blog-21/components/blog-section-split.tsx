import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"

// Block blog-21 (Figma Blog section 1398:5920, type split-layout-01): section blog chia hai bên, chữ và nút bên trái, hai thẻ bên phải.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Desktop: cột trái rộng 400 (nhãn Text md Semibold brand cách tiêu
// đề 12, tiêu đề Display md, mô tả Text lg cách 20, nút primary xl cách 32), cách cột phải 64; cột phải hai thẻ simple-02 cách 32.
// Mobile và tablet: chữ ở trên, thẻ xếp dọc cách 48, nút rộng đầy xuống cuối (cách 48). Thẻ simple-02: ảnh 3:2 (mobile cao 240)
// cách nội dung 16; nhãn kiểu Badge group badge-modern (chủ đề, thời gian đọc) cách tiêu đề 12; tiêu đề Text lg Semibold và mũi tên, tóm tắt Text
// md (desktop 3 dòng, mobile 2 dòng) cách 4; tác giả Avatar lg 40 cách 20. Ảnh là ô nền bg-tertiary.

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
    excerpt:
      "How do you create compelling presentations that wow your colleagues and impress your managers?",
    href: "#ux-review-presentations",
    author: "Olivia Rhye",
    initials: "OR",
    date: "20 Jan 2027",
    dateTime: "2027-01-20",
  },
  {
    category: "Product",
    title: "Project planning 101",
    excerpt:
      "Boards help streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
    href: "#migrating-to-linear",
    author: "Phoenix Baker",
    initials: "PB",
    date: "19 Jan 2027",
    dateTime: "2027-01-19",
  },
]

function ReadTimeBadge({ post }: { post: BlogPost }) {
  return (
    <p className="inline-flex h-7 w-fit max-w-full items-center gap-md rounded-lg bg-primary py-xs ps-xs pe-xl text-xs font-medium whitespace-nowrap text-secondary shadow-xs inset-ring inset-ring-(--color-border-primary) print:break-inside-avoid">
      <Badge
        type="modern"
        size="sm"
        color="brand"
        dot
        className="min-w-0 shrink [&_[data-slot=badge-dot]]:before:ring-3 forced-colors:[&_[data-slot=badge-dot]]:before:ring-0"
      >
        {post.category}
      </Badge>
      <span className="sr-only">, </span>
      {post.readTime ?? "8 min read"}
    </p>
  )
}

function PostTitle({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-col gap-xs">
      <h3 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
        <a
          href={post.href}
          className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:after:shadow-focus-ring"
        >
          {post.title}
        </a>
        <ArrowUpRightIcon
          aria-hidden="true"
          className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100"
        />
      </h3>
      <p className="line-clamp-2 text-md text-tertiary desktop:line-clamp-3">
        {post.excerpt}
      </p>
    </div>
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

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div
        aria-hidden="true"
        className="h-[240px] w-full bg-tertiary outline-1 -outline-offset-1 outline-(--color-alpha-black-10) outline-solid tablet:aspect-[3/2] tablet:h-auto"
      />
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

type BlogSectionSplitProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  allPostsHref?: string
}

export function BlogSectionSplit({
  subheading = "Latest",
  title = "From the blog",
  description = "The latest industry news, interviews, technologies, and resources.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionSplitProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  const action = (
    <Button
      size="xl"
      className="w-full desktop:w-auto"
      render={<a href={allPostsHref} />}
    >
      View all posts
    </Button>
  )
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section-split"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-5xl desktop:w-[400px] desktop:shrink-0">
          <div className="flex flex-col gap-2xl tablet:gap-3xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                {subheading}
              </p>
              <h2
                id={headingId}
                className="text-display-md font-semibold text-primary"
              >
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary">{description}</p>
          </div>
          <div className="hidden desktop:flex">{action}</div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-7xl print:block print:space-y-7xl">
          <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl">
            {posts.map((p) => (
              <li key={p.href} className="flex print:break-inside-avoid">
                <BlogPostCard post={p} />
              </li>
            ))}
          </ul>
          <div className="flex desktop:hidden">{action}</div>
        </div>
      </div>
    </section>
  )
}
