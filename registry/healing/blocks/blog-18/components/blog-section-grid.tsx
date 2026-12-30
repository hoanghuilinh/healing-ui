import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Link } from "@/registry/healing/ui/link"

// Block blog-18 (Figma Blog section 1398:5920, type simple-left-aligned-02): section blog lưới hai cột thẻ lớn.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16), các khối cách 64 (mobile 48). Đầu section chữ trái tối đa 768:
// tiêu đề Display md Semibold (mobile 30), mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Lưới 2 cột thẻ simple-04 cách 32, hàng cách 48 (mobile 1 cột): ảnh 3:2 (mobile cao 240) có dải kính tối ở đáy (nền đen 60%,
// viền trên trắng 30%, mờ nền 24), chữ trắng Text sm (tác giả Semibold và ngày bên trái, chủ đề bên phải); dưới ảnh
// cách 16: tiêu đề Text lg Semibold, tóm tắt Text md (cách 4), Link md "Read post" có mũi tên (cách 20).
// Nút Button primary xl "View all posts" căn phải, cách lưới 80 (mobile 48, rộng đầy).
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
]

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
          <h3 className="text-lg font-semibold text-primary">{post.title}</h3>
          <p className="line-clamp-2 text-md text-tertiary">{post.excerpt}</p>
        </div>
        <Link href={post.href} size="md" className="self-start" iconTrailing={<ArrowUpRightIcon className="rtl:-scale-x-100" />}>
          Read post<span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  )
}

type BlogSectionGridProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  allPostsHref?: string
}

export function BlogSectionGrid({
  title = "From the blog",
  description = "The latest industry news, interviews, technologies, and resources.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionGridProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section-grid"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <h2 id={headingId} className="text-display-md font-semibold text-primary">
            {title}
          </h2>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="flex flex-col gap-7xl tablet:gap-8xl print:block print:space-y-7xl">
          <ul className="grid grid-cols-1 gap-y-7xl tablet:grid-cols-2 tablet:gap-x-5xl">
            {posts.map((p) => (
              <li key={p.href} className="flex print:break-inside-avoid">
                <BlogPostCard post={p} />
              </li>
            ))}
          </ul>
          <div className="flex justify-end tablet:pt-2xl">
            <Button size="xl" className="w-full tablet:w-auto" render={<a href={allPostsHref} />}>
              View all posts
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
