"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareCodeIcon from "@healing-icons/react/outline/square-code"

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

// Block not-found-03 đến 06 (Figma 404 section 1607:263544, type simple-03 đến 06): trang 404 chữ căn giữa, khung 1280 lề 20
// (mobile 16). Tiêu đề Display xl (mobile Display md) là h1, mô tả Text xl (mobile lg) cách 24 (mobile 16); hai nút xl Go back
// (secondary, quay lại trang trước) và Go home cách chữ 48 (mobile 32), desktop cạnh nhau, mobile xếp dọc tràn rộng, nút chính trên.
// variant icon (simple-03): Featured icon xl (mobile lg) cách tiêu đề 24 (mobile 16), sau lưng là lưới nền 768 ô 48 (mobile 480 ô
// 32) màu border-secondary mờ dần ra ngoài, tâm lưới ở tâm icon. Figma mobile có thêm 3 Feature text mà desktop không có và cột chữ
// mobile chỉ rộng 48: code theo desktop.
// variant cards (simple-04): subheading 404 error trên tiêu đề (cách 12); dưới nút cách 96 (mobile 64) là 3 thẻ nền bg-secondary
// đệm 24 (mobile 20), icon 24 màu brand, cách 48 (mobile 32) là tên, mô tả (cách 8, mobile 4) và Link "Learn more" (cách 20,
// mobile 16); desktop 3 cột cách 32, mobile xếp dọc cách 16.
// variant search (simple-05): sau chữ là hình "404" cỡ 880 x 356 màu bg-tertiary (desktop, vector của Figma); ô tìm rộng 448
// (Input lg cao 48 và nút xl secondary Search cách 16; mobile xếp dọc, cao 44) cách chữ 48 (mobile 32), nút cách ô tìm 48 (32).
// variant list (simple-06): Badge modern có chấm cách tiêu đề 16, lưới nền như variant icon (tâm ở Badge); dưới nút cách 64
// (mobile 32) là danh sách link rộng 512 có đường kẻ: mỗi dòng đệm dọc 20, Featured icon lg (mobile md, nằm trên), tên Text lg,
// mô tả Text md, mũi tên 24 bên phải. Figma mobile thêm ô tìm mà desktop không có: code theo desktop.

export type NotFoundCenterVariant = "icon" | "cards" | "search" | "list"

export type NotFoundResource = {
  icon: React.ReactNode
  title: string
  description: string
  href: string
}

const RESOURCES: NotFoundResource[] = [
  {
    icon: <SquareCodeIcon />,
    title: "Documentation",
    description: "Dive in to learn all about our product.",
    href: "#docs",
  },
  {
    icon: <BookOpenIcon />,
    title: "Our blog",
    description: "Read the latest posts on our blog.",
    href: "#blog",
  },
  {
    icon: <MsgsIcon />,
    title: "Chat to us",
    description: "Can’t find what you’re looking for?",
    href: "#support",
  },
]

const COPY: Record<
  NotFoundCenterVariant,
  { title: string; description: React.ReactNode; home: string }
> = {
  icon: {
    title: "Page not found",
    description: (
      <>
        The page you are looking for doesn’t exist.{" "}
        <br className="max-tablet:hidden" />
        Here are some helpful links:
      </>
    ),
    home: "Take me home",
  },
  cards: {
    title: "We lost this page",
    description: (
      <>
        We searched high and low, but couldn’t find what you’re looking for.{" "}
        <br className="max-tablet:hidden" />
        Let’s find a better place for you to go.
      </>
    ),
    home: "Go home",
  },
  search: {
    title: "We lost this page",
    description:
      "The page you are looking for doesn’t exist or has been moved.",
    home: "Go home",
  },
  list: {
    title: "We can’t find this page",
    description:
      "The page you are looking for doesn’t exist or has been moved.",
    home: "Go home",
  },
}

type NotFoundCenterProps = React.ComponentProps<"section"> & {
  variant?: NotFoundCenterVariant
  title?: React.ReactNode
  description?: React.ReactNode
  homeHref?: string
  resources?: NotFoundResource[]
  /** Gọi khi gửi ô tìm (variant search); mặc định không làm gì. */
  onSearch?: (query: string) => void
}

// Lưới nền trang trí: ô vuông kẻ border-secondary, mờ dần theo hình tròn. Đặt trong khung relative, tâm trùng tâm khung đó.
function GridPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -mt-[240px] size-[480px] -translate-x-1/2 bg-[linear-gradient(to_right,var(--color-border-secondary)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border-secondary)_1px,transparent_1px)] [mask-image:radial-gradient(closest-side,black,transparent)] bg-size-[32px_32px] tablet:bg-size-[48px_48px] tablet:not-print:-mt-[384px] tablet:not-print:size-[768px]"
    />
  )
}

// Hình chữ "404" của Figma (vector, 880 x 356), chỉ để trang trí.
function Digits404({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 880 357"
      className={cn("fill-(--color-bg-tertiary)", className)}
    >
      <path
        fillRule="evenodd"
        d="M 439.3 356.4 C 411.7 356.4 387.9 349.4 368.1 335.3 C 348.3 321.2 333.1 300.8 322.5 274.2 C 312 247.4 306.7 215.2 306.7 177.6 C 306.8 140 312.1 108 322.7 81.6 C 333.3 55 348.5 34.8 368.2 20.9 C 388.1 7 411.8 0 439.3 0 C 466.9 0 490.6 7 510.5 20.9 C 530.3 34.8 545.5 55 556 81.6 C 566.7 108.1 572 140.1 572 177.6 C 572 215.4 566.7 247.6 556 274.3 C 545.5 301 530.3 321.3 510.5 335.3 C 490.7 349.4 467 356.4 439.3 356.4Z M 439.3 303.7 C 460.9 303.7 477.8 293 490.3 271.8 C 502.8 250.5 509.1 219.1 509.1 177.6 C 509.1 150.2 506.3 127.2 500.5 108.5 C 494.8 89.9 486.8 75.8 476.3 66.4 C 465.9 56.8 453.6 52.1 439.3 52.1 C 417.9 52.1 401 62.7 388.6 84.1 C 376.1 105.3 369.9 136.5 369.7 177.6 C 369.6 205.1 372.4 228.3 378 247 C 383.7 265.8 391.8 280 402.2 289.5 C 412.6 298.9 425 303.7 439.3 303.7Z"
      />
      <path
        fillRule="evenodd"
        d="M 0 285.8 L 0 236.1 L 146.1 4.7 L 223.8 4.7 L 223.8 234.4 L 267.8 234.4 L 267.8 285.8 L 223.8 285.8 L 223.8 349.8 L 164.3 349.8 L 164.3 285.8 L 0 285.8Z M 162.2 75.5 L 164.9 75.5 L 164.9 234.4 L 63.9 234.4 L 63.9 231.7 L 162.2 75.5Z"
      />
      <path
        fillRule="evenodd"
        d="M 612.2 236.1 L 612.2 285.8 L 776.4 285.8 L 776.4 349.8 L 836 349.8 L 836 285.8 L 880 285.8 L 880 234.4 L 836 234.4 L 836 4.7 L 758.3 4.7 L 612.2 236.1Z M 777.1 75.5 L 774.4 75.5 L 676.1 231.7 L 676.1 234.4 L 777.1 234.4 L 777.1 75.5Z"
      />
    </svg>
  )
}

function SearchForm({ onSearch }: { onSearch?: (query: string) => void }) {
  return (
    <form
      role="search"
      className="flex w-full flex-col gap-2xl tablet:w-[448px] tablet:flex-row print:break-inside-avoid"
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
      <Button
        type="submit"
        size="lg"
        hierarchy="secondary"
        className="tablet:hidden"
      >
        Search
      </Button>
      <Button
        type="submit"
        size="xl"
        hierarchy="secondary"
        className="hidden tablet:inline-flex"
      >
        Search
      </Button>
    </form>
  )
}

export function NotFoundCenter({
  variant = "icon",
  title,
  description,
  homeHref = "/",
  resources = RESOURCES,
  onSearch,
  className,
  ...props
}: NotFoundCenterProps) {
  const copy = COPY[variant]
  const heading = (
    <h1 className="text-display-lg font-semibold text-primary tablet:text-display-xl">
      {title ?? copy.title}
    </h1>
  )
  const desc = (
    <p className="text-lg text-tertiary tablet:text-xl">
      {description ?? copy.description}
    </p>
  )
  const buttons = (
    <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
      <Button
        size="xl"
        hierarchy="secondary"
        iconLeading={<ArrowLeftIcon className="rtl:-scale-x-100" />}
        onClick={() => window.history.back()}
      >
        Go back
      </Button>
      <Button size="xl" render={<a href={homeHref} />}>
        {copy.home}
      </Button>
    </div>
  )

  let top: React.ReactNode
  if (variant === "icon") {
    top = (
      <div className="flex flex-col items-center gap-2xl tablet:gap-4xl">
        <div className="relative flex">
          <GridPattern />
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
        <div className="flex flex-col gap-2xl tablet:gap-4xl">
          {heading}
          {desc}
        </div>
      </div>
    )
  } else if (variant === "list") {
    top = (
      <div className="flex flex-col items-center gap-2xl tablet:gap-4xl">
        <div className="flex flex-col items-center gap-2xl">
          <div className="relative flex">
            <GridPattern />
            <Badge type="modern" size="lg" color="brand" dot>
              404 error
            </Badge>
          </div>
          {heading}
        </div>
        {desc}
      </div>
    )
  } else if (variant === "cards") {
    top = (
      <div className="flex flex-col gap-2xl tablet:gap-4xl">
        <div className="flex flex-col gap-xl">
          <p className="text-md font-semibold text-brand-secondary">
            404 error
          </p>
          {heading}
        </div>
        {desc}
      </div>
    )
  } else {
    top = (
      <div className="relative flex w-full flex-col items-center gap-2xl tablet:gap-4xl">
        <Digits404 className="absolute top-[-81px] left-1/2 -z-10 hidden w-[880px] -translate-x-1/2 desktop:block" />
        {heading}
        {desc}
      </div>
    )
  }

  return (
    <section
      className={cn(
        "isolate mx-auto flex w-full max-w-[1280px] flex-col items-center px-2xl text-center tablet:px-3xl",
        variant === "cards"
          ? "gap-8xl tablet:gap-10xl"
          : variant === "list"
            ? "gap-5xl tablet:gap-8xl"
            : "",
        className
      )}
      {...props}
    >
      <div className="flex w-full max-w-[768px] flex-col items-center gap-5xl tablet:gap-7xl">
        {top}
        {variant === "search" ? <SearchForm onSearch={onSearch} /> : null}
        {buttons}
      </div>
      {variant === "cards" ? (
        <ul className="grid w-full gap-2xl text-start tablet:grid-cols-3 tablet:gap-5xl">
          {resources.map((item) => (
            <li
              key={item.href}
              className="flex flex-col items-start gap-5xl bg-secondary p-3xl forced-edge tablet:gap-7xl tablet:p-4xl print:break-inside-avoid"
            >
              <span className="text-fg-brand-primary [&_svg]:size-4xl">
                {item.icon}
              </span>
              <div className="flex flex-col gap-2xl tablet:gap-3xl">
                <div className="flex flex-col gap-xs tablet:gap-md">
                  <h2 className="text-lg font-semibold text-primary">
                    {item.title}
                  </h2>
                  <p className="text-md text-tertiary">{item.description}</p>
                </div>
                <Link
                  href={item.href}
                  size="md"
                  iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                  className="w-fit"
                >
                  Learn more
                  <span className="sr-only">
                    {" "}
                    about {item.title.toLowerCase()}
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {variant === "list" ? (
        <ul className="w-full divide-y divide-(--color-border-secondary) border-y border-secondary text-start tablet:w-[512px]">
          {resources.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group flex flex-col gap-2xl rounded-xs py-3xl outline-none focus-visible:shadow-focus-ring tablet:flex-row tablet:gap-3xl"
              >
                <FeaturedIcon
                  size="md"
                  color="gray"
                  type="modern"
                  className="shrink-0 tablet:hidden"
                >
                  {item.icon}
                </FeaturedIcon>
                <FeaturedIcon
                  size="lg"
                  color="gray"
                  type="modern"
                  className="hidden shrink-0 tablet:inline-flex"
                >
                  {item.icon}
                </FeaturedIcon>
                <span className="flex flex-1 items-start gap-md">
                  <span className="flex flex-1 flex-col gap-xs">
                    <span className="text-lg font-semibold text-primary">
                      {item.title}
                    </span>
                    <span className="text-md text-tertiary">
                      {item.description}
                    </span>
                  </span>
                  <ArrowRightIcon className="mt-xxs size-4xl shrink-0 text-fg-quaternary group-hover:text-fg-quaternary-hover rtl:-scale-x-100" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
