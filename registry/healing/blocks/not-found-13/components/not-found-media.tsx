"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"

import { ScreenMockup } from "./screen-mockup"

// Block not-found-12 đến 14 (Figma 404 section 1607:263544, type illustration, screen-mockup, under-maintenance): trang 404 trong
// khung 1280, chữ trái căn giữa dọc, hình phải. Subheading 404 error (Text md Semibold brand) cách tiêu đề 12; tiêu đề Display xl
// (mobile Display md) là h1; mô tả Text xl (mobile lg, desktop rộng tối đa 448) cách 24 (mobile 16); thao tác cách chữ 48 (32).
// variant illustration: hình mây có kính lúp (Figma Illustration style cloud, lg 480 x 349, mobile sm 152 x 118 nằm trên chữ cách
// 32); hai nút Go back, Take me home. Cột chữ và cột hình mỗi bên 604 cách 32.
// variant screen: cột chữ 512; Modern screen mockup 1024 x 687 lệch lên 45 và tràn ra mép phải màn hình (bị cắt); mobile màn hình
// 343 x 230 dưới chữ cách 64, chữ căn giữa cho tới desktop; hai nút Go back, Go home.
// variant maintenance: hình nét chữ 404 (514 x 164, mobile 280 x 89 nằm trên chữ cách 32, nét fg-quaternary); ô tìm có nút primary.
// Hình đều là SVG trang trí (aria-hidden), màu theo token nên đổi theo theme.

export type NotFoundMediaVariant = "illustration" | "screen" | "maintenance"

const COPY: Record<
  NotFoundMediaVariant,
  { title: string; description: React.ReactNode }
> = {
  illustration: {
    title: "Page not found",
    description: (
      <>
        Sorry, the page you are looking for doesn’t exist.{" "}
        <br className="max-tablet:hidden" />
        Here are some helpful links:
      </>
    ),
  },
  screen: {
    title: "Under maintenance",
    description:
      "The page you’re looking for is currently under maintenance and will be back soon. Stay tuned!",
  },
  maintenance: {
    title: "Under maintenance",
    description:
      "Sorry, the page you are looking for doesn’t exist or has been moved. Try searching our site:",
  },
}

type NotFoundMediaProps = React.ComponentProps<"section"> & {
  variant?: NotFoundMediaVariant
  title?: React.ReactNode
  description?: React.ReactNode
  homeHref?: string
  onSearch?: (query: string) => void
}

// Các chấm quanh mây (cx, cy, r). Cỡ nhỏ của Figma không phải bản thu nhỏ đều: kính lúp to hơn so với mây.
const CLOUD_DOTS = [
  [240, 174.5, 174.5],
  [56.7, 43.6, 17.5],
  [432, 274.9, 13.1],
  [54.5, 301.1, 21.8],
  [458.2, 100.4, 21.8],
  [416.7, 24, 15.3],
] as const
const CLOUD_DOTS_SM = [
  [76, 52, 52],
  [21, 19, 5],
  [18, 109, 7],
  [145, 35, 7],
  [134, 8, 4],
] as const

// Figma Illustration style cloud (vector xuất từ Figma, đổi màu sang token; bỏ lớp blur nền dưới kính lúp). small là cỡ sm 152 x 118.
function CloudIllustration({
  small = false,
  className,
}: {
  small?: boolean
  className?: string
}) {
  const id = React.useId()
  const g = (n: number) => `${id}-g${n}`
  // Bóng shadow-xl của Figma, ở cỡ lớn phóng theo hình.
  const k = small ? 1 : 2.18
  const stops = (
    <>
      <stop stopColor="var(--color-utility-neutral-200)" />
      <stop offset="0.35" stopColor="var(--color-bg-secondary)" />
    </>
  )
  return (
    <svg
      aria-hidden="true"
      viewBox={small ? "0 0 152 118" : "0 0 480 350"}
      fill="none"
      className={cn("h-auto", className)}
    >
      <g fill="var(--color-bg-tertiary)">
        {(small ? CLOUD_DOTS_SM : CLOUD_DOTS).map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <g filter={`url(#${id}-shadow)`}>
        <g transform={small ? "translate(4.5 5.7) scale(.295)" : undefined}>
          <path
            d="M247.6 34.9C292.3 34.9 330.6 61.9 347.3 100.5C350.2 100.2 353.1 100 356.1 100C398 100 432 134 432 175.9C432 217.5 398.5 251.3 357.1 251.8L356.1 251.8H139.1L138 251.8C90.6 251.2 52.4 212.6 52.4 165.1C52.4 117.1 91.2 78.3 139.1 78.3C146 78.3 152.7 79.1 159.1 80.6C178.8 53 211.1 34.9 247.6 34.9Z"
            fill="var(--color-bg-secondary)"
            stroke="var(--color-alpha-black-10)"
            strokeWidth={small ? 3.4 : 2}
          />
          <circle cx="139.1" cy="165.1" r="86.8" fill={`url(#${g(0)})`} />
          <circle cx="247.6" cy="143.4" r="108.5" fill={`url(#${g(1)})`} />
          <circle cx="356.1" cy="175.9" r="75.9" fill={`url(#${g(2)})`} />
        </g>
      </g>
      <circle
        cx={small ? 76 : 240}
        cy={small ? 86 : 244.4}
        r={small ? 24 : 61.1}
        fill="var(--color-alpha-black-20)"
      />
      <g
        fill="var(--color-white)"
        transform={small ? "translate(-18.3 -10) scale(.393)" : undefined}
      >
        <path d="M247.2 251.5C248.2 250.5 249.8 250.5 250.8 251.5L264.7 265.5C265.7 266.5 265.7 268.1 264.7 269.1C263.7 270.1 262.1 270.1 261.1 269.1L247.2 255.1C246.2 254.1 246.2 252.5 247.2 251.5Z" />
        <path
          fillRule="evenodd"
          d="M251.9 240.1C251.9 231.2 244.7 224 235.8 224C226.9 224 219.6 231.2 219.6 240.1C219.6 249 226.9 256.2 235.8 256.2C244.7 256.2 251.9 249 251.9 240.1ZM257 240.1C257 251.8 247.5 261.3 235.8 261.3C224 261.3 214.5 251.8 214.5 240.1C214.5 228.4 224 218.9 235.8 218.9C247.5 218.9 257 228.4 257 240.1Z"
        />
      </g>
      <defs>
        <filter
          id={`${id}-shadow`}
          x="0"
          y="0"
          width={small ? 152 : 480}
          height={small ? 118 : 350}
          filterUnits="userSpaceOnUse"
        >
          <feDropShadow
            dy={3 * k}
            stdDeviation={1.5 * k}
            floodColor="var(--color-black)"
            floodOpacity="0.04"
          />
          <feDropShadow
            dy={8 * k}
            stdDeviation={4 * k}
            floodColor="var(--color-black)"
            floodOpacity="0.03"
          />
          <feDropShadow
            dy={20 * k}
            stdDeviation={12 * k}
            floodColor="var(--color-black)"
            floodOpacity="0.08"
          />
        </filter>
        <linearGradient
          id={g(0)}
          x1="72.5"
          y1="107.7"
          x2="225.9"
          y2="251.8"
          gradientUnits="userSpaceOnUse"
        >
          {stops}
        </linearGradient>
        <linearGradient
          id={g(1)}
          x1="164.3"
          y1="71.7"
          x2="356.1"
          y2="251.8"
          gradientUnits="userSpaceOnUse"
        >
          {stops}
        </linearGradient>
        <linearGradient
          id={g(2)}
          x1="297.8"
          y1="125.8"
          x2="432"
          y2="251.8"
          gradientUnits="userSpaceOnUse"
        >
          {stops}
        </linearGradient>
      </defs>
    </svg>
  )
}

// Hình nét chữ 404 của Figma (under-maintenance), nét 2 màu fg-quaternary.
function Lines404({ className }: { className?: string }) {
  const four = (dx: number) => (
    <g transform={`translate(${dx} 0)`}>
      <circle cx="101" cy="22" r="20" />
      <circle cx="101" cy="142" r="20" />
      <circle cx="21" cy="102" r="20" />
      <circle cx="141" cy="102" r="20" />
      <path d="M21 82C10 82 1 91 1 102C1 113 10 122 21 122H141C152 122 161 113 161 102C161 91 152 82 141 82H21Z" />
      <path d="M81 142C81 153 90 162 101 162C112 162 121 153 121 142L121 22C121 11 112 2 101 2C90 2 81 11 81 22L81 142Z" />
      <path d="M7.1 87.7C-0.7 95.5-0.7 108.2 7.1 116C15 123.8 27.6 123.8 35.4 116L115 36.4C122.8 28.6 122.8 16 115 8.1C107.2 0.3 94.5 0.3 86.7 8.1L7.1 87.7Z" />
    </g>
  )
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 514 164"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={cn("h-auto text-fg-quaternary", className)}
    >
      {four(0)}
      {four(352)}
      <circle cx="193" cy="82" r="20" />
      <circle cx="313" cy="82" r="20" />
      <circle cx="253" cy="22" r="20" />
      <circle cx="253" cy="142" r="20" />
      <circle cx="253" cy="82" r="80" />
      <circle cx="253" cy="82" r="40" />
      <line x1="0" y1="1" x2="513" y2="1" />
      <line x1="0" y1="163" x2="513" y2="163" />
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
      <Button type="submit" size="lg" className="tablet:hidden">
        Search
      </Button>
      <Button type="submit" size="xl" className="hidden tablet:inline-flex">
        Search
      </Button>
    </form>
  )
}

export function NotFoundMedia({
  variant = "illustration",
  title,
  description,
  homeHref = "/",
  onSearch,
  className,
  ...props
}: NotFoundMediaProps) {
  const copy = COPY[variant]
  const screen = variant === "screen"
  return (
    <section
      data-variant={variant}
      className={cn(
        "mx-auto grid w-full max-w-[1280px] grid-cols-1 px-2xl tablet:px-3xl desktop:items-center desktop:gap-5xl",
        screen
          ? "gap-8xl desktop:grid-cols-[512px_1fr] desktop:gap-[64px]"
          : "desktop:grid-cols-2",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex flex-col gap-5xl tablet:gap-7xl",
          screen && "max-desktop:items-center max-desktop:text-center"
        )}
      >
        {variant === "illustration" ? (
          <CloudIllustration small className="w-[152px] desktop:hidden" />
        ) : null}
        {variant === "maintenance" ? (
          <Lines404 className="w-[280px] desktop:hidden" />
        ) : null}
        <div className="flex flex-col gap-2xl tablet:gap-4xl">
          <div className="flex flex-col gap-xl">
            <p className="text-md font-semibold text-brand-secondary">
              404 error
            </p>
            <h1 className="text-display-lg font-semibold text-primary tablet:text-display-xl">
              {title ?? copy.title}
            </h1>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl desktop:max-w-[448px]">
            {description ?? copy.description}
          </p>
        </div>
        {variant === "maintenance" ? (
          <SearchForm onSearch={onSearch} />
        ) : (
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
              {screen ? "Go home" : "Take me home"}
            </Button>
          </div>
        )}
      </div>
      {variant === "illustration" ? (
        <div className="hidden h-[640px] items-center justify-center desktop:flex print:h-auto print:break-inside-avoid">
          <CloudIllustration className="w-[480px]" />
        </div>
      ) : null}
      {variant === "maintenance" ? (
        <div className="hidden h-[640px] items-center justify-center desktop:flex print:h-auto print:break-inside-avoid">
          <Lines404 className="w-[514px]" />
        </div>
      ) : null}
      {screen ? (
        <div className="flex h-[230px] justify-center tablet:h-[430px] desktop:relative desktop:block desktop:h-[598px] print:break-inside-avoid">
          <ScreenMockup className="w-[343px] [--mockup-scale:0.28207] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:absolute desktop:start-0 desktop:top-[-45px] desktop:w-[1024px] desktop:[--mockup-scale:0.84211]" />
        </div>
      ) : null}
    </section>
  )
}
