"use client"

import * as React from "react"
import LinkIcon from "@healing-icons/react/outline/link"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import type { BadgeColor } from "@/registry/healing/ui/badge-variants"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Link } from "@/registry/healing/ui/link"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block blog-post-11 (Figma Blog post page header 1429:223090, type split-image-01): trang bài viết blog, đầu trang chữ lớn và ảnh
// đứng có mũi tên vẽ tay, thân bài kèm thanh bên mục lục. Đầu trang: desktop (từ 1024) đệm trên 64 dưới 96, khung 1280 lề 20: chữ
// canh giữa dọc: Badge group pill-color brand md (chủ đề, thời gian đọc) cách tiêu đề 16, h1 Display xl Semibold (mobile Display lg),
// mô tả Text xl rộng tối đa 560 cách 24, tác giả cách 48; cách 32 là ảnh đứng 512 x 720 có mũi tên vẽ tay (Figma Hand-drawn arrow
// arrow=41, fg-primary, xoay 141 độ) chĩa từ chữ sang ảnh. Dưới desktop: chữ (mô tả cách 16, tác giả cách 32) rồi ảnh cao 400 cách 64,
// không có mũi tên; đệm trên dưới 64.
// Thân (đệm dưới 96, mobile 64): desktop cụm 1024 giữa khung: thanh bên 240 dính khi cuộn (vạch, mục lục trỏ tới các h2, vạch, nút chép
// link và chia sẻ) cách thân bài 672 là 64. Cuối bài: vạch border-secondary, đệm trên 24, hàng tag; dưới desktop thêm nút chia sẻ cách 24.
// Lệch Figma có lý do: tiêu đề Figma rộng 768 tràn sang ảnh, code giữ trong cột chữ; khung nổi bật cuối bài đặt tên "Conclusion"
// để khớp mục cuối của mục lục. Ảnh là ô nền bg-tertiary.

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

const QUOTE_AUTHOR: Author = {
  name: "Olivia Rhye",
  role: "Product Designer",
  initials: "OR",
}

// Thân bài theo Figma Rich text (các Content item). Tablet trở lên dùng số đo desktop.
function ArticleHeading({
  id,
  size = "md",
  spaced = false,
  children,
}: {
  id?: string
  size?: "lg" | "md" | "sm"
  /** Đệm trên (Figma showPaddingTop) cho tiêu đề lg: 40, mobile 32. Tiêu đề md luôn có đệm trên 32. */
  spaced?: boolean
  children: React.ReactNode
}) {
  return (
    <h2
      id={id}
      className={cn(
        "scroll-mt-5xl break-after-avoid font-semibold text-primary",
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
  id,
  title,
  children,
}: {
  id?: string
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <aside className="py-5xl tablet:py-7xl">
      <div className="rounded-2xl bg-secondary px-3xl py-4xl forced-edge tablet:p-5xl print:break-inside-avoid">
        <ArticleHeading id={id} size="sm">
          {title}
        </ArticleHeading>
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
    <ArticleHeading id="introduction" size="lg" spaced>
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
      ratio="landscape"
      caption={
        <>
          Image courtesy of Edmond Dantès via{" "}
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
        Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id.
        Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie
        sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut
        tortor tellus. Sed vel, congue felis elit erat nam nibh orci.
      </p>
    </ArticleText>
    <ArticleQuote author={QUOTE_AUTHOR}>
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
    <ArticleHeading id="software-and-tools">Software and tools</ArticleHeading>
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
    <ArticleHeading id="other-resources">Other resources</ArticleHeading>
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
      ratio="portrait"
      caption={
        <>
          Image courtesy of Artem Podrez via{" "}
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
    <ArticleFeature id="conclusion" title="Conclusion">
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

const TOC = [
  { id: "introduction", label: "Introduction" },
  { id: "software-and-tools", label: "Software and tools" },
  { id: "other-resources", label: "Other resources" },
  { id: "conclusion", label: "Conclusion" },
]

const POST_TAGS: { label: string; color: BadgeColor }[] = [
  { label: "Design", color: "brand" },
  { label: "Research", color: "indigo" },
]

// Mũi tên vẽ tay (Figma Hand-drawn arrow arrow=41), chỉ để trang trí.
const ARROW =
  "M14.8796 140.57C15.3113 141.277 16.2344 141.5 16.9415 141.069C17.6486 140.637 17.8718 139.714 17.4401 139.007L16.1599 139.788L14.8796 140.57ZM55.7499 38.8983L56.4528 40.2235L56.4529 40.2234L55.7499 38.8983ZM129.41 1.86834L129.12 0.396702L129.119 0.396812L129.41 1.86834ZM198.266 49.1724C199.091 49.2461 199.82 48.637 199.894 47.8119C199.968 46.9867 199.359 46.2581 198.533 46.1843L198.4 47.6783L198.266 49.1724ZM184.119 22.3209C183.629 21.653 182.69 21.5089 182.023 21.9989C181.355 22.489 181.21 23.4278 181.701 24.0957L182.91 23.2083L184.119 22.3209ZM180.361 60.0465C179.631 60.4381 179.356 61.3473 179.748 62.0774C180.14 62.8074 181.049 63.0818 181.779 62.6902L181.07 61.3683L180.361 60.0465ZM16.1599 139.788C17.4401 139.007 17.4402 139.007 17.4402 139.007C17.44 139.007 17.4399 139.006 17.4396 139.006C17.439 139.005 17.4379 139.003 17.4365 139.001C17.4336 138.996 17.429 138.989 17.4229 138.978C17.4106 138.958 17.3918 138.927 17.3668 138.885C17.3168 138.802 17.2421 138.677 17.145 138.513C16.9508 138.183 16.6671 137.697 16.3125 137.072C15.6031 135.821 14.6107 134.019 13.4837 131.818C11.2269 127.412 8.44412 121.437 6.311 115.122C4.16966 108.783 2.72592 102.224 3.04373 96.6098C3.35881 91.0442 5.37842 86.5939 10.0088 84.0193L9.27988 82.7083L8.55093 81.3973C2.74134 84.6277 0.400951 90.2149 0.0485275 96.4403C-0.301164 102.617 1.2801 109.603 3.46877 116.082C5.66564 122.586 8.5179 128.704 10.8136 133.186C11.9629 135.43 12.9761 137.271 13.7032 138.552C14.0669 139.193 14.3592 139.695 14.5614 140.037C14.6626 140.209 14.7412 140.34 14.795 140.43C14.8219 140.475 14.8426 140.509 14.8568 140.532C14.8639 140.544 14.8694 140.553 14.8732 140.559C14.8751 140.563 14.8766 140.565 14.8777 140.567C14.8782 140.568 14.8787 140.568 14.879 140.569C14.8793 140.57 14.8796 140.57 16.1599 139.788ZM9.27988 82.7083L10.0088 84.0193C14.3188 81.6228 19.0988 83.3739 24.9191 88.3162C30.6812 93.2091 36.7899 100.661 43.4838 108.249C50.1048 115.755 57.262 123.344 64.9534 128.147C72.6993 132.984 81.1593 135.094 90.1976 131.323L89.6199 129.938L89.0423 128.554C81.1855 131.832 73.7655 130.113 66.5424 125.602C59.2647 121.057 52.3638 113.781 45.7335 106.265C39.1761 98.8315 32.8404 91.1069 26.8609 86.0294C20.9397 81.0015 14.681 77.9888 8.55093 81.3973L9.27988 82.7083ZM89.6199 129.938L90.1976 131.323C99.4152 127.476 103.247 118.462 103.647 107.93C104.047 97.3934 101.058 84.9684 96.2454 73.5063C91.4316 62.0417 84.7226 51.3736 77.5335 44.3903C70.4428 37.5026 62.3186 33.7151 55.0469 37.5733L55.7499 38.8983L56.4529 40.2234C61.8562 37.3566 68.527 39.824 75.4432 46.5422C82.261 53.1648 88.7707 63.4536 93.4794 74.6678C98.1891 85.8845 101.027 97.8601 100.649 107.817C100.271 117.779 96.7197 125.35 89.0423 128.554L89.6199 129.938ZM55.7499 38.8983L55.0471 37.5732C51.5473 39.4294 49.2964 42.1645 48.1411 45.492C46.9996 48.7798 46.9571 52.5541 47.6752 56.5067C49.1081 64.3947 53.6398 73.3776 59.4465 81.587C65.2651 89.8131 72.4646 97.4049 79.3828 102.486C82.8396 105.025 86.2805 106.977 89.4882 108.047C92.6818 109.112 95.8092 109.354 98.4937 108.22L97.9099 106.838L97.3261 105.457C95.573 106.197 93.263 106.143 90.4374 105.201C87.6259 104.263 84.466 102.497 81.1586 100.068C74.5483 95.213 67.566 87.871 61.8958 79.8546C56.2138 71.8216 51.9498 63.2531 50.6268 55.9705C49.9669 52.3378 50.0564 49.122 50.9751 46.476C51.88 43.8697 53.6175 41.7272 56.4528 40.2235L55.7499 38.8983ZM97.9099 106.838L98.4937 108.22C103.454 106.124 106.61 101.716 108.599 96.4402C110.587 91.1651 111.482 84.8405 111.814 78.57C112.147 72.2843 111.916 65.9622 111.607 60.6568C111.292 55.2762 110.91 51.0926 110.91 48.8383H109.41H107.91C107.91 51.204 108.309 55.6429 108.612 60.8317C108.919 66.0957 109.142 72.2898 108.818 78.4116C108.494 84.5486 107.623 90.5228 105.791 95.382C103.96 100.241 101.241 103.802 97.3261 105.457L97.9099 106.838ZM109.41 48.8383H110.91C110.91 43.9247 109.542 33.8345 111.323 24.047C112.204 19.2098 113.839 14.6202 116.708 10.9595C119.552 7.33071 123.67 4.53176 129.701 3.33988L129.41 1.86834L129.119 0.396812C122.399 1.72493 117.643 4.90223 114.346 9.10903C111.075 13.284 109.304 18.3894 108.372 23.5097C106.528 33.6372 107.91 44.512 107.91 48.8383H109.41ZM129.41 1.86834L129.7 3.33999C135.53 2.18995 140.751 4.04275 145.885 7.74654C151.061 11.4812 155.988 16.9796 161.181 22.8806C166.327 28.7271 171.716 34.9452 177.7 39.8511C183.702 44.7711 190.418 48.4709 198.266 49.1724L198.4 47.6783L198.533 46.1843C191.502 45.5558 185.341 42.2356 179.602 37.5309C173.845 32.8121 168.628 26.8008 163.433 20.8986C158.287 15.0508 153.14 9.28113 147.64 5.31359C142.098 1.31519 136.039 -0.968258 129.12 0.396702L129.41 1.86834ZM182.91 23.2083C181.701 24.0957 181.701 24.0958 181.701 24.0959C181.701 24.0961 181.701 24.0963 181.701 24.0966C181.702 24.0973 181.702 24.0982 181.703 24.0995C181.705 24.1021 181.708 24.1059 181.712 24.111C181.719 24.1212 181.73 24.1364 181.745 24.1565C181.775 24.1967 181.818 24.2564 181.876 24.3344C181.99 24.4903 182.158 24.7196 182.373 25.0123C182.802 25.5978 183.417 26.4375 184.16 27.4539C185.648 29.4869 187.65 32.2268 189.708 35.0548C193.848 40.7425 198.153 46.7011 199.026 48.0666L200.29 47.2584L201.554 46.4502C200.617 44.9856 196.232 38.9192 192.134 33.2894C190.074 30.4586 188.07 27.7166 186.582 25.6824C185.837 24.6653 185.222 23.825 184.792 23.239C184.578 22.946 184.409 22.7165 184.295 22.5603C184.238 22.4822 184.194 22.4224 184.164 22.3821C184.149 22.3619 184.138 22.3467 184.131 22.3364C184.127 22.3313 184.124 22.3274 184.122 22.3249C184.121 22.3236 184.12 22.3226 184.12 22.3219C184.12 22.3216 184.12 22.3214 184.119 22.3212C184.119 22.321 184.119 22.3209 182.91 23.2083ZM200.29 47.2584L199.026 48.0666C198.873 47.8264 198.898 47.6018 198.91 47.5479C198.915 47.5264 198.896 47.613 198.751 47.8222C198.463 48.2384 197.909 48.8102 197.08 49.5127C195.447 50.8977 193.06 52.5277 190.558 54.1059C188.07 55.6757 185.52 57.1615 183.588 58.2567C182.623 58.8038 181.814 59.2522 181.248 59.5635C180.965 59.7191 180.742 59.8403 180.59 59.9225C180.515 59.9635 180.457 59.9948 180.418 60.0157C180.399 60.0261 180.384 60.0339 180.375 60.0391C180.37 60.0417 180.366 60.0436 180.364 60.0448C180.363 60.0454 180.362 60.0459 180.361 60.0462C180.361 60.0463 180.361 60.0464 180.361 60.0465C180.361 60.0465 180.361 60.0465 181.07 61.3683C181.779 62.6902 181.779 62.6901 181.779 62.69C181.78 62.6899 181.78 62.6897 181.78 62.6895C181.781 62.6891 181.782 62.6885 181.783 62.6878C181.786 62.6863 181.79 62.6841 181.796 62.6812C181.806 62.6755 181.822 62.6671 181.842 62.6561C181.883 62.6342 181.943 62.6017 182.021 62.5595C182.177 62.475 182.404 62.3512 182.692 62.1928C183.269 61.8761 184.089 61.4212 185.067 60.8665C187.022 59.7583 189.616 58.2472 192.159 56.6433C194.688 55.0478 197.22 53.3271 199.02 51.8012C199.909 51.0482 200.701 50.2745 201.216 49.5321C201.473 49.1621 201.72 48.7161 201.834 48.2185C201.956 47.6885 201.933 47.044 201.554 46.4502L200.29 47.2584Z"

/** Bốn nút vuông: chép link (báo "Link copied" cho trình đọc màn hình) và chia sẻ X, Facebook, LinkedIn. */
function ShareIcons() {
  const [copied, setCopied] = React.useState(false)
  React.useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])
  return (
    <div className="flex gap-xl">
      <IconButton
        hierarchy="secondary"
        size="md"
        icon={<LinkIcon />}
        accessibleLabel="Copy link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href)
            setCopied(true)
          } catch {
            setCopied(false)
          }
        }}
      />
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

const RULE = <hr className="border-t border-secondary" />

type BlogPostProps = React.ComponentProps<"article"> & {
  category?: string
  categoryHref?: string
  readTime?: string
  title?: React.ReactNode
  description?: React.ReactNode
  authorName?: string
  authorInitials?: string
  date?: string
  dateTime?: string
  tags?: { label: string; color: BadgeColor }[]
}

export function BlogPostFeatured({
  category = "Design",
  categoryHref = "#design",
  readTime = "8 min read",
  title = "How collaboration makes us better designers",
  description = "Collaboration can make our teams stronger, and our individual designs better. Here’s how to do it well.",
  authorName = "Natali Craig",
  authorInitials = "NC",
  date = "14 Jan 2027",
  dateTime = "2027-01-14",
  tags = POST_TAGS,
  children = ARTICLE,
  className,
  ...props
}: BlogPostProps) {
  return (
    <article
      data-slot="blog-post-featured"
      className={cn("bg-primary", className)}
      {...props}
    >
      <header className="py-8xl desktop:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:gap-5xl">
          <div className="flex flex-col gap-5xl tablet:gap-7xl desktop:flex-1 desktop:basis-[696px]">
            <div className="flex flex-col gap-2xl tablet:gap-4xl">
              <div className="flex flex-col gap-2xl">
                <BadgeGroup
                  href={categoryHref}
                  type="pill-color"
                  color="brand"
                  size="md"
                  showIcon={false}
                  label={category}
                >
                  {readTime}
                </BadgeGroup>
                <h1 className="text-display-lg font-semibold text-primary tablet:text-display-xl">
                  {title}
                </h1>
              </div>
              <p className="max-w-[560px] text-lg text-tertiary tablet:text-xl">
                {description}
              </p>
            </div>
            <AuthorLabel
              name={authorName}
              detail={
                <>
                  Published <time dateTime={dateTime}>{date}</time>
                </>
              }
              initials={authorInitials}
            />
          </div>
          <div
            aria-hidden="true"
            className="relative h-[400px] bg-tertiary desktop:h-[720px] desktop:w-[512px] print:break-inside-avoid desktop:print:h-[560px]"
          >
            <div className="pointer-events-none absolute inset-0 hidden desktop:block rtl:-scale-x-100">
              <svg
                viewBox="0 0 201.9 141.289"
                preserveAspectRatio="none"
                focusable="false"
                // Trái là trái thật của hình: cả lớp đã lật một lần ở khung ngoài.
                style={{ left: -42 }}
                className="absolute top-[762px] h-[199px] w-[287px] origin-[0_0] -rotate-[141deg] text-fg-primary"
              >
                <path d={ARROW} fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto w-full max-w-[1280px] px-2xl pb-8xl tablet:px-3xl tablet:pb-10xl">
        <div className="mx-auto flex max-w-[1024px] gap-8xl">
          <aside
            aria-label="Article details"
            className="hidden w-[240px] shrink-0 flex-col gap-5xl self-start desktop:sticky desktop:top-5xl desktop:flex"
          >
            {RULE}
            <nav aria-labelledby="toc-title" className="flex flex-col gap-2xl">
              <h2
                id="toc-title"
                className="text-md font-semibold text-brand-tertiary"
              >
                Table of contents
              </h2>
              <ul className="flex flex-col gap-xl">
                {TOC.map((t) => (
                  <li key={t.id} className="flex">
                    <Link href={`#${t.id}`} size="md" hierarchy="gray">
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {RULE}
            <ShareIcons />
          </aside>
          <div className="flex w-full max-w-[672px] flex-col">
            {children}
            <div className="flex flex-col gap-4xl">
              <div className="relative pt-4xl before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-(--color-border-secondary)">
                <TagList tags={tags} />
              </div>
              <div className="desktop:hidden">
                <ShareIcons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
