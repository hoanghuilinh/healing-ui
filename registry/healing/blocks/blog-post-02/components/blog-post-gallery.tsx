"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import LinkIcon from "@healing-icons/react/outline/link"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/registry/healing/ui/carousel"

// Block blog-post-02 (Figma Blog post page header 1429:223090, type alternative-02): trang bài viết blog, đầu trang có dải ảnh
// cuộn ngang. Đầu trang (đệm trên dưới 96, mobile 64; khung 1280 lề 20, mobile 16; cách dải ảnh 64, mobile 48): chữ trái tối đa
// 768: "Published <ngày>" Text md Semibold brand (mobile sm) cách tiêu đề 12, h1 Display lg Semibold, mô tả Text xl (mobile lg)
// cách 24 (mobile 16). Dải ảnh dùng Carousel (APG: region, slide "1 of 3", ← → khi focus) bắt đầu thẳng mép trái khung, tràn tới
// mép phải màn hình: ba ảnh 480 x 720, 720 x 480, 840 x 560 (mobile 240 x 360, 360 x 240, 420 x 280) cách 32 (mobile 24), canh
// trên; dưới dải cách 32 hai nút mũi tên tròn 56 (mobile 48) viền border-secondary cách 32 (mobile 16).
// Thân bài (Figma Rich text, cột 672 giữa khung, đệm dưới 96, mobile 64) như blog-post-01, trích dẫn có avatar người nói.
// Cuối bài: vạch border-secondary, đệm trên 24; tác giả (Avatar 48, tên, chức danh) và hàng tag (mobile xếp dọc cách 24).
// Ảnh là ô nền bg-tertiary.

type Author = { name: string; role: string; initials: string }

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
    <ArticleHeading size="lg">Introduction</ArticleHeading>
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
      ratio="portrait"
      caption={
        <>
          Image courtesy of Laura Davidson via{" "}
          <a
            href="#image-source"
            className="rounded-xs box-decoration-clone underline outline-none focus-visible:shadow-focus-ring"
          >
            Unsplash
          </a>
        </>
      }
    />
    <ArticleQuote author={QUOTE_AUTHOR} spaced={false}>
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
          Image courtesy of Helena Lopes via{" "}
          <a
            href="#image-source"
            className="rounded-xs box-decoration-clone underline outline-none focus-visible:shadow-focus-ring"
          >
            Pexels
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

const WRITER: Author = {
  name: "Rene Wells",
  role: "Content Writer",
  initials: "RW",
}

const GALLERY_TAGS: { label: string; color: BadgeColor }[] = [
  { label: "Design", color: "brand" },
  { label: "Architecture", color: "indigo" },
  { label: "Interviews", color: "pink" },
]

const GALLERY = [
  {
    label: "Studio entrance",
    className:
      "h-[360px] w-[240px] tablet:h-[720px] tablet:w-[480px] desktop:print:h-[560px]",
  },
  {
    label: "Workshop table",
    className: "h-[240px] w-[360px] tablet:h-[480px] tablet:w-[720px]",
  },
  {
    label: "Material samples",
    className: "h-[280px] w-[420px] tablet:h-[560px] tablet:w-[840px]",
  },
]

const ARROW =
  "inline-flex size-12 items-center justify-center rounded-full text-fg-quaternary inset-ring inset-ring-(--color-border-secondary) outline-none hover:bg-primary-hover hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent aria-disabled:hover:text-fg-quaternary tablet:size-14 [&_svg]:size-5 tablet:[&_svg]:size-6"

/** Hai nút mũi tên dưới dải ảnh (Figma button-arrow): tròn 48 (tablet+ 56) viền border-secondary, cách nhau 16 (tablet+ 32). */
function GalleryArrows() {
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

/** Cuối bài: vạch border-secondary, đệm trên 24; tác giả và hàng tag hai đầu (mobile xếp dọc cách 24). */
function AuthorTags({
  author,
  tags,
}: {
  author: Author
  tags: { label: string; color: BadgeColor }[]
}) {
  return (
    <div className="relative flex flex-col gap-4xl pt-4xl before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-(--color-border-secondary) tablet:flex-row tablet:justify-between">
      <AuthorLabel
        name={author.name}
        detail={author.role}
        initials={author.initials}
      />
      <TagList tags={tags} />
    </div>
  )
}

type BlogPostProps = React.ComponentProps<"article"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  date?: string
  dateTime?: string
  tags?: { label: string; color: BadgeColor }[]
  author?: Author
}

export function BlogPostGallery({
  title = "A conversation with Maker & Co.",
  description = "Maker & Co. are one of our favorite upcoming interior design studios. We caught up with Jules and Mia at their brand new studio to chat about all things design.",
  date = "13 Jan 2027",
  dateTime = "2027-01-13",
  tags = GALLERY_TAGS,
  author = WRITER,
  children = ARTICLE,
  className,
  ...props
}: BlogPostProps) {
  return (
    <article
      data-slot="blog-post-gallery"
      className={cn("bg-primary", className)}
      {...props}
    >
      <header className="flex flex-col gap-7xl overflow-hidden py-8xl tablet:gap-8xl tablet:py-10xl print:overflow-visible">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-2xl px-2xl tablet:gap-4xl tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              Published <time dateTime={dateTime}>{date}</time>
            </p>
            <h1 className="text-display-lg font-semibold text-primary">
              {title}
            </h1>
          </div>
          <p className="max-w-[768px] text-lg text-tertiary tablet:text-xl">
            {description}
          </p>
        </div>
        <Carousel
          aria-label="Photos"
          className="gap-y-5xl [--inset:max(16px,calc((100%_-_1280px)/2_+_16px))] tablet:[--inset:max(20px,calc((100%_-_1280px)/2_+_20px))] [&_[data-slot=carousel-content]]:scroll-ps-(--inset) [&_[data-slot=carousel-content]]:rounded-none [&_[data-slot=carousel-content]]:bg-transparent"
        >
          <CarouselContent className="items-start gap-3xl px-(--inset) tablet:gap-5xl">
            {GALLERY.map((g) => (
              <CarouselItem key={g.label} className="basis-auto">
                <div
                  role="img"
                  aria-label={g.label}
                  className={cn("bg-tertiary", g.className)}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <GalleryArrows />
        </Carousel>
      </header>
      <div className="mx-auto w-full max-w-[1280px] px-2xl pb-8xl tablet:px-3xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[672px] flex-col">
          {children}
          <AuthorTags author={author} tags={tags} />
        </div>
      </div>
    </article>
  )
}
