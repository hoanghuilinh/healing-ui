"use client"

import * as React from "react"
import BookIcon from "@healing-icons/react/outline/book"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import CurrencyDollarIcon from "@healing-icons/react/outline/currency-dollar"
import Flag6Icon from "@healing-icons/react/outline/flag-6"
import FolderIcon from "@healing-icons/react/outline/folder"
import MessageSmileIcon from "@healing-icons/react/outline/message-smile"
import MsgIcon from "@healing-icons/react/outline/msg"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import Sparkle2Icon from "@healing-icons/react/outline/sparkle-2"
import SquareCodeIcon from "@healing-icons/react/outline/square-code"
import UsersIcon from "@healing-icons/react/outline/users"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"

import { cn } from "@/registry/healing/lib/utils"
import {
  CLAMP,
  ImageSlot,
  LINK_ROW,
  PRODUCTS,
  Section,
  SectionHeading,
  USE_CASES,
  type Item,
} from "@/registry/healing/blocks/navbar-02/components/nav-panels"
import {
  SiteHeader,
  type NavEntry,
} from "@/registry/healing/blocks/navbar-01/components/site-header"
import { Button } from "@/registry/healing/ui/button"
import { Link } from "@/registry/healing/ui/link"
import { NavigationMenuLink } from "@/registry/healing/ui/navigation-menu"

// Block navbar-11 đến 20 (Figma Full-width header navigation 1287:2392, 10 type). Thanh như navbar-01 (SiteHeader fullWidth):
// mục Resources mở panel rộng bằng màn hình ngay dưới thanh, nền bg-primary, bóng lg; nội dung trong khung 1280 lề 20.
// floating-*: thanh nổi; panel là thẻ 1240 bo 16, viền, bóng lg, cách thanh 12.
// Mục có icon brand 20 (mô tả hai dòng, cao 88) hoặc featured icon 40 (cao 66 hoặc 86; tiêu đề cách mô tả 2). Thẻ bài viết: ảnh
// 144 x 88, tiêu đề và mô tả tối đa hai dòng. Thẻ video: ảnh 176 x 99 có nút phát (hình minh hoạ), link "Watch video".
// Mobile (Figma breakpoint mobile, mobileSubnavOpen): panel nằm thẳng trong danh sách menu, các cột xếp dọc; mục icon brand chỉ
// còn tiêu đề; chân (footer) của panel ẩn. Ảnh là ô nền (bg-tertiary); thay bằng ảnh thật.
// Figma có dấu gạch ngang dài trong mô tả mẫu ("Jump right in", giữa hai vế): code dùng dấu hai chấm. Figma viết "Sythesize":
// code sửa thành "Synthesize".

export type NavbarFullWidthType =
  | "2-col-with-sidebar"
  | "2-col-with-links"
  | "blog-posts-with-sidebar"
  | "4-col-with-footer"
  | "blog-posts-with-footer"
  | "floating-blog-posts-with-footer"
  | "3-col-with-sidebar"
  | "4-col-slim-with-footer"
  | "floating-4-col-slim-with-footer"
  | "floating-2-col-with-sidebar"

const BLOG: Item = {
  title: "Blog",
  description: "The latest industry new and guides curated by our expert team.",
  href: "#blog",
  icon: <BookIcon />,
}
const STORIES: Item = {
  title: "Customer stories",
  description:
    "Learn how our customers are using Healing UI to 10x their growth.",
  href: "#stories",
  icon: <Sparkle2Icon />,
}
const VIDEOS: Item = {
  title: "Video tutorials",
  description: "Get up and running on our newest features and in-depth guides.",
  href: "#videos",
  icon: <CirclePlayIcon />,
}
const DOCS: Item = {
  title: "Documentation",
  description:
    "In-depth articles on our tools and technologies to empower teams.",
  href: "#docs",
  icon: <SquareCodeIcon />,
}
const RESOURCES = [BLOG, STORIES, VIDEOS, DOCS]

const ABOUT = { title: "About us", href: "#about", icon: <Flag6Icon /> }
const PRESS = { title: "Press", href: "#press", icon: <MsgIcon /> }
const CAREERS = {
  title: "Careers",
  href: "#careers",
  icon: <UsersIcon />,
  badge: "We’re hiring!",
  badgeColor: "success" as const,
}
const LEGAL = { title: "Legal", href: "#legal", icon: <FolderIcon /> }

/** Company, mô tả dài (2-col-with-sidebar). */
const COMPANY: Item[] = [
  {
    ...ABOUT,
    description:
      "Learn about the company, our team, and what we’re working towards.",
  },
  {
    ...PRESS,
    description: "News and writings, press releases, and press resources.",
  },
  {
    ...CAREERS,
    description:
      "We’re always looking for talented people. Join our remote team!",
  },
  {
    ...LEGAL,
    description:
      "Our company information, licensing information, terms, and privacy policy.",
  },
]
/** Company ba mục (2-col-with-links, 3-col-with-sidebar). */
const COMPANY_3: Item[] = [
  {
    ...ABOUT,
    description: "Learn about our team and what we’re working towards.",
  },
  ...COMPANY.slice(1, 3),
]
/** Company mô tả ngắn, featured icon (4-col-with-footer). */
const COMPANY_SHORT: Item[] = [
  { ...ABOUT, description: "Learn about our story." },
  { ...PRESS, description: "News and press resources." },
  { ...CAREERS, description: "Join our remote team!" },
  { ...LEGAL, description: "Licensing, terms, and privacy." },
]
/** Company slim (4-col-slim-with-footer): một hàng bốn mục featured icon. */
const COMPANY_SLIM: Item[] = [
  ...COMPANY_3.slice(0, 1),
  {
    ...PRESS,
    description: "News and writings, press releases, and resources.",
  },
  {
    ...CAREERS,
    description: "We’re always looking for talented people. Join our team!",
  },
  {
    ...LEGAL,
    description: "Licensing and reseller docs, terms, and privacy policy.",
  },
]
const RESOURCES_SHORT: Item[] = [
  { ...BLOG, description: "The latest industry news." },
  { ...STORIES, description: "Learn how our customers." },
  { ...VIDEOS, description: "New features and techniques." },
  { ...DOCS, description: "All the boring stuff." },
]
const USE_CASES_LONG: Item[] = [
  {
    title: "Convert",
    description: "Analyze conversion rates and improve your sales.",
    href: "#convert",
    icon: <CircleCheckIcon />,
  },
  {
    title: "Engage",
    description: "Measure active usage and target areas of improvement.",
    href: "#engage",
    icon: <MessageSmileIcon />,
  },
  {
    title: "Retain",
    description: "Find retention drivers and make your customers smile.",
    href: "#retain",
    icon: <CircleDollarIcon />,
  },
]

const CATEGORIES = [
  "Design",
  "Product",
  "Data analytics",
  "Marketing & growth",
  "Customer success",
  "Team collaboration",
]

const GET_STARTED = [
  "Setup 101",
  "Adding users",
  "Video tutorials",
  "Libraries and SDKs",
  "Adding plugins",
  "Dashboard templates",
]

const POSTS = [
  {
    title: "Auto Layout explained",
    description:
      "Jump right in: get an overview of the basics and fundamentals of auto-layout so you can start right away.",
  },
  {
    title: "Top techniques to level up your product design",
    description:
      "The latest best practices and tips from the best in the industry. Learn how to level up your product design.",
  },
  {
    title: "Synthesize data like a pro through affinity diagramming",
    description:
      "Synthesis is the mysterious rabbit hole that all data scientists have to learn eventually. Make it simple.",
  },
  {
    title: "Streamline your user research process",
    description:
      "As a user research team of 5 UX researchers, we quickly realized that we’ll need to set up a process.",
  },
  {
    title: "How to embrace inclusivity in UX research",
    description:
      "In user experience research, your main job is to consider the user: every user, regardless of background.",
  },
  {
    title: "The anatomy of great storytelling",
    description:
      "Storytelling is everywhere, but great storytelling is rare. Hears how to master it.",
  },
  {
    title: "How to write copy that converts",
    description:
      "Improve your conversion rates and close more sales with these advanced copywriting tips.",
  },
  {
    title: "How to create a powerful design presentation",
    description:
      "How to create a powerful design presentation that gets everyone on board with your ideas.",
  },
  {
    title: "How to communicate the value of design",
    description:
      "How do you measure and communicate the impact and value of design to your stakeholders?",
  },
].map((post, i) => ({ ...post, href: `#post-${i + 1}` }))

const VIDEO_CARDS = [
  {
    title: "How to get started",
    description:
      "Jump right in: get an overview of the basics and get started on building straight away.",
    href: "#video-get-started",
  },
  {
    title: "Advanced features",
    description:
      "Once you’re ready, learn more about advanced analytics, features and shortcuts.",
    href: "#video-advanced",
  },
]

/** Khung nội dung 1280 lề 20 giữa panel. */
function Container({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-3xl", className)}>
      {children}
    </div>
  )
}

/** Thẻ panel nổi (floating-*): 1240, bo 16, viền, bóng lg, cách thanh 12. */
function FloatingCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="pt-xl">
      <Container>
        <div
          className={cn(
            // Viền vẽ bằng outline lệch vào trong (Figma stroke inside, không cộng vào kích thước).
            "overflow-hidden rounded-2xl bg-primary shadow-lg outline -outline-offset-1 outline-(--color-border-secondary-alt)",
            className
          )}
        >
          {children}
        </div>
      </Container>
    </div>
  )
}

/** Ảnh video tạm có nút phát ở giữa (hình minh hoạ). */
function VideoThumb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-tertiary",
        className
      )}
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-overlay-control text-fg-white backdrop-blur-sm">
        <MediaPlayIcon className="size-5" />
      </span>
    </div>
  )
}

/** Thẻ video (Nav menu item card video-card): ảnh 176 x 99, tiêu đề, mô tả, link Watch video. Mobile xếp dọc. */
function VideoCard({
  video,
  mobile,
}: {
  video: (typeof VIDEO_CARDS)[number]
  mobile: boolean
}) {
  return (
    <div
      className={cn(
        "flex gap-xl rounded-md p-xl text-sm",
        mobile ? "flex-col" : "items-start"
      )}
    >
      <VideoThumb
        className={mobile ? "aspect-video w-[240px]" : "h-[99px] w-[176px]"}
      />
      <div className="flex min-w-0 flex-col gap-xl">
        <div className="flex flex-col gap-xs">
          <p className="font-semibold text-primary">{video.title}</p>
          <p className="line-clamp-2 text-tertiary">{video.description}</p>
        </div>
        <Link href={video.href} iconLeading={<CirclePlayIcon />}>
          Watch video
        </Link>
      </div>
    </div>
  )
}

/** Thẻ bài viết (Nav menu item card image-card): ảnh 144 x 88, tiêu đề và mô tả tối đa hai dòng. */
function PostCard({
  post,
  mobile,
}: {
  post: (typeof POSTS)[number]
  mobile: boolean
}) {
  if (mobile) {
    return (
      <a href={post.href} className={cn(LINK_ROW, "flex-col")}>
        <ImageSlot className="aspect-[16/9] w-full" />
        <span className="flex min-w-0 flex-col gap-xs">
          <span className="font-semibold">{post.title}</span>
          <span className="line-clamp-2 text-tertiary">{post.description}</span>
        </span>
      </a>
    )
  }
  return (
    <NavigationMenuLink
      href={post.href}
      icon={<ImageSlot className="h-[88px] w-[144px] shrink-0" />}
      description={post.description}
      className={cn(
        "w-full",
        CLAMP,
        "[&>span:last-child>span:first-child]:line-clamp-2"
      )}
    >
      {post.title}
    </NavigationMenuLink>
  )
}

function PostGrid({
  posts,
  mobile,
  className,
}: {
  posts: typeof POSTS
  mobile: boolean
  className?: string
}) {
  return (
    <ul
      className={cn(
        mobile ? "flex flex-col gap-xxs px-xs py-md" : "grid gap-xs",
        !mobile && className
      )}
    >
      {posts.map((post) => (
        <li key={post.href}>
          <PostCard post={post} mobile={mobile} />
        </li>
      ))}
    </ul>
  )
}

/** Mục chỉ có tiêu đề (mobile của mục icon brand: Figma bỏ mô tả). */
function titlesOnly(items: Item[], mobile: boolean) {
  return mobile ? items.map((item) => ({ ...item, description: "" })) : items
}

/** Các nhóm mục; mobile xếp dọc. */
function Sections({
  groups,
  mobile,
  featured = false,
  className,
}: {
  groups: { heading: string; items: Item[] }[]
  mobile: boolean
  featured?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex",
        mobile ? "flex-col gap-xl px-xs pb-md" : "gap-3xl",
        !mobile && className
      )}
    >
      {groups.map((group) => (
        <Section
          key={group.heading}
          heading={group.heading}
          items={featured ? group.items : titlesOnly(group.items, mobile)}
          mobile={mobile}
          iconStyle={featured ? "featured" : "brand"}
          className={cn(
            // Figma: tiêu đề nhóm cách danh sách 12.
            "gap-xl",
            !mobile && "flex-1",
            // Featured icon: tiêu đề cách mô tả 2 (Figma Vg2) thay vì 4.
            featured && !mobile && "[&_a>span:last-child]:gap-xxs"
          )}
        />
      ))}
    </div>
  )
}

/** Khối video Tutorials: tiêu đề (kèm link All video tutorials khi có), hai thẻ video. */
function Tutorials({
  mobile,
  allLink,
  className,
}: {
  mobile: boolean
  allLink?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-xl bg-secondary",
        mobile ? "px-xs py-3xl forced-colors:border-t" : className
      )}
    >
      <div
        className={cn("flex items-center justify-between", mobile && "px-xl")}
      >
        <SectionHeading>Tutorials</SectionHeading>
        {allLink && !mobile ? (
          <Link
            href="#tutorials"
            iconTrailing={<ChevronRightIcon className="rtl:-scale-x-100" />}
          >
            All video tutorials
          </Link>
        ) : null}
      </div>
      <div className="flex flex-col gap-xxs">
        {VIDEO_CARDS.map((video) => (
          <VideoCard key={video.href} video={video} mobile={mobile} />
        ))}
      </div>
      {allLink && mobile ? (
        <div className="px-xl">
          <Link
            href="#tutorials"
            iconTrailing={<ChevronRightIcon className="rtl:-scale-x-100" />}
          >
            All video tutorials
          </Link>
        </div>
      ) : null}
    </div>
  )
}

/** Chân nền xám: "Ready to get started?", Sign up for free; ba link có icon bên phải. */
function GetStartedFooter({ floating = false }: { floating?: boolean }) {
  const row = (
    <div className="flex items-center justify-between gap-4xl text-sm">
      <p className="flex gap-md">
        <span className="text-tertiary">Ready to get started?</span>
        <Link href="#signup">Sign up for free</Link>
      </p>
      <div className="flex gap-2xl">
        <Link href="#pricing" iconLeading={<CurrencyDollarIcon />}>
          Pricing
        </Link>
        <Link href="#demo" iconLeading={<CirclePlayIcon />}>
          Watch demo
        </Link>
        <Link href="#sales" iconLeading={<MsgsIcon />}>
          Chat to sales
        </Link>
      </div>
    </div>
  )
  if (floating) {
    return (
      <div className="px-md pb-md">
        <div className="rounded-md bg-secondary px-4xl py-3xl forced-edge">
          {row}
        </div>
      </div>
    )
  }
  return (
    <div className="px-md pb-md">
      <div className="rounded-xl bg-secondary forced-edge">
        <Container className="py-3xl">{row}</Container>
      </div>
    </div>
  )
}

function PostsActions() {
  return (
    <>
      <Button
        size="md"
        hierarchy="secondary"
        iconLeading={<BookOpenIcon />}
        render={<a href="#docs" />}
      >
        Documentation
      </Button>
      <Button size="md" render={<a href="#blog" />}>
        View all posts
      </Button>
    </>
  )
}

/** 2-col-with-sidebar: hai nhóm 318 (Resources, Company), khối Tutorials 560 nền xám bo 16 có hai thẻ video. */
function TwoColWithSidebar({ mobile }: { mobile: boolean }) {
  const groups = [
    { heading: "Resources", items: RESOURCES },
    { heading: "Company", items: COMPANY },
  ]
  if (mobile) {
    return (
      <>
        <Sections groups={groups} mobile />
        <Tutorials mobile allLink />
      </>
    )
  }
  return (
    <Container className="flex">
      <Sections
        groups={groups}
        mobile={false}
        className="w-[680px] shrink-0 py-4xl pe-4xl"
      />
      <Tutorials
        mobile={false}
        allLink
        className="w-[560px] shrink-0 self-start rounded-2xl ps-4xl pe-5xl pt-4xl pb-4xl forced-edge"
      />
    </Container>
  )
}

/** 2-col-with-links: ba nhóm 325 (Use cases, Resources, Company), cột Get started 202 nền xám. */
function TwoColWithLinks({ mobile }: { mobile: boolean }) {
  const groups = [
    { heading: "Use cases", items: USE_CASES_LONG },
    { heading: "Resources", items: [BLOG, STORIES, VIDEOS] },
    { heading: "Company", items: COMPANY_3 },
  ]
  const links = (
    <div
      className={cn(
        "flex flex-col gap-xl bg-secondary",
        mobile
          ? "px-2xl py-3xl forced-colors:border-t"
          : "w-[202px] shrink-0 ps-4xl pe-5xl pt-4xl forced-colors:border-s"
      )}
    >
      <SectionHeading>Get started</SectionHeading>
      <ul className="flex flex-col gap-xl">
        {GET_STARTED.map((label) => (
          <li key={label} className="flex">
            <Link
              href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
              size="sm"
              hierarchy="gray"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
  if (mobile) {
    return (
      <>
        <Sections groups={groups} mobile />
        {links}
      </>
    )
  }
  return (
    <div className="mx-auto flex w-full max-w-[1280px]">
      <Sections
        groups={groups}
        mobile={false}
        className="w-[1078px] shrink-0 px-5xl py-4xl"
      />
      {links}
    </div>
  )
}

/** blog-posts-with-sidebar: cột Blog categories 200 (mục chỉ có chữ), lưới bài viết hai cột 486, cách 64. */
function BlogPostsWithSidebar({ mobile }: { mobile: boolean }) {
  const categories = (
    <div
      className={cn(
        "flex flex-col gap-xl",
        mobile ? "px-xs pb-md" : "w-[200px] shrink-0 pt-4xl pb-5xl"
      )}
    >
      <div className={cn(mobile && "px-xl pt-xl")}>
        <SectionHeading>Blog categories</SectionHeading>
      </div>
      <ul className="flex flex-col gap-xxs">
        {CATEGORIES.map((label) => {
          const href = `#${label
            .toLowerCase()
            .replace(/ & /g, "-")
            .replace(/\s+/g, "-")}`
          return (
            <li key={label}>
              {mobile ? (
                <a href={href} className={cn(LINK_ROW, "font-semibold")}>
                  {label}
                </a>
              ) : (
                <NavigationMenuLink href={href} className="w-full">
                  {label}
                </NavigationMenuLink>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
  if (mobile) {
    return (
      <>
        {categories}
        <PostGrid posts={POSTS.slice(0, 3)} mobile />
      </>
    )
  }
  return (
    <Container className="flex gap-8xl">
      {categories}
      <PostGrid
        posts={POSTS.slice(0, 6)}
        mobile={false}
        className="w-[976px] shrink-0 grid-cols-2 pt-3xl pb-4xl"
      />
    </Container>
  )
}

/** 4-col-with-footer: bốn nhóm 295 featured icon (Products, Use cases, Resources, Company); chân nền xám. */
function FourColWithFooter({ mobile }: { mobile: boolean }) {
  const groups = [
    { heading: "Products", items: PRODUCTS },
    { heading: "Use cases", items: USE_CASES },
    { heading: "Resources", items: RESOURCES_SHORT },
    { heading: "Company", items: COMPANY_SHORT },
  ]
  if (mobile) return <Sections groups={groups} mobile featured />
  return (
    <>
      <Container>
        <Sections groups={groups} mobile={false} featured className="py-4xl" />
      </Container>
      <GetStartedFooter />
    </>
  )
}

/** blog-posts-with-footer: lưới bài viết ba cột 411; chân nền xám hai nút md. */
function BlogPostsWithFooter({ mobile }: { mobile: boolean }) {
  if (mobile) return <PostGrid posts={POSTS.slice(0, 3)} mobile />
  return (
    <>
      <Container>
        <PostGrid
          posts={POSTS}
          mobile={false}
          className="grid-cols-3 pt-3xl pb-4xl"
        />
      </Container>
      <div className="bg-secondary forced-colors:border-t">
        <Container className="flex items-center justify-between py-3xl">
          <PostsActions />
        </Container>
      </div>
    </>
  )
}

/** floating-blog-posts-with-footer: như blog-posts-with-footer trong thẻ nổi; chân nền xám bo 8 trong thẻ. */
function FloatingBlogPostsWithFooter({ mobile }: { mobile: boolean }) {
  if (mobile) return <PostGrid posts={POSTS.slice(0, 3)} mobile />
  return (
    <FloatingCard>
      <PostGrid
        posts={POSTS}
        mobile={false}
        className="grid-cols-3 px-3xl pt-3xl pb-4xl"
      />
      <div className="px-md pb-md">
        <div className="flex items-center justify-between rounded-md bg-secondary p-2xl forced-edge">
          <PostsActions />
        </div>
      </div>
    </FloatingCard>
  )
}

/** Thẻ cập nhật (Nav menu item card feature-card): ảnh 240 x 160, tiêu đề, mô tả, Dismiss, Changelog. */
function FeatureCard({ mobile }: { mobile: boolean }) {
  const [dismissed, setDismissed] = React.useState(false)
  if (dismissed) return null
  return (
    <div
      className={cn(
        "bg-secondary p-md",
        mobile
          ? "px-xs py-md forced-colors:border-t"
          : "w-[280px] shrink-0 self-start rounded-2xl forced-edge"
      )}
    >
      <div className="flex flex-col gap-2xl rounded-md p-xl text-sm">
        <ImageSlot
          className={mobile ? "aspect-[3/2] w-full" : "h-[160px] w-[240px]"}
        />
        <div className="flex flex-col gap-xl">
          <div className="flex flex-col gap-xs">
            <p className="font-semibold text-primary">
              We&apos;ve just released an update!
            </p>
            <p className="text-tertiary">
              Check out the all new dashboard view. Pages now load faster.
            </p>
          </div>
          <div className="flex gap-xl">
            <Link hierarchy="gray" onClick={() => setDismissed(true)}>
              Dismiss
            </Link>
            <Link href="#changelog">Changelog</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

/** 3-col-with-sidebar: ba nhóm 300 (Use cases, Resources, Company), thẻ cập nhật 280 nền xám bo 16. */
function ThreeColWithSidebar({ mobile }: { mobile: boolean }) {
  const groups = [
    { heading: "Use cases", items: USE_CASES_LONG },
    { heading: "Resources", items: [BLOG, STORIES, VIDEOS] },
    { heading: "Company", items: COMPANY_3 },
  ]
  if (mobile) {
    return (
      <>
        <Sections groups={groups} mobile />
        <FeatureCard mobile />
      </>
    )
  }
  return (
    <Container className="flex">
      <Sections
        groups={groups}
        mobile={false}
        className="w-[960px] shrink-0 py-4xl pe-3xl"
      />
      <FeatureCard mobile={false} />
    </Container>
  )
}

/** Hàng bốn mục featured icon (4-col-slim). */
function SlimRow({
  mobile,
  className,
}: {
  mobile: boolean
  className?: string
}) {
  if (mobile) {
    return (
      <Sections
        groups={[{ heading: "Company", items: COMPANY_SLIM }]}
        mobile
        featured
      />
    )
  }
  return (
    <Section
      items={COMPANY_SLIM}
      mobile={false}
      iconStyle="featured"
      className={cn(
        "[&>ul]:grid [&>ul]:grid-cols-4 [&>ul]:gap-xs",
        "[&_a>span:last-child]:gap-xxs",
        className
      )}
    />
  )
}

/** 4-col-slim-with-footer: một hàng bốn mục 307 featured icon (Company); chân nền xám. */
function FourColSlimWithFooter({ mobile }: { mobile: boolean }) {
  if (mobile) return <SlimRow mobile />
  return (
    <>
      <Container>
        <SlimRow mobile={false} className="py-4xl" />
      </Container>
      <GetStartedFooter />
    </>
  )
}

/** floating-4-col-slim-with-footer: như 4-col-slim-with-footer trong thẻ nổi. */
function FloatingFourColSlimWithFooter({ mobile }: { mobile: boolean }) {
  if (mobile) return <SlimRow mobile />
  return (
    <FloatingCard>
      <SlimRow mobile={false} className="p-3xl" />
      <GetStartedFooter floating />
    </FloatingCard>
  )
}

/** floating-2-col-with-sidebar: thẻ nổi; hai nhóm 334 (Resources, Company), khối Tutorials 504 nền xám có hai nút md. */
function FloatingTwoColWithSidebar({ mobile }: { mobile: boolean }) {
  const groups = [
    { heading: "Resources", items: RESOURCES },
    { heading: "Company", items: COMPANY },
  ]
  if (mobile) {
    return (
      <>
        <Sections groups={groups} mobile />
        <Tutorials mobile />
      </>
    )
  }
  return (
    <FloatingCard className="flex">
      <Sections
        groups={groups}
        mobile={false}
        className="w-[736px] shrink-0 px-4xl pt-3xl pb-4xl"
      />
      <div className="flex w-[504px] shrink-0 flex-col gap-xl bg-secondary px-4xl pt-3xl pb-4xl forced-colors:border-s">
        <Tutorials mobile={false} className="flex-1 bg-transparent" />
        <div className="flex items-center justify-between">
          <PostsActions />
        </div>
      </div>
    </FloatingCard>
  )
}

const PANELS: Record<
  NavbarFullWidthType,
  (mobile: boolean) => React.ReactNode
> = {
  "2-col-with-sidebar": (m) => <TwoColWithSidebar mobile={m} />,
  "2-col-with-links": (m) => <TwoColWithLinks mobile={m} />,
  "blog-posts-with-sidebar": (m) => <BlogPostsWithSidebar mobile={m} />,
  "4-col-with-footer": (m) => <FourColWithFooter mobile={m} />,
  "blog-posts-with-footer": (m) => <BlogPostsWithFooter mobile={m} />,
  "floating-blog-posts-with-footer": (m) => (
    <FloatingBlogPostsWithFooter mobile={m} />
  ),
  "3-col-with-sidebar": (m) => <ThreeColWithSidebar mobile={m} />,
  "4-col-slim-with-footer": (m) => <FourColSlimWithFooter mobile={m} />,
  "floating-4-col-slim-with-footer": (m) => (
    <FloatingFourColSlimWithFooter mobile={m} />
  ),
  "floating-2-col-with-sidebar": (m) => (
    <FloatingTwoColWithSidebar mobile={m} />
  ),
}

const SMALL: Item[] = [BLOG, STORIES, VIDEOS, DOCS]

export function NavbarFullWidth({ type }: { type: NavbarFullWidthType }) {
  const nav: NavEntry[] = [
    {
      label: "Products",
      items: SMALL.map((r) => ({ ...r, href: `${r.href}-products` })),
    },
    {
      label: "Services",
      items: SMALL.map((r) => ({ ...r, href: `${r.href}-services` })),
    },
    { label: "Pricing", href: "#pricing" },
    { label: "Resources", panel: PANELS[type] },
    { label: "About", href: "#about" },
  ]
  return (
    <SiteHeader nav={nav} fullWidth floating={type.startsWith("floating-")} />
  )
}
