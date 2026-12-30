"use client"

import * as React from "react"
import LinkIcon from "@healing-icons/react/outline/link"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block blog-post-09 (Figma Blog post page header 1429:223090, type split-image-03): trang bài viết blog có thanh bên mục lục.
// Đầu trang: desktop (từ 1024) đệm trên 64 dưới 96, khung 1280 lề 20 chia hai cột bằng nhau cách 32: chữ canh giữa dọc (thụt phải 32):
// Badge group badge-modern brand md (chủ đề, thời gian đọc) cách tiêu đề 16, h1 Display lg Semibold, mô tả Text xl rộng tối đa 448 cách
// 24; ảnh cao 640. Dưới desktop: ảnh cao 240 tràn mép trên cùng, chữ bên dưới cách 64 (lề 16, tablet 20; mô tả cách 16), đệm dưới 64.
// Thân (đệm dưới 96, mobile 64): desktop thanh bên 280 cách thân bài 672 là 64, cả cụm giữa khung; thanh bên dính khi cuộn, các phần
// cách nhau 32 và vạch border-secondary: mục lục (nav, liên kết tới các h2), người đóng góp (Avatar 48, tên, chức danh, cách 16), ô
// đăng ký bản tin (Input lg, nút Subscribe rộng đầy, cách 16), nút chép link và chia sẻ. Dưới desktop không có thanh bên: cuối bài
// thêm người đóng góp và nút chia sẻ (cách 32), như Figma.
// Lệch Figma có lý do: tiêu đề mẫu Figma nhắc tên sản phẩm thật, code đổi thành tên công ty mẫu Layers; khung nổi bật cuối bài đặt
// tên "Conclusion" để khớp mục cuối của mục lục. Ảnh là ô nền bg-tertiary.

type Author = { name: string; role: string; initials: string }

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
          Image courtesy of Vlada Karpovich via{" "}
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
    <ArticleQuote author={QUOTE_AUTHOR} center>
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
          Image courtesy of Jasmin Chew via{" "}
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

const CONTRIBUTORS: Author[] = [
  { name: "Phoenix Baker", role: "Product Manager", initials: "PB" },
  { name: "Lori Bryson", role: "Product Manager", initials: "LB" },
  { name: "Loki Bright", role: "Frontend Engineer", initials: "LB" },
]

/** Tiêu đề một phần của thanh bên: Text md Semibold brand. */
function SideTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-md font-semibold text-brand-tertiary">{children}</h2>
  )
}

function Contributors({ people }: { people: Author[] }) {
  return (
    <section className="flex flex-col gap-4xl">
      <SideTitle>Contributors</SideTitle>
      <ul className="flex flex-col gap-2xl">
        {people.map((p) => (
          <li key={p.name}>
            <AuthorLabel name={p.name} detail={p.role} initials={p.initials} />
          </li>
        ))}
      </ul>
    </section>
  )
}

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

function Newsletter() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section className="flex flex-col gap-2xl">
      <SideTitle>Subscribe to our newsletter</SideTitle>
      <form
        className="flex flex-col gap-2xl"
        onSubmit={(event) => {
          event.preventDefault()
          setDone(true)
        }}
      >
        <Field>
          <FieldLabel htmlFor={`${id}-email`} className="sr-only">
            Email
          </FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            size="lg"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Subscribe
        </Button>
        <p role="status" className="text-sm text-secondary empty:hidden">
          {done ? "Thanks for subscribing. Check your inbox to confirm." : ""}
        </p>
      </form>
    </section>
  )
}

const RULE = <hr className="border-t border-secondary" />

type BlogPostProps = React.ComponentProps<"article"> & {
  category?: string
  categoryHref?: string
  readTime?: string
  title?: React.ReactNode
  description?: React.ReactNode
  contributors?: Author[]
}

export function BlogPostToc({
  category = "Product",
  categoryHref = "#product",
  readTime = "8 min read",
  title = "Migrating to Layers 101",
  description = "Layers helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
  contributors = CONTRIBUTORS,
  children = ARTICLE,
  className,
  ...props
}: BlogPostProps) {
  return (
    <article
      data-slot="blog-post-toc"
      className={cn("bg-primary", className)}
      {...props}
    >
      <header className="pb-8xl desktop:pt-8xl desktop:pb-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col-reverse gap-8xl desktop:flex-row desktop:items-center desktop:gap-5xl desktop:px-3xl">
          <div className="flex flex-col gap-2xl px-2xl tablet:gap-4xl tablet:px-3xl desktop:flex-1 desktop:px-0 desktop:pe-5xl">
            <div className="flex flex-col gap-2xl">
              <BadgeGroup
                href={categoryHref}
                type="badge-modern"
                color="brand"
                size="md"
                showIcon={false}
                label={category}
              >
                {readTime}
              </BadgeGroup>
              <h1 className="text-display-lg font-semibold text-primary">
                {title}
              </h1>
            </div>
            <p className="max-w-[448px] text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="h-[240px] bg-tertiary desktop:h-[640px] desktop:flex-1 desktop:print:h-[560px]"
          />
        </div>
      </header>
      <div className="mx-auto w-full max-w-[1280px] px-2xl pb-8xl tablet:px-3xl tablet:pb-10xl">
        <div className="flex justify-center gap-8xl">
          <aside
            aria-label="Article details"
            className="hidden w-[280px] shrink-0 flex-col gap-5xl self-start desktop:sticky desktop:top-5xl desktop:flex"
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
            <Contributors people={contributors} />
            {RULE}
            <Newsletter />
            {RULE}
            <ShareIcons />
          </aside>
          <div className="flex w-full max-w-[672px] flex-col">
            {children}
            <div className="flex flex-col gap-5xl desktop:hidden">
              <Contributors people={contributors} />
              <Newsletter />
              <ShareIcons />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
