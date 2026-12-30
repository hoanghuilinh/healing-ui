import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import { Button } from "@/registry/healing/ui/button"

// Block blog-19 (Figma Blog section 1398:5920, type simple-center-aligned-01): section blog chữ giữa, ba thẻ có hàng tag.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16), các khối cách 64 (mobile 48). Đầu section chữ giữa tối đa 768:
// nhãn Text md Semibold brand (mobile sm) cách tiêu đề 12, tiêu đề Display md Semibold (mobile 30), mô tả Text xl (mobile lg)
// cách 20 (mobile 16). Lưới 3 cột thẻ simple-03 cách 32 (tablet 2, mobile 1 cột cách 48). Thẻ simple-03: ảnh 3:2 bo 16 (mobile
// cao 240) cách nội dung 16; "Tác giả • ngày" Text sm Semibold brand cách tiêu đề 8; tiêu đề Text lg Semibold và mũi tên, tóm tắt
// Text md (cách 4); hàng tag Badge md outline-pill nhiều màu cách 24. Nút primary xl "View all posts" giữa (mobile rộng đầy).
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
]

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
            <h3 className="flex items-start justify-between gap-2xl text-lg font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
              <ArrowUpRightIcon aria-hidden="true" className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100" />
            </h3>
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

type BlogSectionCenteredProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  allPostsHref?: string
}

export function BlogSectionCentered({
  subheading = "Latest posts",
  title = "Healing UI blog",
  description = "Interviews, tips, guides, industry best practices, and news.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionCenteredProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section-centered"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
            <h2 id={headingId} className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="flex flex-col gap-7xl tablet:gap-8xl print:block print:space-y-7xl">
          <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
            {posts.map((p) => (
              <li key={p.href} className="flex print:break-inside-avoid">
                <BlogPostCard post={p} />
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <Button size="xl" className="w-full tablet:w-auto" render={<a href={allPostsHref} />}>
              View all posts
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
