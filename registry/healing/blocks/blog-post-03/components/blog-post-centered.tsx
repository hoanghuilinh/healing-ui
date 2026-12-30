"use client"

import * as React from "react"
import CopyIcon from "@healing-icons/react/outline/copy"
import LinkIcon from "@healing-icons/react/outline/link"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block blog-post-03 (Figma Blog post page header 1429:223090, type large-image-02): trang bài viết blog, đầu trang căn giữa.
// Đầu trang (đệm trên dưới 96, mobile 64; khung 1280 lề 20, mobile 16; cách ảnh 64, mobile 48): chữ giữa tối đa 768: chủ đề
// Text md Semibold brand (mobile sm) cách tiêu đề 12, h1 Display lg Semibold, mô tả Text xl (mobile lg) cách 24 (mobile 16);
// tác giả (Avatar 48, tên, ngày) cách 32. Ảnh bìa rộng tối đa 1024 cao 560 giữa khung (mobile rộng đầy cao 253).
// Thân bài (Figma Rich text, cột 672 giữa khung, đệm dưới 96, mobile 64): đoạn mở đầu Text xl (mobile md), vạch ngăn, tiêu đề mục,
// ảnh vuông, trích dẫn căn giữa có avatar, khung nổi bật. Cuối bài: vạch border-secondary, đệm trên 24; hàng tag và nút Copy
// link, chia sẻ X, Facebook, LinkedIn hai đầu (mobile xếp dọc cách 24).
// Lệch Figma có lý do: dòng trên tiêu đề mobile Figma ghi "Published <ngày>", desktop ghi chủ đề; code giữ chủ đề cho cả hai.
// Ảnh là ô nền bg-tertiary.

type Author = { name: string; role: string; initials: string }

const AUTHOR: Author = {
  name: "Olivia Rhye",
  role: "Product Designer, Layers",
  initials: "OR",
}

function TagList({
  tags,
  className,
}: {
  tags: { label: string; color: BadgeColor }[]
  className?: string
}) {
  return (
    <ul aria-label="Tags" className={cn("flex flex-wrap gap-md", className)}>
      {tags.map((t) => (
        <li key={t.label} className="flex max-w-full">
          <Badge type="outline-pill" size="md" color={t.color}>
            {t.label}
          </Badge>
        </li>
      ))}
    </ul>
  )
}

/** Tác giả: Avatar xl 48, tên Text md Semibold, dòng phụ Text md. */
function AuthorLabel({
  name,
  detail,
  initials,
}: {
  name: string
  detail: React.ReactNode
  initials: string
}) {
  return (
    <div className="flex items-center gap-md">
      <Avatar size="xl">
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col text-md">
        <p className="font-semibold text-primary">{name}</p>
        <p className="text-tertiary">{detail}</p>
      </div>
    </div>
  )
}

const SHARE: { social: "x" | "facebook" | "linkedin"; label: string }[] = [
  { social: "x", label: "Share on X" },
  { social: "facebook", label: "Share on Facebook" },
  { social: "linkedin", label: "Share on LinkedIn" },
]

// Logo LinkedIn chưa có trong social-logos.tsx nên vẽ tại đây (Figma Social icon linkedin grayscale, như block team-01).
const LINKEDIN =
  "M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5562 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2937 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516V20.4516Z"

function ShareLogo({ social }: { social: "x" | "facebook" | "linkedin" }) {
  if (social === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="text-fg-quaternary"
      >
        <path d={LINKEDIN} fill="currentColor" />
      </svg>
    )
  }
  return (
    <SocialLogo social={social} variant="mono" className="text-fg-quaternary" />
  )
}

/** Nút Copy link (chép địa chỉ trang, chữ đổi thành "Copied" 2 giây, báo cho trình đọc màn hình) và ba nút chia sẻ. */
function ShareLinks({ className }: { className?: string }) {
  const [copied, setCopied] = React.useState(false)
  React.useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])
  return (
    <div className={cn("flex gap-xl", className)}>
      <Button
        hierarchy="secondary"
        size="md"
        iconLeading={<CopyIcon />}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href)
            setCopied(true)
          } catch {
            setCopied(false)
          }
        }}
      >
        {copied ? "Copied" : "Copy link"}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
      {SHARE.map((s) => (
        <IconButton
          key={s.social}
          hierarchy="secondary"
          size="md"
          icon={<ShareLogo social={s.social} />}
          accessibleLabel={s.label}
        />
      ))}
    </div>
  )
}

const QUOTE_AUTHOR: Author = {
  name: "Olivia Rhye",
  role: "Product Designer",
  initials: "OR",
}

// Thân bài theo Figma Rich text (các Content item). Tablet trở lên dùng số đo desktop.
function ArticleHeading({
  size = "md",
  spaced = false,
  children,
}: {
  size?: "lg" | "md" | "sm"
  /** Đệm trên (Figma showPaddingTop) cho tiêu đề lg: 40, mobile 32. Tiêu đề md luôn có đệm trên 32. */
  spaced?: boolean
  children: React.ReactNode
}) {
  return (
    <h2
      className={cn(
        "break-after-avoid font-semibold text-primary",
        size === "lg" && "pb-2xl text-display-sm tablet:pb-3xl",
        size === "lg" && spaced && "pt-5xl tablet:pt-6xl",
        size === "md" && "pt-5xl pb-xl text-display-xs tablet:pb-2xl",
        size === "sm" && "pb-md text-lg tablet:pb-xl tablet:text-xl"
      )}
    >
      {children}
    </h2>
  )
}

/** Đoạn văn Text lg (mobile md), các đoạn cách nhau một cỡ chữ; trong khung nổi bật luôn Text lg. */
function ArticleText({
  large,
  children,
}: {
  large?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "space-y-[1em] text-tertiary",
        large ? "text-lg" : "text-md tablet:text-lg"
      )}
    >
      {children}
    </div>
  )
}

/** Đoạn mở đầu Text xl (mobile md). */
function ArticleLead({ children }: { children: React.ReactNode }) {
  return <p className="text-md text-tertiary tablet:text-xl">{children}</p>
}

/** Vạch ngăn border-secondary, đệm trên 32 (tính cả vạch). */
function ArticleDivider() {
  return <hr className="h-8 border-t-0 border-b border-secondary" />
}

/** Ảnh bo 12 có chú thích (icon liên kết, Text sm), đệm trên dưới 48 (mobile 40). */
function ArticleImage({
  ratio,
  caption,
}: {
  ratio: "landscape" | "portrait" | "square"
  caption: React.ReactNode
}) {
  return (
    <figure className="flex break-inside-avoid flex-col gap-xl py-6xl tablet:gap-2xl tablet:py-7xl">
      <div
        aria-hidden="true"
        className={cn(
          "w-full rounded-xl bg-tertiary tablet:h-auto desktop:print:max-h-[560px]",
          ratio === "landscape" && "h-[240px] tablet:aspect-[3/2]",
          ratio === "portrait" && "h-[480px] tablet:aspect-[3/4]",
          ratio === "square" && "h-[360px] tablet:aspect-square"
        )}
      />
      <figcaption className="flex items-start gap-sm text-sm text-tertiary">
        <LinkIcon
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-fg-quaternary"
        />
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}

/**
 * Trích dẫn (Figma quote-left, quote-center): chữ Display xs Medium nghiêng (mobile Text xl). quote-left có vạch trái 2 px
 * fg-brand-primary_alt (bar), người nói là dòng chữ (cite) hoặc avatar, tên, chức danh (author); quote-center căn giữa,
 * avatar vuông bo trên tên. Đệm dưới 48 (mobile 40), đệm trên như vậy khi spaced.
 */
function ArticleQuote({
  cite,
  author,
  center = false,
  bar = true,
  spaced = true,
  children,
}: {
  cite?: React.ReactNode
  author?: Author
  center?: boolean
  bar?: boolean
  spaced?: boolean
  children: React.ReactNode
}) {
  return (
    <figure
      className={cn(
        "break-inside-avoid pb-6xl tablet:pb-7xl",
        spaced && "pt-6xl tablet:pt-7xl"
      )}
    >
      <div
        className={cn(
          "flex flex-col",
          center
            ? "items-center gap-4xl text-center tablet:gap-5xl"
            : "gap-4xl py-md tablet:gap-5xl",
          !center &&
            bar &&
            "border-s-2 border-(--color-fg-brand-primary-alt) ps-2xl tablet:ps-3xl"
        )}
      >
        <blockquote className="text-display-xs font-medium text-primary italic">
          {children}
        </blockquote>
        <figcaption className="text-md">
          {author ? (
            <div
              className={cn(
                "flex",
                center ? "flex-col items-center gap-xl" : "items-center gap-md"
              )}
            >
              <Avatar
                size={center ? "lg" : "xl"}
                shape={center ? "rounded" : "circle"}
                className={
                  center ? "size-8 tablet:size-10" : "size-10 tablet:size-12"
                }
              >
                <AvatarFallback>{author.initials}</AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  "flex flex-col",
                  center ? "gap-xxs" : "text-sm tablet:text-md"
                )}
              >
                <p className="font-semibold text-primary">{author.name}</p>
                <p className="text-tertiary">{author.role}</p>
              </div>
            </div>
          ) : (
            <span className="text-tertiary">{cite}</span>
          )}
        </figcaption>
      </div>
    </figure>
  )
}

/** Khung nổi bật (Figma feature-text): nền bg-secondary bo 16, đệm 32 (mobile 24 x 20), đệm trên dưới 48 (mobile 32). */
function ArticleFeature({
  title,
  children,
}: {
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <aside className="py-5xl tablet:py-7xl">
      <div className="rounded-2xl bg-secondary px-3xl py-4xl forced-edge tablet:p-5xl print:break-inside-avoid">
        <ArticleHeading size="sm">{title}</ArticleHeading>
        <ArticleText large>{children}</ArticleText>
      </div>
    </aside>
  )
}

const ARTICLE = (
  <>
    <ArticleLead>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper
      mattis lorem non. Ultrices praesent amet ipsum justo massa. Eu dolor
      aliquet risus gravida nunc at feugiat consequat purus. Non massa enim
      vitae duis mattis. Vel in ultricies vel fringilla.
    </ArticleLead>
    <ArticleDivider />
    <ArticleHeading size="lg" spaced>
      Introduction
    </ArticleHeading>
    <ArticleText>
      <p>
        Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam
        suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis
        montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere
        vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien
        varius id.
      </p>
      <p>
        Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis
        at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce
        augue enim. Quis at habitant diam at. Suscipit tristique risus, at
        donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales
        id est ac volutpat.
      </p>
    </ArticleText>
    <ArticleImage
      ratio="square"
      caption={
        <>
          Image courtesy of Scott Webb via{" "}
          <a
            href="#image-source"
            className="rounded-xs box-decoration-clone underline outline-none focus-visible:shadow-focus-ring"
          >
            Pexels
          </a>
        </>
      }
    />
    <ArticleQuote author={QUOTE_AUTHOR} center spaced={false}>
      <p>
        “In a world older and more complete than ours they move finished and
        complete, gifted with extensions of the senses we have lost or never
        attained, living by voices we shall never hear.”
      </p>
    </ArticleQuote>
    <ArticleText>
      <p>
        Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio
        nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi
        bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
      </p>
      <p>
        Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet
        commodo consectetur convallis risus. Sed condimentum enim dignissim
        adipiscing faucibus consequat, urna. Viverra purus et erat auctor
        aliquam. Risus, volutpat vulputate posuere purus sit congue convallis
        aliquet. Arcu id augue ut feugiat donec porttitor neque. Mauris, neque
        ultricies eu vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc
        lectus in tellus, pharetra, porttitor.
      </p>
      <p>
        Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id.
        Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie
        sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut
        tortor tellus. Sed vel, congue felis elit erat nam nibh orci.
      </p>
    </ArticleText>
    <ArticleHeading>Software and tools</ArticleHeading>
    <ArticleText>
      <p>
        Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam
        suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis
        montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere
        vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien
        varius id.
      </p>
      <p>
        Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis
        at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce
        augue enim. Quis at habitant diam at. Suscipit tristique risus, at
        donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales
        id est ac volutpat.
      </p>
    </ArticleText>
    <ArticleHeading>Other resources</ArticleHeading>
    <ArticleText>
      <p>
        Sagittis et eu at elementum, quis in. Proin praesent volutpat egestas
        sociis sit lorem nunc nunc sit. Eget diam curabitur mi ac. Auctor rutrum
        lacus malesuada massa ornare et. Vulputate consectetur ac ultrices at
        diam dui eget fringilla tincidunt. Arcu sit dignissim massa erat cursus
        vulputate gravida id. Sed quis auctor vulputate hac elementum gravida
        cursus dis.
      </p>
      <ol className="list-decimal ps-[1.5em]">
        <li>Lectus id duis vitae porttitor enim gravida morbi.</li>
        <li>
          Eu turpis posuere semper feugiat volutpat elit, ultrices suspendisse.
          Auctor vel in vitae placerat.
        </li>
        <li>
          Suspendisse maecenas ac donec scelerisque diam sed est duis purus.
        </li>
      </ol>
    </ArticleText>
    <ArticleImage
      ratio="landscape"
      caption={
        <>
          Image courtesy of Leon via{" "}
          <a
            href="#image-source"
            className="rounded-xs box-decoration-clone underline outline-none focus-visible:shadow-focus-ring"
          >
            Unsplash
          </a>
        </>
      }
    />
    <ArticleText>
      <p>
        Lectus leo massa amet posuere. Malesuada mattis non convallis quisque.
        Libero sit et imperdiet bibendum quisque dictum vestibulum in non.
        Pretium ultricies tempor non est diam. Enim ut enim amet amet integer
        cursus. Sit ac commodo pretium sed etiam turpis suspendisse at.
      </p>
      <p>
        Tristique odio senectus nam posuere ornare leo metus, ultricies. Blandit
        duis ultricies vulputate morbi feugiat cras placerat elit. Aliquam
        tellus lorem sed ac. Montes, sed mattis pellentesque suscipit accumsan.
        Cursus viverra aenean magna risus elementum faucibus molestie
        pellentesque. Arcu ultricies sed mauris vestibulum.
      </p>
    </ArticleText>
    <ArticleFeature title="What’s next?">
      <p>
        Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus id
        scelerisque est ultricies ultricies. Duis est sit sed leo nisl, blandit
        elit sagittis. Quisque tristique consequat quam sed. Nisl at scelerisque
        amet nulla purus habitasse.
      </p>
      <p>
        Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas
        condimentum mi massa. In tincidunt pharetra consectetur sed duis
        facilisis metus. Etiam egestas in nec sed et. Quis lobortis at sit
        dictum eget nibh tortor commodo cursus.
      </p>
      <p>
        Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce aliquet.
        Nam elementum urna nisi aliquet erat dolor enim. Ornare id morbi eget
        ipsum. Aliquam senectus neque ut id eget consectetur dictum. Donec
        posuere pharetra odio consequat scelerisque et, nunc tortor.
      </p>
    </ArticleFeature>
  </>
)

const POST_TAGS: { label: string; color: BadgeColor }[] = [
  { label: "Product", color: "sky" },
  { label: "Tools", color: "pink" },
  { label: "SaaS", color: "pink" },
]

/** Cuối bài: vạch border-secondary, đệm trên 24; hàng tag và nút chia sẻ hai đầu (mobile xếp dọc cách 24). */
function TagsShare({ tags }: { tags: { label: string; color: BadgeColor }[] }) {
  return (
    <div className="relative flex flex-col gap-4xl pt-4xl before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-(--color-border-secondary) tablet:flex-row tablet:items-center tablet:justify-between">
      <TagList tags={tags} />
      <ShareLinks />
    </div>
  )
}

type BlogPostProps = React.ComponentProps<"article"> & {
  category?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  date?: string
  dateTime?: string
  tags?: { label: string; color: BadgeColor }[]
  author?: Author
}

export function BlogPostCentered({
  category = "Design",
  title = "UX review presentations",
  description = "How do you create compelling presentations that wow your colleagues and impress your managers? Here’s how to get started.",
  date = "20 Jan 2027",
  dateTime = "2027-01-20",
  tags = POST_TAGS,
  author = AUTHOR,
  children = ARTICLE,
  className,
  ...props
}: BlogPostProps) {
  return (
    <article
      data-slot="blog-post-centered"
      className={cn("bg-primary", className)}
      {...props}
    >
      <header className="flex flex-col gap-7xl py-8xl tablet:gap-8xl tablet:py-10xl">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                {category}
              </p>
              <h1 className="text-display-lg font-semibold text-primary">
                {title}
              </h1>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="text-start">
            <AuthorLabel
              name={author.name}
              detail={<time dateTime={dateTime}>{date}</time>}
              initials={author.initials}
            />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
          <div
            aria-hidden="true"
            className="mx-auto h-[253px] w-full max-w-[1024px] bg-tertiary tablet:h-[560px]"
          />
        </div>
      </header>
      <div className="mx-auto w-full max-w-[1280px] px-2xl pb-8xl tablet:px-3xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[672px] flex-col">
          {children}
          <TagsShare tags={tags} />
        </div>
      </div>
    </article>
  )
}
