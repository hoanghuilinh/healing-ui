"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import { Button } from "@/registry/healing/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/registry/healing/ui/carousel"

// Block blog-24 (Figma Blog section 1398:5920, type carousel-layout-02): section blog có dải thẻ cuộn ngang, thẻ có hàng tag.
// Bố cục như blog-23 (không có nhãn trên tiêu đề): đầu section chữ trái tối đa 768, nút "View all posts" bên phải (mobile rộng
// đầy xuống cuối); dải thẻ Carousel bắt đầu thẳng mép trái khung, tràn tới mép phải màn hình. Thẻ simple-03 rộng 384 (mobile 320)
// cách 32 (mobile 24): ảnh 3:2 bo 16, "Tác giả • ngày" Text sm Semibold brand, tiêu đề Text lg và mũi tên, tóm tắt Text md, hàng
// tag Badge md outline-pill (cách 24). Hai nút mũi tên tròn 56 (mobile 48) viền border-secondary dưới dải, cách 32.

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
    excerpt:
      "How do you create compelling presentations that wow your colleagues and impress your managers?",
    href: "#ux-review-presentations",
    author: "Olivia Rhye",
    date: "20 Jan 2027",
    dateTime: "2027-01-20",
    tags: [
      { label: "Design", color: "brand" },
      { label: "Research", color: "indigo" },
      { label: "Presentation", color: "pink" },
    ],
  },
  {
    title: "Project planning 101",
    excerpt:
      "Boards help streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
    href: "#migrating-to-linear",
    author: "Phoenix Baker",
    date: "19 Jan 2027",
    dateTime: "2027-01-19",
    tags: [
      { label: "Product", color: "sky" },
      { label: "Tools", color: "pink" },
      { label: "SaaS", color: "pink" },
    ],
  },
  {
    title: "Building your API stack",
    excerpt:
      "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    href: "#building-your-api-stack",
    author: "Lana Steiner",
    date: "18 Jan 2027",
    dateTime: "2027-01-18",
    tags: [
      { label: "Software Development", color: "success" },
      { label: "Tools", color: "pink" },
    ],
  },
  {
    title: "Leadership lessons from sports",
    excerpt:
      "Want to know the secrets of turning a struggling team into one that wins again and again?",
    href: "#bill-walsh-leadership-lessons",
    author: "Alec Whitten",
    date: "17 Jan 2027",
    dateTime: "2027-01-17",
    tags: [
      { label: "Leadership", color: "brand" },
      { label: "Management", color: "slate" },
    ],
  },
]

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/post relative flex w-full flex-col gap-2xl">
      <div
        aria-hidden="true"
        className="aspect-[3/2] w-full shrink-0 rounded-2xl bg-tertiary outline-1 -outline-offset-1 outline-(--color-alpha-black-10) outline-solid"
      />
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
              <ArrowUpRightIcon
                aria-hidden="true"
                className="mt-xs size-5 shrink-0 text-fg-quaternary group-hover/post:text-fg-quaternary-hover rtl:-scale-x-100"
              />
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

const ARROW =
  "inline-flex size-12 items-center justify-center rounded-full text-fg-quaternary inset-ring inset-ring-(--color-border-secondary) outline-none hover:bg-primary-hover hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent aria-disabled:hover:text-fg-quaternary tablet:size-14 [&_svg]:size-5 tablet:[&_svg]:size-6"

/** Hai nút mũi tên dưới dải thẻ (Figma button-arrow): tròn 48 (tablet+ 56) viền border-secondary, cách nhau 16 (tablet+ 32). */
function PostArrows() {
  const { canPrevious, canNext, scrollPrevious, scrollNext, labels } =
    useCarousel()
  return (
    <div className="flex gap-2xl ps-(--inset) tablet:gap-5xl print:hidden">
      <button
        type="button"
        aria-label={labels.previous}
        aria-disabled={!canPrevious || undefined}
        onClick={() => canPrevious && scrollPrevious()}
        className={ARROW}
      >
        <ArrowLeftIcon className="rtl:-scale-x-100" aria-hidden />
      </button>
      <button
        type="button"
        aria-label={labels.next}
        aria-disabled={!canNext || undefined}
        onClick={() => canNext && scrollNext()}
        className={ARROW}
      >
        <ArrowRightIcon className="rtl:-scale-x-100" aria-hidden />
      </button>
    </div>
  )
}

type BlogSectionCarouselTagsProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  allPostsHref?: string
}

export function BlogSectionCarouselTags({
  title = "Latest writings",
  description = "The latest news, technologies, and resources from our team.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionCarouselTagsProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section-carousel-tags"
      className={cn(
        "flex flex-col gap-7xl overflow-hidden bg-primary py-8xl tablet:gap-8xl tablet:py-10xl print:overflow-visible",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-start justify-between gap-5xl px-2xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <h2
            id={headingId}
            className="text-display-md font-semibold text-primary"
          >
            {title}
          </h2>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <Button
          size="xl"
          className="hidden shrink-0 tablet:inline-flex"
          render={<a href={allPostsHref} />}
        >
          View all posts
        </Button>
      </div>
      <div className="flex flex-col gap-7xl">
        <Carousel
          aria-label="Blog posts"
          className="gap-y-5xl [--inset:max(16px,calc((100%_-_1280px)/2_+_16px))] tablet:[--inset:max(20px,calc((100%_-_1280px)/2_+_20px))] [&_[data-slot=carousel-content]]:-my-xs [&_[data-slot=carousel-content]]:scroll-ps-(--inset) [&_[data-slot=carousel-content]]:rounded-none [&_[data-slot=carousel-content]]:bg-transparent [&_[data-slot=carousel-content]]:py-xs"
        >
          <CarouselContent className="gap-3xl px-(--inset) tablet:gap-5xl">
            {posts.map((p) => (
              <CarouselItem
                key={p.href}
                className="flex basis-[320px] tablet:basis-[384px]"
              >
                <BlogPostCard post={p} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <PostArrows />
        </Carousel>
        <div className="px-2xl tablet:hidden">
          <Button
            size="xl"
            className="w-full"
            render={<a href={allPostsHref} />}
          >
            View all posts
          </Button>
        </div>
      </div>
    </section>
  )
}
