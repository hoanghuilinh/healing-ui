"use client"

import * as React from "react"
import CopyIcon from "@healing-icons/react/outline/copy"
import LinkIcon from "@healing-icons/react/outline/link"
import PaperPlaneIcon from "@healing-icons/react/outline/paper-plane"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Input } from "@/registry/healing/ui/input"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block blog-post-05 (Figma Blog post page header 1429:223090, type large-image-03): trang bài viết blog có ảnh bìa rộng và cột
// đăng ký bản tin. Đầu trang (đệm trên dưới 96, mobile 64; khung 1280 lề 20, mobile 16; chữ cách ảnh 64): Badge group pill-color
// brand md (chủ đề, thời gian đọc; liên kết tới chủ đề) cách tiêu đề 16, h1 Display lg Semibold, mô tả Text xl (mobile lg) cách 24
// (mobile 16), chữ trái tối đa 768. Ảnh bìa rộng đầy khung cao 653 (mobile 253); dưới ảnh cách 32 hàng "Written by" và
// "Published on" (nhãn Text sm Semibold brand, giá trị Text lg Medium, cách 12; hai cột cách 48) và nút Copy link, chia sẻ ở bên
// phải (mobile xuống dưới, cách 32).
// Thân (đệm dưới 96, mobile 64): desktop hai cột cách 96 giữa khung: Rich text 672 và cột 384 có thẻ "Weekly newsletter" (nền
// bg-secondary, bo 16, đệm 32, mobile 24: Featured icon xl gray modern, tiêu đề Text xl Semibold, mô tả Text md cách 4, ô email
// Input lg và nút Subscribe rộng đầy cách 16). Dưới desktop thẻ xuống sau bài, cách 48.
// Ảnh là ô nền bg-tertiary.

type Author = { name: string; role: string; initials: string }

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
      ratio="landscape"
      caption={
        <>
          Image courtesy of Moose Photos via{" "}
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
  </>
)

/** Thẻ đăng ký bản tin (Figma Blog subscribe card): gửi xong báo trong vùng role=status. */
function SubscribeCard() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <div className="flex w-full flex-col gap-4xl rounded-2xl bg-secondary p-4xl shadow-xs inset-ring inset-ring-(--color-border-secondary) tablet:p-5xl print:break-inside-avoid">
      <FeaturedIcon type="modern" color="gray" size="xl">
        <PaperPlaneIcon className="rtl:-scale-x-100" />
      </FeaturedIcon>
      <div className="flex flex-col gap-xs">
        <h2 className="text-xl font-semibold text-primary">
          Weekly newsletter
        </h2>
        <p className="text-md text-tertiary">
          No spam. Just the latest releases and tips, interesting articles, and
          exclusive interviews in your inbox every week.
        </p>
      </div>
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
    </div>
  )
}

/** Một cột thông tin dưới ảnh bìa: nhãn Text sm Semibold brand, giá trị Text lg Medium, cách 12. */
function Meta({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-xl">
      <p className="text-sm font-semibold text-brand-tertiary">{label}</p>
      <p className="text-lg font-medium text-primary">{children}</p>
    </div>
  )
}

type BlogPostProps = React.ComponentProps<"article"> & {
  category?: string
  categoryHref?: string
  readTime?: string
  title?: React.ReactNode
  description?: React.ReactNode
  authorName?: string
  date?: string
  dateTime?: string
}

export function BlogPostSidebar({
  category = "Leadership",
  categoryHref = "#leadership",
  readTime = "8 min read",
  title = "Leadership lessons from sports",
  description = "Like to know the secrets of turning a struggling team into a winning one? Here are the lessons that made the difference.",
  authorName = "Alec Whitten",
  date = "17 Jan 2027",
  dateTime = "2027-01-17",
  children = ARTICLE,
  className,
  ...props
}: BlogPostProps) {
  return (
    <article
      data-slot="blog-post-sidebar"
      className={cn("bg-primary", className)}
      {...props}
    >
      <header className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl py-8xl tablet:px-3xl tablet:py-10xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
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
            <h1 className="text-display-lg font-semibold text-primary">
              {title}
            </h1>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="flex flex-col gap-5xl">
          <div
            aria-hidden="true"
            className="h-[253px] w-full bg-tertiary tablet:h-[653px] desktop:print:h-[560px]"
          />
          <div className="flex flex-wrap items-start justify-between gap-x-4xl gap-y-5xl">
            <div className="flex gap-7xl">
              <Meta label="Written by">{authorName}</Meta>
              <Meta label="Published on">
                <time dateTime={dateTime}>{date}</time>
              </Meta>
            </div>
            <ShareLinks />
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl pb-8xl tablet:px-3xl tablet:pb-10xl desktop:flex-row desktop:items-start desktop:justify-center desktop:gap-10xl">
        <div className="flex w-full max-w-[672px] flex-col">{children}</div>
        <aside
          aria-label="Newsletter"
          className="w-full tablet:max-w-[672px] desktop:w-[384px] desktop:shrink-0"
        >
          <SubscribeCard />
        </aside>
      </div>
    </article>
  )
}
