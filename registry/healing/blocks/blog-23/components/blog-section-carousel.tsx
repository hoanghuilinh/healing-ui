"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/registry/healing/ui/carousel"
import { Link } from "@/registry/healing/ui/link"

// Block blog-23 (Figma Blog section 1398:5920, type carousel-layout-01): section blog có dải thẻ cuộn ngang.
// Đệm trên dưới 96 (mobile 64), các khối cách 64 (mobile 48). Đầu section trong khung 1280 lề 20 (mobile 16): chữ trái tối đa 768
// (nhãn Text md Semibold brand cách tiêu đề 12, tiêu đề Display md, mô tả Text xl cách 20), nút primary xl "View all posts" bên
// phải (mobile rộng đầy xuống cuối, cách 48). Dải thẻ dùng Carousel (APG: region, slide "1 of 9", ← → khi focus): bắt đầu thẳng
// mép trái khung, tràn tới mép phải màn hình; thẻ simple-04 rộng 384 (mobile 320) cách 32 (mobile 24): ảnh 3:2 có dải tác giả,
// ngày, chủ đề (đệm 20, mobile 16), tiêu đề Text lg, tóm tắt 2 dòng, Link "Read post". Dưới dải cách 32: hai nút mũi tên tròn 56
// (mobile 48) viền border-secondary cách 32 (mobile 16). Ảnh là ô nền bg-overlay tối để chữ trắng đủ tương phản.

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
  {
    category: "Software Development",
    title: "Building your API stack",
    excerpt:
      "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    href: "#building-your-api-stack",
    author: "Lana Steiner",
    initials: "LS",
    date: "18 Jan 2027",
    dateTime: "2027-01-18",
  },
  {
    category: "Leadership",
    title: "Leadership lessons from sports",
    excerpt:
      "Want to know the secrets of turning a struggling team into one that wins again and again?",
    href: "#bill-walsh-leadership-lessons",
    author: "Alec Whitten",
    initials: "AW",
    date: "17 Jan 2027",
    dateTime: "2027-01-17",
  },
  {
    category: "Product",
    title: "PM mental models",
    excerpt:
      "Mental models are simple expressions of complex processes or relationships.",
    href: "#pm-mental-models",
    author: "Demi Wilkinson",
    initials: "DW",
    date: "16 Jan 2027",
    dateTime: "2027-01-16",
  },
  {
    category: "Product",
    title: "What is wireframing?",
    excerpt:
      "Introduction to wireframing and its principles. Learn from the best in the industry.",
    href: "#what-is-wireframing",
    author: "Candice Wu",
    initials: "CW",
    date: "15 Jan 2027",
    dateTime: "2027-01-15",
  },
  {
    category: "Design",
    title: "How collaboration makes us better designers",
    excerpt:
      "Collaboration can make our teams stronger, and our individual designs better.",
    href: "#how-collaboration-makes-us-better-designers",
    author: "Natali Craig",
    initials: "NC",
    date: "14 Jan 2027",
    dateTime: "2027-01-14",
  },
  {
    category: "Software Development",
    title: "Our top 10 Javascript frameworks to use",
    excerpt:
      "JavaScript frameworks make development easy with extensive features and functionalities.",
    href: "#top-10-javascript-frameworks",
    author: "Drew Cano",
    initials: "DC",
    date: "13 Jan 2027",
    dateTime: "2027-01-13",
  },
  {
    category: "Customer Success",
    title: "Podcast: Creating a better CX Community",
    excerpt:
      "Starting a community doesn’t need to be complicated, but how do you get started?",
    href: "#podcast-better-cx-community",
    author: "Orlando Diggs",
    initials: "OD",
    date: "12 Jan 2027",
    dateTime: "2027-01-12",
  },
]

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex w-full flex-col gap-2xl">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-overlay outline-1 -outline-offset-1 outline-(--color-alpha-black-10) outline-solid">
        <div
          data-theme="dark"
          className="absolute inset-x-0 bottom-0 bg-(image:--gradient-overlay-shade)"
        >
          <div className="flex items-start justify-between gap-4xl bg-overlay-control p-2xl text-sm text-white shadow-[inset_0_1px_0_var(--color-border-overlay-card)] backdrop-blur-lg tablet:p-3xl forced-colors:border-t">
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
        <Link
          href={post.href}
          size="md"
          className="self-start"
          iconTrailing={<ArrowUpRightIcon className="rtl:-scale-x-100" />}
        >
          Read post<span className="sr-only">: {post.title}</span>
        </Link>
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

type BlogSectionCarouselProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  posts?: BlogPost[]
  allPostsHref?: string
}

export function BlogSectionCarousel({
  subheading = "Latest posts",
  title = "Healing UI blog",
  description = "Interviews, tips, guides, industry best practices, and news.",
  posts = POSTS,
  allPostsHref = "#blog",
  className,
  ...props
}: BlogSectionCarouselProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="blog-section-carousel"
      className={cn(
        "flex flex-col gap-7xl overflow-hidden bg-primary py-8xl tablet:gap-8xl tablet:py-10xl print:overflow-visible",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-start justify-between gap-5xl px-2xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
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
