import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"

// Block blog-22 (Figma Blog section 1398:5920, type split-layout-02): section blog chia hai bên, chữ và nút bên trái, hai thẻ
// ngang xếp dọc bên phải. Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Desktop: cột trái rộng 400 (tiêu đề Display
// md, mô tả Text lg cách 20, nút primary xl cách 32), cách cột phải 64; cột phải hai thẻ simple-01 ngang cách 48 (ảnh 3:2 và nội
// dung chia đôi, cách 16). Mobile: chữ ở trên, thẻ dọc (ảnh cao 240) cách 48, nút rộng đầy xuống cuối. Thẻ: chủ đề Text sm
// Semibold brand cách tiêu đề 8, tiêu đề Text lg Semibold, tóm tắt Text md 2 dòng (cách 4), tác giả Avatar lg 40 (cách 20).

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

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl tablet:flex-row">
      <div
        aria-hidden="true"
        className="h-[240px] w-full shrink-0 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-(--color-alpha-black-10) outline-solid tablet:aspect-[3/2] tablet:h-auto tablet:w-auto tablet:min-w-0 tablet:flex-1"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-3xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">
            {post.category}
          </p>
          <div className="flex flex-col gap-xs">
            <h3 className="text-lg font-semibold text-primary">
              <a
                href={post.href}
                className="rounded-xs outline-none after:absolute after:inset-0 after:z-1 after:rounded-2xl after:content-[''] focus-visible:after:shadow-focus-ring"
              >
                {post.title}
              </a>
            </h3>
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

type BlogSectionSplitListProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  allPostsHref?: string
}

export function BlogSectionSplitList({
  title = "From the blog",
  description = "The latest industry news, interviews, technologies, and resources.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionSplitListProps) {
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
      data-slot="blog-section-split-list"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-5xl desktop:w-[400px] desktop:shrink-0">
          <div className="flex flex-col gap-2xl tablet:gap-3xl">
            <h2
              id={headingId}
              className="text-display-md font-semibold text-primary"
            >
              {title}
            </h2>
            <p className="text-lg text-tertiary">{description}</p>
          </div>
          <div className="hidden desktop:flex">{action}</div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-7xl">
          <ul className="flex flex-col gap-7xl">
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
