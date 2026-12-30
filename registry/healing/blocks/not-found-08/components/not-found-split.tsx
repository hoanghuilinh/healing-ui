"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Link } from "@/registry/healing/ui/link"

// Block not-found-07 đến 11 (Figma 404 section 1607:263544, type split-image-01 đến 05): trang 404 chữ trái, ảnh phải.
// Tiêu đề Display xl (mobile Display md) là h1, mô tả Text xl (mobile lg, desktop rộng tối đa 448) cách 24 (mobile 16); phần
// thao tác cách chữ 48 (mobile 32). Mobile: chữ trên, ảnh dưới cách 64 (rộng tràn khung, cao 240 hoặc 280), đệm trên dưới 64.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); truyền prop image (thẻ <img>) khi có ảnh thật.
// variant icon-search (split-image-01): nửa trái 720 chữ rộng 512 căn giữa; Featured icon xl (mobile lg) cách tiêu đề 24 (mobile
// 16), sau lưng là vòng tròn đồng tâm border-secondary mờ dần; ô tìm có nút primary. Ảnh nửa phải cách mép trên, dưới, phải 24.
// variant photo (split-image-02): như icon-search nhưng không icon, hai nút Go back và Take me home; ảnh tràn nửa phải.
// variant search (split-image-03): tiêu đề dài (rộng 480), ô tìm; ảnh tràn nửa phải.
// variant badge (split-image-04): trong khung 1280, chữ 512 bên trái căn giữa dọc, ảnh 696 x 800 bên phải; Badge modern có chấm
// cách tiêu đề 16 (mobile 12); hai nút Go back và Go home.
// variant resources (split-image-05): như badge nhưng subheading 404 error, ô tìm và 3 link gợi ý (Link md có mũi tên, mô tả
// cách 4, mục cách 24) cách ô tìm 48 (mobile 32).

export type NotFoundSplitVariant =
  "icon-search" | "photo" | "search" | "badge" | "resources"

export type NotFoundSplitResource = {
  title: string
  description: string
  href: string
}

const RESOURCES: NotFoundSplitResource[] = [
  {
    title: "Documentation",
    description: "Dive in to learn all about our product.",
    href: "#docs",
  },
  {
    title: "Our blog",
    description: "Read the latest posts on our blog.",
    href: "#blog",
  },
  {
    title: "Chat to support",
    description: "Our friendly team is here to help.",
    href: "#support",
  },
]

const SEARCH_COPY =
  "Sorry, the page you are looking for doesn’t exist or has been moved. Try searching our site:"

const COPY: Record<
  NotFoundSplitVariant,
  { title: string; description: React.ReactNode }
> = {
  "icon-search": { title: "404 error", description: SEARCH_COPY },
  photo: {
    title: "Page not found",
    description:
      "Sorry, the page you are looking for doesn’t exist or has been moved. Here are some helpful links:",
  },
  search: {
    title: "Uh oh, we can’t find that page...",
    description: SEARCH_COPY,
  },
  badge: {
    title: "Page not found",
    description: (
      <>
        Sorry, the page you are looking for doesn’t exist.{" "}
        <br className="max-tablet:hidden" />
        Here are some helpful links:
      </>
    ),
  },
  resources: {
    title: "We lost this page",
    description: "Sorry, the page you are looking for doesn’t exist.",
  },
}

type NotFoundSplitProps = React.ComponentProps<"section"> & {
  variant?: NotFoundSplitVariant
  title?: React.ReactNode
  description?: React.ReactNode
  homeHref?: string
  resources?: NotFoundSplitResource[]
  /** Ảnh bên phải (thường là <img className="size-full object-cover" />); mặc định là ô nền bg-tertiary. */
  image?: React.ReactNode
  onSearch?: (query: string) => void
}

// Vòng tròn đồng tâm trang trí (Figma Background pattern type circles 768), tâm trùng tâm khung relative chứa nó.
function CirclesPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -mt-[384px] size-[768px] -translate-x-1/2 bg-[repeating-radial-gradient(circle,transparent_0_47px,var(--color-border-secondary)_47px_48px)] [mask-image:radial-gradient(closest-side,black,transparent)]"
    />
  )
}

function SearchForm({ onSearch }: { onSearch?: (query: string) => void }) {
  return (
    <form
      role="search"
      className="flex w-full flex-col gap-2xl tablet:max-w-[448px] tablet:flex-row print:break-inside-avoid"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        onSearch?.(data.get("q") as string)
      }}
    >
      <InputGroup size="lg" className="flex-1">
        <InputGroupAddon>
          <MagnifierIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          name="q"
          aria-label="Search our site"
          placeholder="Search our site"
          className="tablet:py-xl"
        />
      </InputGroup>
      <Button type="submit" size="lg" className="tablet:hidden">
        Search
      </Button>
      <Button type="submit" size="xl" className="hidden tablet:inline-flex">
        Search
      </Button>
    </form>
  )
}

export function NotFoundSplit({
  variant = "photo",
  title,
  description,
  homeHref = "/",
  resources = RESOURCES,
  image,
  onSearch,
  className,
  ...props
}: NotFoundSplitProps) {
  const copy = COPY[variant]
  const boxed = variant === "badge" || variant === "resources"
  const hasSearch =
    variant === "icon-search" || variant === "search" || variant === "resources"
  const heading = (
    <h1
      className={cn(
        "text-display-lg font-semibold text-primary tablet:text-display-xl",
        variant === "search" && "desktop:max-w-[480px]"
      )}
    >
      {title ?? copy.title}
    </h1>
  )

  let headingBlock: React.ReactNode = heading
  if (variant === "icon-search") {
    headingBlock = (
      <div className="flex flex-col items-start gap-2xl tablet:gap-4xl">
        <div className="relative">
          <CirclesPattern />
          <FeaturedIcon
            size="lg"
            color="gray"
            type="modern"
            className="tablet:hidden"
          >
            <MagnifierIcon />
          </FeaturedIcon>
          <FeaturedIcon
            size="xl"
            color="gray"
            type="modern"
            className="hidden tablet:inline-flex"
          >
            <MagnifierIcon />
          </FeaturedIcon>
        </div>
        {heading}
      </div>
    )
  } else if (variant === "badge") {
    headingBlock = (
      <div className="flex flex-col items-start gap-xl tablet:gap-2xl">
        <Badge type="modern" size="lg" color="brand" dot>
          404 error
        </Badge>
        {heading}
      </div>
    )
  } else if (variant === "resources") {
    headingBlock = (
      <div className="flex flex-col gap-xl">
        <p className="text-md font-semibold text-brand-secondary">404 error</p>
        {heading}
      </div>
    )
  }

  const content = (
    <div className="flex w-full flex-col gap-5xl tablet:gap-7xl desktop:max-w-[512px]">
      <div className="flex flex-col gap-2xl tablet:gap-4xl">
        {headingBlock}
        <p className="text-lg text-tertiary tablet:text-xl desktop:max-w-[448px]">
          {description ?? copy.description}
        </p>
      </div>
      {hasSearch ? <SearchForm onSearch={onSearch} /> : null}
      {variant === "photo" || variant === "badge" ? (
        <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row tablet:flex-wrap">
          <Button
            size="xl"
            hierarchy="secondary"
            iconLeading={<ArrowLeftIcon className="rtl:-scale-x-100" />}
            onClick={() => window.history.back()}
          >
            Go back
          </Button>
          <Button size="xl" render={<a href={homeHref} />}>
            {variant === "photo" ? "Take me home" : "Go home"}
          </Button>
        </div>
      ) : null}
      {variant === "resources" ? (
        <ul className="flex flex-col gap-4xl">
          {resources.map((item) => (
            <li key={item.href} className="flex flex-col items-start gap-xs">
              <Link
                href={item.href}
                size="md"
                iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
              >
                {item.title}
              </Link>
              <p className="text-md text-tertiary">{item.description}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )

  const media = image ?? <div className="size-full bg-tertiary" />

  if (boxed) {
    return (
      <section
        data-variant={variant}
        className={cn(
          "isolate mx-auto grid w-full max-w-[1280px] gap-8xl px-2xl tablet:px-3xl desktop:grid-cols-[492fr_696fr] desktop:items-center desktop:gap-[52px]",
          className
        )}
        {...props}
      >
        {content}
        <div
          data-slot="not-found-image"
          className="h-[280px] overflow-hidden desktop:h-[800px] desktop:print:h-[560px]"
        >
          {media}
        </div>
      </section>
    )
  }

  return (
    <section
      data-variant={variant}
      className={cn(
        "isolate grid w-full gap-8xl py-8xl desktop:min-h-svh desktop:grid-cols-2 desktop:gap-0 desktop:py-0 desktop:print:min-h-[560px]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center px-2xl tablet:px-3xl desktop:px-8xl">
        {content}
      </div>
      <div
        className={cn(
          "px-2xl tablet:px-3xl desktop:px-0",
          variant === "icon-search" && "desktop:py-4xl desktop:pe-4xl"
        )}
      >
        <div
          data-slot="not-found-image"
          className="h-[240px] overflow-hidden desktop:h-full"
        >
          {media}
        </div>
      </div>
    </section>
  )
}
