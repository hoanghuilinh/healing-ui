"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"

import { cn } from "@/registry/healing/lib/utils"
import { IphoneMockup } from "@/registry/healing/blocks/features-39/components/iphone-mockup"
import { MockupDashboard } from "@/registry/healing/blocks/features-39/components/mockup-dashboard"
import {
  LogInPrompt,
  SignUpForm,
} from "@/registry/healing/blocks/sign-up-02/components/signup-form"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Rating } from "@/registry/healing/ui/rating"

// Block sign-up-13 đến 16 (Figma Sign up page 1277:1029, type split-quote-carousel, split-image-background, split-app-mockup,
// split-arrow). Desktop (từ 1024) chia hai nửa; dưới 1024 chỉ còn cột form như bản mobile Figma (logomark căn trái, tiêu đề Text xl).
// split-quote-carousel: nửa trái nền bg-secondary có carousel trích dẫn (5 sao, chữ Display sm Medium, ảnh đại diện, mũi tên và chấm),
// form bên phải. split-image-background: nửa trái 928/1440 là ảnh phủ lớp brand 80% với tiêu đề Display 2xl, đánh giá; form 512.
// split-app-mockup: form trái, iPhone có dashboard trên nền bg-secondary. split-arrow: form trái có mũi tên vẽ tay chỉ sang ảnh có
// khung chữ trắng ở đáy. Ảnh là ô nền tối (bg-primary-solid); truyền `image` để thay bằng ảnh thật.

// Lưới trắng trên ảnh của split-arrow (Figma Background pattern grid-check): ô 96, vài ô tô đặc, mờ dần theo elip từ giữa mép trên.
const CHECKS: [column: number, row: number][] = [
  [2, 1],
  [8, 1],
  [0, 2],
  [6, 2],
  [9, 3],
  [3, 4],
  [0, 5],
  [6, 5],
  [3, 7],
  [9, 7],
  [0, 8],
  [6, 8],
]
const WHITE = "var(--color-white)"
const CHECKED_GRID: React.CSSProperties = {
  backgroundImage: [
    `linear-gradient(to left, ${WHITE} 1px, transparent 1px)`,
    `linear-gradient(to top, ${WHITE} 1px, transparent 1px)`,
    ...CHECKS.map(() => `linear-gradient(${WHITE}, ${WHITE})`),
  ].join(", "),
  backgroundSize: "96px 96px",
  backgroundPosition: [
    "0 0",
    "0 0",
    ...CHECKS.map(([column, row]) => `${column * 96}px ${row * 96}px`),
  ].join(", "),
  backgroundRepeat: ["repeat", "repeat", ...CHECKS.map(() => "no-repeat")].join(
    ", "
  ),
}

export type SignUpShowcaseVariant =
  "quote-carousel" | "image-background" | "app-mockup" | "arrow"

function Logomark() {
  return (
    <span
      aria-hidden
      className="flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-solid text-fg-white"
    >
      <AsteriskIcon className="size-5" />
    </span>
  )
}

function Logo() {
  return (
    <a
      href="#home"
      className="absolute start-5xl top-5xl z-10 hidden items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring desktop:flex desktop:print:top-0"
    >
      <Logomark />
      <span className="text-xl font-bold text-primary">Healing UI</span>
    </a>
  )
}

function Footer() {
  return (
    <div className="absolute inset-x-5xl bottom-5xl hidden items-center justify-between text-sm text-tertiary desktop:flex desktop:print:bottom-0">
      <p>© Healing UI 2077</p>
      <a
        href="mailto:help@company.com"
        className="flex items-center gap-md rounded-xs outline-none hover:text-secondary focus-visible:shadow-focus-ring"
      >
        <EnvelopeIcon aria-hidden className="size-4 text-fg-quaternary" />
        help@company.com
      </a>
    </div>
  )
}

/** Cột form: logomark (ẩn từ 1024 trừ khi logoDesktop), tiêu đề Sign up, mô tả, form, dòng Log in; các khối cách 32. */
function FormColumn({
  description = true,
  logoDesktop = false,
  tight = false,
  className,
  children,
}: {
  description?: boolean
  logoDesktop?: boolean
  tight?: boolean
  className?: string
  /** Hình đặt nổi, neo theo khung form. */
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "relative flex w-full max-w-[360px] flex-col gap-5xl",
        tight && "desktop:gap-xl",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-4xl",
          logoDesktop && "desktop:gap-5xl"
        )}
      >
        <span className={cn(!logoDesktop && "desktop:hidden")}>
          <Logomark />
        </span>
        <div className="flex flex-col gap-md desktop:gap-xl">
          <h1 className="text-xl font-semibold text-primary desktop:text-display-xs">
            Sign up
          </h1>
          {description ? (
            <p className="text-md text-tertiary">
              Start your 30-day free trial.
            </p>
          ) : (
            <p className="text-md text-tertiary desktop:hidden">
              Start your 30-day free trial.
            </p>
          )}
        </div>
      </div>
      <SignUpForm />
      <LogInPrompt />
      {children}
    </div>
  )
}

/** Ba ngôi sao lấp lánh 80 (sao lớn trắng, hai sao nhỏ màu rating). */
function Sparkles() {
  return (
    <svg
      aria-hidden="true"
      data-theme="dark"
      viewBox="0 0 80 80"
      className="size-20 rtl:-scale-x-100"
      fill="none"
    >
      <path
        d="M0 40C25.4 40 40 25.4 40 0C40 25.4 54.6 40 80 40C54.6 40 40 54.6 40 80C40 54.6 25.4 40 0 40Z"
        fill="var(--color-white)"
      />
      <g className="fill-fg-rating">
        <path d="M0 12C7.6 12 12 7.6 12 0C12 7.6 16.4 12 24 12C16.4 12 12 16.4 12 24C12 16.4 7.6 12 0 12Z" />
        <path d="M64 24C69.1 24 72 21.1 72 16C72 21.1 74.9 24 80 24C74.9 24 72 26.9 72 32C72 26.9 69.1 24 64 24Z" />
      </g>
    </svg>
  )
}

const PEOPLE = ["O", "P", "L", "D", "M"]

/** Hàng đánh giá: nhóm ảnh đại diện 40 và 5 sao, 5.0, from 200+ reviews (cách 16). Nền luôn đậm nên sao ghim giao diện tối. */
function Reviews({ tone }: { tone: "on-brand" | "white" }) {
  return (
    <div className="flex items-center gap-2xl">
      <AvatarGroup size="lg" aria-hidden>
        {PEOPLE.map((p) => (
          <Avatar key={p}>
            <AvatarFallback>{p}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <div className="flex flex-col gap-xs">
        <div className="flex items-center gap-md">
          <Rating
            data-theme="dark"
            value={5}
            size="md"
            showValue={false}
            label="Rated 5 out of 5"
          />
          <span
            className={cn(
              "text-md font-semibold",
              tone === "white" ? "text-white" : "text-primary-on-brand"
            )}
          >
            5.0
          </span>
        </div>
        <p
          className={cn(
            "text-md font-medium",
            tone === "white" ? "text-white" : "text-tertiary-on-brand"
          )}
        >
          from 200+ reviews
        </p>
      </div>
    </div>
  )
}

const QUOTES = [
  {
    quote:
      "Healing UI has saved us thousands of hours of work. We’re able to spin up projects and features much faster.",
    name: "Sienna Hewitt",
    role: "Product Designer, Sisyphus",
    initials: "SH",
  },
  {
    quote:
      "Our designers and developers finally speak the same language. Handoff takes minutes, not days.",
    name: "Candice Wu",
    role: "Design Lead, Catalog",
    initials: "CW",
  },
  {
    quote:
      "The docs are clear, the components are flexible, and support has been fantastic from day one.",
    name: "Drew Cano",
    role: "CTO, Quotient",
    initials: "DC",
  },
  {
    quote:
      "Accessibility is built in, so our audits are clean and our users notice the difference.",
    name: "Phoenix Baker",
    role: "Engineer, Quotient",
    initials: "PB",
  },
  {
    quote:
      "We launched our new dashboard in a week. The blocks gave us a head start on every screen.",
    name: "Lana Steiner",
    role: "Founder, Layers",
    initials: "LS",
  },
  {
    quote:
      "Every component feels considered. It is the first kit our whole team actually enjoys using.",
    name: "Olivia Rhye",
    role: "Head of Product, Sisyphus",
    initials: "OR",
  },
]

/** Carousel trích dẫn theo APG: vùng aria-roledescription, slide có tên "n of 6", mũi tên Icon button tertiary 36, 6 chấm. */
function QuoteCarousel() {
  const [index, setIndex] = React.useState(0)
  const count = QUOTES.length
  const go = (i: number) => setIndex((i + count) % count)
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      className="flex w-full max-w-[512px] flex-col gap-5xl"
    >
      <div className="grid">
        {QUOTES.map((q, i) => (
          <figure
            key={q.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className={cn(
              "col-start-1 row-start-1 flex flex-col items-center gap-5xl text-center",
              i !== index && "invisible"
            )}
            inert={i !== index}
          >
            <Rating
              value={5}
              size="md"
              showValue={false}
              label="Rated 5 out of 5"
            />
            <blockquote className="text-display-sm font-medium text-primary">
              <p>{q.quote}</p>
            </blockquote>
            <figcaption className="flex flex-col items-center gap-2xl">
              <Avatar size="xl" shape="rounded">
                <AvatarFallback>{q.initials}</AvatarFallback>
                <AvatarBadge status="online" label="" />
              </Avatar>
              <span className="flex flex-col gap-xs">
                <span className="text-md font-semibold text-primary">
                  {q.name}
                </span>
                <span className="text-sm font-medium text-tertiary">
                  {q.role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="flex items-center justify-center gap-8xl">
        <IconButton
          hierarchy="tertiary"
          size="sm"
          icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
          accessibleLabel="Previous testimonial"
          onClick={() => go(index - 1)}
        />
        <div className="flex items-center gap-2xl">
          {QUOTES.map((q, i) => (
            <button
              key={q.name}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className={cn(
                "h-2 rounded-full outline-none focus-visible:shadow-focus-ring",
                i === index
                  ? "w-4 forced-highlight bg-brand-solid"
                  : "w-2 bg-quaternary forced-edge hover:bg-(--color-border-primary)"
              )}
            />
          ))}
        </div>
        <IconButton
          hierarchy="tertiary"
          size="sm"
          icon={<ChevronRightIcon className="rtl:-scale-x-100" />}
          accessibleLabel="Next testimonial"
          onClick={() => go(index + 1)}
        />
      </div>
    </div>
  )
}

/** Mũi tên vẽ tay (Figma Hand-drawn arrow 33, đường viền xuất từ Figma), màu fg-brand-primary. Khung cắt sát nét vẽ, mép trên là đầu mũi tên. */
const ARROW_PATH =
  "M15.0967 113.445C14.2315 112.032 12.3846 111.588 10.9717 112.453C9.55867 113.318 9.11464 115.165 9.97987 116.578L12.5383 115.011L15.0967 113.445ZM162.86 107.723L162.99 104.725L162.989 104.725L162.86 107.723ZM131.715 189.869L133.787 187.699L133.786 187.699L131.715 189.869ZM265.62 95.1165C265.747 93.4645 264.511 92.0224 262.859 91.8956C261.207 91.7687 259.765 93.0051 259.638 94.657L262.629 94.8868L265.62 95.1165ZM4.96459 133.214C4.6848 134.847 5.78184 136.398 7.4149 136.677C9.04796 136.957 10.5986 135.86 10.8784 134.227L7.92151 133.72L4.96459 133.214ZM11.3998 113.418L11.5255 110.421C10.0178 110.358 8.69776 111.424 8.44293 112.912L11.3998 113.418ZM32.2838 116.86C33.9375 116.757 35.1949 115.334 35.0923 113.68C34.9898 112.026 33.5661 110.769 31.9124 110.871L32.0981 113.866L32.2838 116.86ZM12.5383 115.011L9.97987 116.578C10.0344 116.667 22.871 137.625 43.6501 156.917C64.3246 176.113 93.6113 194.337 126.363 187.336L125.736 184.403L125.108 181.469C95.3382 187.833 68.0262 171.362 47.7325 152.52C37.6534 143.162 29.4804 133.376 23.8233 125.92C20.9974 122.195 18.8062 119.061 17.3255 116.864C16.5853 115.766 16.0231 114.903 15.6484 114.318C15.461 114.026 15.3206 113.804 15.2283 113.656C15.1821 113.582 15.1479 113.527 15.126 113.492C15.115 113.474 15.1071 113.461 15.1022 113.453C15.0997 113.449 15.0981 113.447 15.0972 113.445C15.0967 113.445 15.0966 113.444 15.0964 113.444C15.0965 113.444 15.0967 113.445 15.0967 113.445L12.5383 115.011ZM125.736 184.403L126.363 187.336C158.628 180.439 175.623 160.808 180.802 142.301C183.373 133.116 183.052 124.095 180.047 117.132C177.003 110.078 171.123 105.078 162.99 104.725L162.86 107.723L162.73 110.72C168.157 110.955 172.232 114.165 174.538 119.51C176.885 124.947 177.31 132.516 175.024 140.684C170.492 156.881 155.365 175.001 125.108 181.469L125.736 184.403ZM162.86 107.723L162.989 104.725C155.288 104.393 147.15 107.725 139.958 113.066C132.727 118.438 126.182 126.035 121.642 134.729C112.544 152.153 111.32 174.541 129.643 192.038L131.715 189.869L133.786 187.699C117.931 172.558 118.721 153.288 126.961 137.506C131.09 129.598 137.046 122.704 143.536 117.883C150.067 113.032 156.873 110.467 162.73 110.72L162.86 107.723ZM131.715 189.869L129.642 192.038C139.019 200.994 152.105 203.903 166.111 202.32C180.113 200.738 195.318 194.656 209.486 185.231C237.786 166.404 262.653 133.748 265.62 95.1165L262.629 94.8868L259.638 94.657C256.846 131.005 233.339 162.157 206.163 180.235C192.594 189.262 178.285 194.907 165.437 196.358C152.593 197.81 141.494 195.06 133.787 187.699L131.715 189.869ZM7.92151 133.72L10.8784 134.227L14.3568 113.925L11.3998 113.418L8.44293 112.912L4.96459 133.214L7.92151 133.72ZM11.3998 113.418L11.2742 116.416C11.2782 116.416 15.455 116.591 20.1408 116.735C24.7449 116.876 30.089 116.996 32.2838 116.86L32.0981 113.866L31.9124 110.871C28.0717 111.11 11.6482 110.426 11.5255 110.421L11.3998 113.418Z"

function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="4 110 262 94"
      fill="none"
      className={className}
    >
      <path d={ARROW_PATH} fill="var(--color-fg-brand-primary)" />
    </svg>
  )
}

const SHELL =
  "relative flex min-w-0 flex-1 flex-col items-center px-2xl pt-7xl pb-7xl desktop:flex-none desktop:justify-center desktop:px-3xl"

/** Cột có logo và chân trang đặt nổi: chừa chỗ cho chúng, cửa sổ thấp thì trang cuộn. */
const CORNERS = "desktop:py-9xl desktop:print:pt-7xl desktop:print:pb-5xl"

export function SignUpShowcase({
  variant = "quote-carousel",
  image,
  className,
  ...props
}: React.ComponentProps<"main"> & {
  variant?: SignUpShowcaseVariant
  image?: React.ReactNode
}) {
  const photo = image ? (
    <div className="absolute inset-0 *:size-full *:object-cover">{image}</div>
  ) : null

  if (variant === "quote-carousel") {
    return (
      <main
        className={cn("flex min-h-svh bg-primary print:min-h-0", className)}
        {...props}
      >
        <div
          className={cn(
            "relative hidden w-1/2 items-center justify-center bg-secondary px-3xl desktop:flex",
            CORNERS
          )}
        >
          <Logo />
          <QuoteCarousel />
          <Footer />
        </div>
        <div className={cn(SHELL, "desktop:w-1/2 desktop:px-5xl")}>
          <FormColumn />
        </div>
      </main>
    )
  }

  if (variant === "image-background") {
    return (
      <main
        className={cn("flex min-h-svh bg-primary print:min-h-0", className)}
        {...props}
      >
        <div className="relative hidden w-[64.4444%] items-center justify-center overflow-hidden bg-primary-solid px-3xl desktop:flex">
          {photo}
          <div className="absolute inset-0 bg-brand-section opacity-90" />
          <div className="relative flex max-w-[640px] flex-col gap-7xl">
            <Sparkles />
            <div className="flex flex-col gap-4xl">
              <p className="text-display-2xl font-semibold text-primary-on-brand">
                Start turning your ideas into reality.
              </p>
              <p className="text-xl font-medium text-tertiary-on-brand">
                Create a free account and get full access to all features for
                30-days. No credit card needed. Trusted by over 4,000
                professionals.
              </p>
            </div>
            <Reviews tone="on-brand" />
          </div>
        </div>
        <div
          className={cn(
            SHELL,
            "desktop:flex-1 desktop:px-5xl desktop:print:py-xl"
          )}
        >
          <FormColumn logoDesktop />
        </div>
      </main>
    )
  }

  if (variant === "app-mockup") {
    return (
      <main
        className={cn("flex min-h-svh bg-primary print:min-h-0", className)}
        {...props}
      >
        <div className={cn(SHELL, CORNERS, "desktop:w-1/2")}>
          <Logo />
          <FormColumn />
          <Footer />
        </div>
        <div className="hidden flex-1 items-center justify-center overflow-hidden bg-secondary desktop:flex">
          <IphoneMockup className="w-[314px] desktop:w-[314px]">
            <MockupDashboard />
          </IphoneMockup>
        </div>
      </main>
    )
  }

  return (
    <main
      className={cn("flex min-h-svh bg-primary print:min-h-0", className)}
      {...props}
    >
      {/* Hàng dưới chừa chỗ cho mũi tên và chân trang; cửa sổ cao thì hai hàng 1fr bằng nhau, form nằm giữa. */}
      <div
        className={cn(
          SHELL,
          "desktop:grid desktop:w-1/2 desktop:grid-cols-1 desktop:grid-rows-[minmax(80px,1fr)_auto_minmax(124px,1fr)] desktop:justify-items-center desktop:py-0 desktop:print:grid-rows-[48px_auto_56px]"
        )}
      >
        <Logo />
        <FormColumn description={false} tight className="desktop:row-start-2">
          {/* Neo theo đáy form: đầu mũi tên luôn cạnh "Log in", đuôi dừng trước chữ của cột phải (cột rộng 50vw). */}
          <HandDrawnArrow className="absolute start-[321px] top-[calc(100%-28px)] z-10 hidden w-[min(262px,25vw-98px)] overflow-visible desktop:block rtl:-scale-x-100" />
        </FormColumn>
        <Footer />
      </div>
      <div className="relative hidden flex-1 flex-col justify-end overflow-hidden bg-primary-solid desktop:flex">
        {photo}
        <div
          aria-hidden
          style={CHECKED_GRID}
          className="absolute inset-x-[calc(50%-480px)] top-0 h-[960px] [mask-image:radial-gradient(ellipse_52%_100%_at_50%_0%,black,transparent)] opacity-40 rtl:-scale-x-100"
        />
        <div
          data-theme="dark"
          className="relative flex flex-col gap-5xl bg-(image:--gradient-overlay-scrim) px-8xl pt-12xl pb-10xl desktop:print:pt-8xl desktop:print:pb-7xl"
        >
          <Sparkles />
          <div className="flex flex-col gap-3xl">
            <p className="text-display-xl font-semibold text-white">
              Start turning your ideas into reality.
            </p>
            <p className="text-lg font-medium text-white">
              Create a free account and get full access to all features for
              30-days. No credit card needed. Get started in 2 minutes.
            </p>
          </div>
          <Reviews tone="white" />
        </div>
      </div>
    </main>
  )
}
