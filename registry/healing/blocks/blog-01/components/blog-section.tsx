import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"

// Block blog-01 (Figma Blog section 1398:5920, type simple-left-aligned-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16), hai khối cách 64 (mobile 48). Đầu trang chữ trái tối đa 768 (Display md Semibold 36, mobile 30; mô tả Text xl,
// mobile lg) và nút xl "View all posts" bên phải; mobile nút xuống cuối, rộng đầy, cách danh sách 48.
// Bài viết (Figma Blog post card simple-01 vertical): ảnh bo 16, tỉ lệ 3:2 (mobile cao 240) cách nội dung 16; chủ đề Text sm
// Semibold màu brand cách tiêu đề 8; tiêu đề Text lg Semibold và mũi tên 20 cách 16; tóm tắt Text md cách 4; tác giả
// (Avatar label group md: Avatar lg 40, tên Text sm Semibold, ngày Text sm) cách 20. Lưới 3 cột cách 32 (tablet 2 cột), mobile
// 1 cột cách 48. Cả thẻ bấm được qua link ở tiêu đề (lớp after phủ thẻ), nên trong thẻ chỉ có một điểm dừng Tab.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); thay bằng <img> khi có ảnh thật, giữ nguyên class: viền mờ 1 px vẽ bằng outline nên vẫn hiện trên ảnh.

type BlogPost = { category: string; title: string; excerpt: string; href: string; author: string; initials: string; date: string; dateTime: string }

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
]

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div aria-hidden="true" className="h-[240px] w-full rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:aspect-[3/2] tablet:h-auto" />
      <div className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">{post.category}</p>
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

type BlogSectionProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  /** Link "View all posts". */
  allPostsHref?: string
}

export function BlogSection({
  subheading = "Our blog",
  title = "Latest blog posts",
  description = "Tools and strategies modern teams need to help their companies grow.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  const viewAll = (extra: string) => (
    <Button size="xl" className={extra} render={<a href={allPostsHref} />}>
      View all posts
    </Button>
  )
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex items-start justify-between gap-5xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">{subheading}</p>
              <h2 id={headingId} className="text-display-md font-semibold text-primary">
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
          </div>
          {viewAll("hidden shrink-0 tablet:inline-flex")}
        </div>
        <div className="flex flex-col gap-7xl print:block print:space-y-7xl">
          <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl desktop:grid-cols-3">
            {posts.map((p) => (
              <li key={p.href} className="flex print:break-inside-avoid">
                <BlogPostCard post={p} />
              </li>
            ))}
          </ul>
          {viewAll("w-full tablet:hidden")}
        </div>
      </div>
    </section>
  )
}
