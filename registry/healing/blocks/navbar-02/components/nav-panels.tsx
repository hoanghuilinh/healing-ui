"use client"

import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import BookIcon from "@healing-icons/react/outline/book"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import ChartActivityIcon from "@healing-icons/react/outline/chart-activity"
import ChartAreaIcon from "@healing-icons/react/outline/chart-area"
import ChartBarTrendUpIcon from "@healing-icons/react/outline/chart-bar-trend-up"
import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import CubeIcon from "@healing-icons/react/outline/cube"
import LayersIcon from "@healing-icons/react/outline/layers"
import LifeRingIcon from "@healing-icons/react/outline/life-ring"
import MessageIcon from "@healing-icons/react/outline/message"
import MonitorIcon from "@healing-icons/react/outline/monitor"
import PodcastIcon from "@healing-icons/react/outline/podcast"
import Sparkle2Icon from "@healing-icons/react/outline/sparkle-2"
import SquareCodeIcon from "@healing-icons/react/outline/square-code"
import UsersIcon from "@healing-icons/react/outline/users"

import { cn } from "@/registry/healing/lib/utils"
import {
  SiteHeader,
  type NavEntry,
} from "@/registry/healing/blocks/navbar-01/components/site-header"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"
import { NavigationMenuLink } from "@/registry/healing/ui/navigation-menu"

// Block navbar-02 đến 10 (Figma Dropdown header navigation 1288:26576, các type còn lại). Thanh giống navbar-01 (SiteHeader);
// mục Resources mở panel tự dựng, panel canh giữa dưới mục, cách 8. Mỗi panel có hai dạng: desktop (menu thả xuống) và mobile
// (thẻ viền trong khung menu, các cột xếp dọc). Mục trong panel là NavigationMenuLink (desktop) hoặc thẻ a (mobile), cao 68
// (mô tả một dòng) hoặc 88 (hai dòng), đệm 12, icon 20 cách chữ 12. Ảnh là ô nền (bg-tertiary); thay bằng ảnh thật.
// floating-*: SiteHeader floating (thanh bo góc 22, viền, cách đỉnh 12).

export type NavbarMegaType =
  | "simple-2-col-with-footer"
  | "featured-posts"
  | "simple-2-col"
  | "2-col-with-links-and-footer"
  | "floating-2-col-with-links-and-footer"
  | "simple-with-footer"
  | "floating-simple-with-footer"
  | "featured-card"
  | "floating-featured-card"

export type Item = {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  badge?: string
  /** Badge có chấm màu (Figma Badge modern dot, ví dụ "We're hiring!" success). */
  badgeColor?: "success"
}

// Mô tả tối đa hai dòng như Figma (cột hẹp cắt bằng dấu ba chấm).
export const CLAMP = "[&>span:last-child>span:nth-child(2)]:line-clamp-2"

export const LINK_ROW =
  "flex w-full items-start gap-xl rounded-md p-xl text-sm text-primary outline-none transition-colors hover:bg-primary-hover focus-visible:shadow-focus-ring"

/** Một mục của panel. featured: icon trong featured icon 40 (modern, gray); brand: icon 20 màu brand. */
export function PanelLink({
  item,
  mobile,
  iconStyle = "brand",
  className,
}: {
  item: Item
  mobile: boolean
  iconStyle?: "brand" | "featured"
  className?: string
}) {
  const icon =
    iconStyle === "featured" ? (
      <FeaturedIcon size="md" type="modern" color="gray">
        {item.icon}
      </FeaturedIcon>
    ) : (
      item.icon
    )
  const title = item.badge ? (
    <span className="inline-flex items-center gap-md">
      {item.title}
      {item.badgeColor ? (
        <Badge type="modern" size="sm" dot color={item.badgeColor}>
          {item.badge}
        </Badge>
      ) : (
        <Badge type="modern" size="sm">
          {item.badge}
        </Badge>
      )}
    </span>
  ) : (
    item.title
  )
  const iconCls =
    iconStyle === "brand" &&
    "[&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-fg-brand-primary! hover:[&>svg]:text-fg-brand-primary! focus-visible:[&>svg]:text-fg-brand-primary! data-active:[&>svg]:text-fg-brand-primary!"
  if (mobile) {
    return (
      <a href={item.href} className={cn(LINK_ROW, iconCls, className)}>
        {icon}
        <span className="flex min-w-0 flex-col gap-xs">
          <span className="font-semibold">{title}</span>
          {item.description ? (
            <span className="text-tertiary">{item.description}</span>
          ) : null}
        </span>
      </a>
    )
  }
  return (
    <NavigationMenuLink
      href={item.href}
      icon={icon}
      description={item.description}
      className={cn("w-full", CLAMP, iconCls, className)}
    >
      {title}
    </NavigationMenuLink>
  )
}

/** Tiêu đề nhóm: Text sm Semibold màu brand. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold text-brand-secondary">{children}</p>
  )
}

export function Section({
  heading,
  items,
  mobile,
  iconStyle,
  className,
}: {
  heading?: string
  items: Item[]
  mobile: boolean
  iconStyle?: "brand" | "featured"
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-md", className)}>
      {heading ? (
        <div className={cn(mobile && "px-xl pt-xl")}>
          <SectionHeading>{heading}</SectionHeading>
        </div>
      ) : null}
      <ul className="flex flex-col gap-xxs">
        {items.map((item) => (
          <li key={item.href}>
            <PanelLink item={item} mobile={mobile} iconStyle={iconStyle} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Ô ảnh tạm (bg-tertiary); thay bằng ảnh thật. */
export function ImageSlot({ className }: { className?: string }) {
  return <div aria-hidden className={cn("rounded-sm bg-tertiary", className)} />
}

export const BLOGS: Item = {
  title: "Blogs",
  description:
    "The latest industry news and guides curated by our expert team.",
  href: "#blog",
  icon: <BookIcon />,
}
export const STORIES: Item = {
  title: "Customer stories",
  description:
    "Learn how our customers are using Healing UI to 10x their growth.",
  href: "#stories",
  icon: <Sparkle2Icon />,
}
export const VIDEOS: Item = {
  title: "Video tutorials",
  description: "Get up and running on our newest features and in-depth guides.",
  href: "#videos",
  icon: <CirclePlayIcon />,
}
export const DOCS: Item = {
  title: "Documentation",
  description:
    "In-depth articles on our tools and technologies to empower teams.",
  href: "#docs",
  icon: <SquareCodeIcon />,
}
const SUPPORT: Item = {
  title: "Help and support",
  description:
    "Need help with something? Our expert team is here to help 24/7.",
  href: "#support",
  icon: <LifeRingIcon />,
}
const API: Item = {
  title: "API reference",
  description:
    "In-depth reference doc and helpful guides for our dashboard API.",
  href: "#api",
  icon: <CubeIcon />,
}

export const PRODUCTS: Item[] = [
  {
    title: "Interactive reports",
    description: "Learn about your users.",
    href: "#reports",
    icon: <ChartActivityIcon />,
  },
  {
    title: "Team dashboard",
    description: "Monitor your metrics.",
    href: "#dashboard",
    icon: <MonitorIcon />,
  },
  {
    title: "Limitless segmentation",
    description: "Surface hidden trends.",
    href: "#segmentation",
    icon: <ChartAreaIcon />,
  },
  {
    title: "Group analytics",
    description: "Measure B2B account health.",
    href: "#group-analytics",
    icon: <UsersIcon />,
  },
]
export const USE_CASES: Item[] = [
  {
    title: "Convert",
    description: "Analyze conversion rates.",
    href: "#convert",
    icon: <CircleCheckIcon />,
  },
  {
    title: "Engage",
    description: "Measure active usage.",
    href: "#engage",
    icon: <MessageIcon />,
  },
  {
    title: "Retain",
    description: "Find retention drivers.",
    href: "#retain",
    icon: <CircleDollarIcon />,
  },
  {
    title: "Grow",
    description: "Grow your user base faster.",
    href: "#grow",
    icon: <ChartBarTrendUpIcon />,
    badge: "New",
  },
]

/** simple-2-col-with-footer: 640, hai nhóm 294 (Products, Use cases) có featured icon; chân nền xám: link trái, hai link phải. */
function TwoColWithFooter({ mobile }: { mobile: boolean }) {
  return (
    <div className={cn("flex flex-col", !mobile && "w-[640px] gap-2xl p-md")}>
      <div
        className={cn(
          "flex",
          mobile ? "flex-col gap-xl p-md" : "gap-xl px-xl pt-xl [&>*]:flex-1"
        )}
      >
        <Section
          heading="Products"
          items={PRODUCTS}
          mobile={mobile}
          iconStyle="featured"
        />
        <Section
          heading="Use cases"
          items={USE_CASES}
          mobile={mobile}
          iconStyle="featured"
        />
      </div>
      <div
        className={cn(
          "flex bg-secondary",
          mobile
            ? "flex-col gap-2xl px-3xl py-3xl forced-colors:border-t"
            : "items-center justify-between gap-7xl rounded-lg px-4xl py-2xl forced-edge"
        )}
      >
        <Link href="#signup">Sign up for free</Link>
        <div className={cn("flex", mobile ? "flex-col gap-2xl" : "gap-2xl")}>
          <Link href="#demo" iconLeading={<CirclePlayIcon />}>
            Watch demo
          </Link>
          <Link href="#sales" iconLeading={<ChatBubbleIcon />}>
            Chat to sales
          </Link>
        </div>
      </div>
    </div>
  )
}

export const POSTS = [
  {
    title: "Auto Layout explained",
    description:
      "Jump right in: get an overview of the basics and fundamentals of auto-layout so you can start right away.",
    href: "#post-auto-layout",
  },
  {
    title: "Top techniques to level up your product design",
    description:
      "The latest best practices and tips from the best in the industry. Learn how to level up your product design.",
    href: "#post-techniques",
  },
  {
    title: "Synthesize data like a pro through affinity diagramming",
    description:
      "Synthesis is the mysterious rabbit hole that all data scientists have to learn eventually. Make it simple.",
    href: "#post-synthesis",
  },
]

/** featured-posts: 768; cột trái 320 (Resources, 4 mục), cột phải 448 nền xám: 3 bài có ảnh 144 x 88, link All blog posts. */
function FeaturedPosts({ mobile }: { mobile: boolean }) {
  return (
    <div className={cn("flex", mobile ? "flex-col" : "w-[768px]")}>
      <div
        className={cn(
          "flex flex-col",
          mobile ? "p-md" : "w-[320px] shrink-0 p-3xl"
        )}
      >
        <Section
          heading="Resources"
          items={[BLOGS, STORIES, VIDEOS, DOCS]}
          mobile={mobile}
        />
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-2xl bg-secondary",
          mobile
            ? "px-md pt-md pb-3xl forced-colors:border-t"
            : "px-3xl pt-3xl pb-4xl forced-colors:border-s"
        )}
      >
        <div className="flex flex-col gap-md">
          <div className={cn(mobile && "px-xl pt-xl")}>
            <SectionHeading>Latest blog posts</SectionHeading>
          </div>
          <ul className="flex flex-col gap-xxs">
            {POSTS.map((post) => (
              <li key={post.href}>
                {mobile ? (
                  <a href={post.href} className={cn(LINK_ROW, "flex-col")}>
                    <ImageSlot className="aspect-[16/9] w-full" />
                    <span className="flex min-w-0 flex-col gap-xs">
                      <span className="font-semibold">{post.title}</span>
                      <span className="line-clamp-2 text-tertiary">
                        {post.description}
                      </span>
                    </span>
                  </a>
                ) : (
                  <NavigationMenuLink
                    href={post.href}
                    icon={<ImageSlot className="h-[88px] w-[144px] shrink-0" />}
                    description={post.description}
                    className={cn(
                      "w-full",
                      CLAMP,
                      "[&>span:last-child>span:first-child]:truncate"
                    )}
                  >
                    {post.title}
                  </NavigationMenuLink>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(mobile && "px-xl")}>
          <Link
            href="#blog"
            iconTrailing={<ChevronRightIcon className="rtl:-scale-x-100" />}
          >
            All blog posts
          </Link>
        </div>
      </div>
    </div>
  )
}

/** simple-2-col: 640, 10 mục hai cột 311 cách 2, đệm 8. */
function SimpleTwoCol({ mobile }: { mobile: boolean }) {
  const items: Item[] = [
    BLOGS,
    API,
    STORIES,
    {
      title: "Setup 101",
      description: "Get up and running as fast as possible with our 101 guide.",
      href: "#setup",
      icon: <BoltIcon />,
    },
    VIDEOS,
    {
      title: "Podcast",
      description:
        "Interviews and discussion about the industry and the latest tech.",
      href: "#podcast",
      icon: <PodcastIcon />,
    },
    DOCS,
    {
      title: "University",
      description:
        "Master your craft with our free video courses and in-depth articles.",
      href: "#university",
      icon: <BookOpenIcon />,
    },
    SUPPORT,
    {
      title: "Changelog",
      description: "Check out the latest updates and releases from our team.",
      href: "#changelog",
      icon: <LayersIcon />,
    },
  ]
  return (
    <ul
      className={cn(
        "grid gap-xxs p-md",
        mobile ? "grid-cols-1" : "w-[640px] grid-cols-2"
      )}
    >
      {items.map((item) => (
        <li key={item.href} className="min-w-0">
          <PanelLink item={item} mobile={mobile} />
        </li>
      ))}
    </ul>
  )
}

const GET_STARTED = [
  "Setup 101",
  "Adding users",
  "Video tutorials",
  "Libraries and SDKs",
  "Adding plugins",
  "Dashboard templates",
]

/** 2-col-with-links-and-footer: 800; tiêu đề, cột link Get started, hai nhóm Resources, Support; chân nền xám hai nút md. */
function LinksWithFooter({ mobile }: { mobile: boolean }) {
  return (
    <div className={cn("flex flex-col", !mobile && "w-[800px]")}>
      <div
        className={cn(
          "flex flex-col gap-4xl",
          mobile ? "p-md" : "px-4xl pt-3xl pb-4xl"
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-xs text-sm",
            mobile && "px-xl pt-xl"
          )}
        >
          <p className="font-semibold text-primary">Resources</p>
          <p className="text-tertiary">
            Get started and learn more about our products.
          </p>
        </div>
        <div className={cn("flex", mobile ? "flex-col gap-4xl" : "gap-5xl")}>
          <div
            className={cn("flex shrink-0 flex-col gap-3xl", mobile && "px-xl")}
          >
            <SectionHeading>Get started</SectionHeading>
            <ul className="flex flex-col gap-xl">
              {GET_STARTED.map((label) => (
                <li key={label} className="flex">
                  <Link
                    href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                    size="md"
                    hierarchy="gray"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div
            className={cn(
              "flex min-w-0 flex-1",
              mobile ? "flex-col gap-xl" : "gap-md [&>*]:flex-1"
            )}
          >
            <Section
              heading="Resources"
              items={[BLOGS, STORIES, VIDEOS]}
              mobile={mobile}
            />
            <Section
              heading="Support"
              items={[
                DOCS,
                SUPPORT,
                {
                  ...API,
                  description:
                    "In-depth reference doc and helpful guides for our API.",
                },
              ]}
              mobile={mobile}
            />
          </div>
        </div>
      </div>
      <div
        className={cn(
          "flex gap-xl bg-secondary px-4xl py-2xl forced-colors:border-t",
          mobile ? "flex-col" : "items-center justify-between"
        )}
      >
        <Button
          hierarchy="secondary"
          iconLeading={<BookOpenIcon />}
          render={<a href="#docs" />}
        >
          Documentation
        </Button>
        <Button render={<a href="#resources" />}>View all resources</Button>
      </div>
    </div>
  )
}

/** simple-with-footer: 336, 5 mục; chân nền xám đệm 20, link All resources canh giữa. */
function SimpleWithFooter({ mobile }: { mobile: boolean }) {
  return (
    <div className={cn("flex flex-col", !mobile && "w-[336px]")}>
      <div className="p-md">
        <Section
          items={[BLOGS, STORIES, VIDEOS, DOCS, SUPPORT]}
          mobile={mobile}
        />
      </div>
      <div className="flex justify-center bg-secondary p-3xl forced-colors:border-t">
        <Link href="#resources">All resources</Link>
      </div>
    </div>
  )
}

/** featured-card: 640; cột trái 336 (4 mục), cột phải 304 nền xám có thẻ 288: ảnh 240 x 160, tiêu đề, mô tả, Dismiss, Changelog. */
function FeaturedCard({ mobile }: { mobile: boolean }) {
  const [dismissed, setDismissed] = React.useState(false)
  return (
    <div className={cn("flex", mobile ? "flex-col" : "w-[640px]")}>
      <div className={cn("p-md", !mobile && "w-[336px] shrink-0")}>
        <Section items={[BLOGS, STORIES, VIDEOS, DOCS]} mobile={mobile} />
      </div>
      {dismissed ? null : (
        <div
          className={cn(
            "flex-1 bg-secondary px-md pt-md pb-xl",
            mobile ? "forced-colors:border-t" : "forced-colors:border-s"
          )}
        >
          <div className="flex flex-col gap-2xl rounded-md p-xl">
            <ImageSlot
              className={mobile ? "aspect-[3/2] w-full" : "h-[160px] w-[240px]"}
            />
            <div className="flex flex-col gap-xl text-sm">
              <div className="flex flex-col gap-xs">
                <p className="font-semibold text-primary">
                  We&apos;ve just released an update!
                </p>
                <p className="text-tertiary">
                  Check out the all new dashboard view. Pages now load up to 3x
                  faster.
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
      )}
    </div>
  )
}

const PANELS: Record<NavbarMegaType, (mobile: boolean) => React.ReactNode> = {
  "simple-2-col-with-footer": (m) => <TwoColWithFooter mobile={m} />,
  "featured-posts": (m) => <FeaturedPosts mobile={m} />,
  "simple-2-col": (m) => <SimpleTwoCol mobile={m} />,
  "2-col-with-links-and-footer": (m) => <LinksWithFooter mobile={m} />,
  "floating-2-col-with-links-and-footer": (m) => <LinksWithFooter mobile={m} />,
  "simple-with-footer": (m) => <SimpleWithFooter mobile={m} />,
  "floating-simple-with-footer": (m) => <SimpleWithFooter mobile={m} />,
  "featured-card": (m) => <FeaturedCard mobile={m} />,
  "floating-featured-card": (m) => <FeaturedCard mobile={m} />,
}

const SMALL: Item[] = [BLOGS, STORIES, VIDEOS, DOCS, SUPPORT]

export function NavbarMega({ type }: { type: NavbarMegaType }) {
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
    <SiteHeader
      nav={nav}
      align="center"
      floating={type.startsWith("floating-")}
    />
  )
}
