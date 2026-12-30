import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

// Block blog-20 (Figma Blog section 1398:5920, type simple-center-aligned-02): section blog chữ giữa, bốn thẻ ngang hai cột.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16), các khối cách 64 (mobile 48). Đầu section chữ giữa tối đa 768:
// tiêu đề Display md Semibold (mobile 30), mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Lưới 2 cột từ desktop cách 32, hàng cách 48. Thẻ simple-01 ngang (tablet+): ảnh 320 x 213 bo 16 cách nội dung 16; chủ đề Text
// sm Semibold brand cách tiêu đề 8, tiêu đề Text lg Semibold, tóm tắt Text md (cách 4), tác giả Avatar lg 40 (cách 20). Mobile thẻ
// dọc (ảnh cao 240). Không có nút. Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry).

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
]

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl tablet:flex-row">
      <div aria-hidden="true" className="h-[240px] w-full shrink-0 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-solid outline-(--color-alpha-black-10) tablet:h-[213px] tablet:w-[min(320px,100%-240px)]" />
      <div className="flex min-w-0 flex-1 flex-col gap-3xl">
        <div className="flex flex-col gap-md">
          <p className="text-sm font-semibold text-brand-secondary">{post.category}</p>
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

type BlogSectionHorizontalProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
}

export function BlogSectionHorizontal({
  title = "Latest writings",
  description = "The latest news, technologies, and resources from our team.",
  posts = POSTS,
  className,
  ...props
}: BlogSectionHorizontalProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section-horizontal"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <h2 id={headingId} className="text-display-md font-semibold text-primary">
            {title}
          </h2>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ul className="grid grid-cols-1 gap-y-7xl desktop:grid-cols-2 desktop:gap-x-5xl">
          {posts.map((p) => (
            <li key={p.href} className="flex print:break-inside-avoid">
              <BlogPostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
