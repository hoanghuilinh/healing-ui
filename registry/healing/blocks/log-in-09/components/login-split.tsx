"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import {
  QuoteImage,
  TESTIMONIALS,
} from "@/registry/healing/blocks/cta-20/components/quote-image"
import {
  LoginForm,
  SignUpPrompt,
} from "@/registry/healing/blocks/log-in-02/components/login-form"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/registry/healing/ui/avatar"
import { Rating } from "@/registry/healing/ui/rating"

// Block log-in-09 đến 13 (Figma Log in page 1267:132397, type split-image, split-quote, split-quote-image-01, 02, 03).
// Desktop (từ 1024): hai nửa 50/50 cao hết màn hình. Nửa form: cột 360 căn giữa (split-image chừa 96 chân trang), © Healing UI
// góc dưới trái cách đáy 32 (split-quote-image-03 không có); split-quote và split-quote-image-01, 02 có logo góc trên trái 32. Nửa còn lại: ảnh, trích dẫn hoặc ảnh
// kèm thẻ trích dẫn. Dưới 1024: chỉ còn cột form (đệm trên 48, lề 16), như bản mobile của Figma.
// Cột form: logomark 32 cách chữ 24, tiêu đề Welcome back (Display xs, mobile Text xl) cách mô tả 12 (mobile 8); form như log-in-02;
// dòng Sign up cuối; các khối cách 32. split-image và split-quote-image-03 căn giữa, còn lại căn trái.
// Ảnh là ô nền (bg-tertiary, hoặc bg-primary-solid khi có chữ trắng đè lên); truyền `image` để thay bằng ảnh thật.

export type LoginSplitVariant =
  "image" | "quote" | "quote-image-01" | "quote-image-02" | "quote-image-03"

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

function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn(
        "flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring",
        className
      )}
    >
      <Logomark />
      <span className="text-xl font-bold text-primary">Healing UI</span>
    </a>
  )
}

/** Trích dẫn trên nền bg-secondary (split-quote): chữ Display sm Medium, ảnh đại diện 48 có chấm online (trang trí), tên, chức danh, 5 sao. */
function QuotePanel() {
  return (
    <figure className="flex max-w-[512px] flex-col items-center gap-5xl text-center">
      <blockquote className="text-display-sm font-medium text-primary">
        <p>
          We’ve been using Healing UI to kick start every new project and can’t
          imagine working without it.
        </p>
      </blockquote>
      <figcaption className="flex flex-col items-center gap-2xl">
        <Avatar size="xl" shape="rounded">
          <AvatarFallback>PW</AvatarFallback>
          <AvatarBadge status="online" label="" />
        </Avatar>
        <span className="flex flex-col gap-xs">
          <span className="text-md font-semibold text-primary">
            Pippa Wilkinson
          </span>
          <span className="text-sm font-medium text-tertiary">
            Head of Design, Layers
          </span>
        </span>
      </figcaption>
      <Rating value={5} size="md" showValue={false} label="Rated 5 out of 5" />
    </figure>
  )
}

const ARROW =
  "inline-flex size-14 shrink-0 items-center justify-center rounded-full text-fg-white ring-1 ring-(--color-border-overlay-card) outline-none ring-inset hover:bg-overlay-ghost-hover focus-visible:shadow-focus-ring-inverse [&>svg]:size-6"

/** split-quote-image-01: ảnh bo trái 80, chữ trắng trên gradient overlay-scrim ở đáy ảnh (lề 64), carousel ba trích dẫn. */
function QuoteOverImage({ image }: { image?: React.ReactNode }) {
  const [index, setIndex] = React.useState(0)
  const count = TESTIMONIALS.length
  const step = (d: number) => setIndex((i) => (i + d + count) % count)
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      className="relative flex min-h-full w-full flex-col justify-end overflow-hidden rounded-s-[80px] bg-primary-solid"
    >
      {image ? (
        <div className="absolute inset-0 *:size-full *:object-cover">
          {image}
        </div>
      ) : null}
      <div
        data-theme="dark"
        className="relative bg-(image:--gradient-overlay-scrim) px-8xl pt-12xl pb-8xl text-white"
      >
        <div className="grid">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={cn(
                "col-start-1 row-start-1 flex flex-col gap-4xl",
                i !== index && "invisible"
              )}
              inert={i !== index}
            >
              <blockquote className="text-display-md font-medium">
                <p>{t.quote}</p>
              </blockquote>
              <div className="flex flex-col gap-xl">
                <p className="text-display-xs font-semibold">{t.name}</p>
                <p className="flex flex-col gap-xxs pe-[156px]">
                  <span className="text-lg font-semibold">{t.role}</span>
                  <span className="text-md font-medium">{t.team}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute end-8xl bottom-8xl flex gap-5xl">
          <button
            type="button"
            aria-label="Previous testimonial"
            className={ARROW}
            onClick={() => step(-1)}
          >
            <ArrowLeftIcon className="rtl:-scale-x-100" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            className={ARROW}
            onClick={() => step(1)}
          >
            <ArrowRightIcon className="rtl:-scale-x-100" />
          </button>
        </div>
      </div>
      <p
        aria-live="polite"
        className="sr-only"
      >{`Testimonial ${index + 1} of ${count}: ${TESTIMONIALS[index]!.name}`}</p>
    </div>
  )
}

type LoginSplitProps = React.ComponentProps<"main"> & {
  variant?: LoginSplitVariant
  /** Ảnh thật cho nửa ảnh (split-image, split-quote-image-01); mặc định là ô nền. */
  image?: React.ReactNode
}

export function LoginSplit({
  variant = "image",
  image,
  className,
  ...props
}: LoginSplitProps) {
  const centered = variant === "image" || variant === "quote-image-03"
  const topLogo =
    variant === "quote" ||
    variant === "quote-image-01" ||
    variant === "quote-image-02"

  const column = (
    <div className="flex w-full max-w-[360px] flex-col gap-5xl">
      <div
        className={cn(
          "flex flex-col gap-4xl",
          centered && "items-center text-center"
        )}
      >
        <span className={cn(topLogo && "desktop:hidden")}>
          <Logomark />
        </span>
        <div className="flex flex-col gap-md desktop:gap-xl">
          <h1 className="text-xl font-semibold text-primary desktop:text-display-xs">
            Welcome back
          </h1>
          <p className="text-md text-tertiary">
            Welcome back! Please enter your details.
          </p>
        </div>
      </div>
      <LoginForm />
      <SignUpPrompt />
    </div>
  )

  const formHalf = (
    <div
      className={cn(
        "relative flex min-w-0 flex-1 flex-col items-center px-2xl pt-7xl pb-7xl desktop:w-1/2 desktop:flex-none desktop:justify-center desktop:px-3xl",
        // Chừa chỗ cho logo và dòng chân trang đặt nổi: cửa sổ thấp thì trang cuộn, form không chui xuống dưới chúng.
        variant === "image"
          ? "desktop:pt-5xl desktop:pb-[128px]"
          : "desktop:py-9xl",
        centered && "desktop:print:pt-0 desktop:print:pb-[96px]"
      )}
    >
      {column}
      {variant === "quote" || variant === "quote-image-03" ? null : (
        <p
          className={cn(
            "absolute bottom-5xl hidden text-sm text-tertiary desktop:block",
            variant === "image" ? "start-3xl" : "start-5xl"
          )}
        >
          © Healing UI 2077
        </p>
      )}
    </div>
  )

  return (
    <main
      className={cn(
        "relative flex min-h-svh bg-primary print:min-h-0",
        className
      )}
      {...props}
    >
      {topLogo ? (
        <Logo className="absolute start-5xl top-5xl z-10 hidden desktop:flex" />
      ) : null}
      {variant === "quote" ? (
        <div className="relative hidden w-1/2 items-center justify-center bg-secondary px-3xl py-9xl desktop:flex">
          <QuotePanel />
          <p className="absolute start-5xl bottom-5xl text-sm text-tertiary">
            © Healing UI 2077
          </p>
        </div>
      ) : null}
      {formHalf}
      {variant === "image" ? (
        <div
          data-slot="login-image"
          className="hidden w-1/2 bg-tertiary *:size-full *:object-cover desktop:block"
        >
          {image}
        </div>
      ) : null}
      {variant === "quote-image-01" ? (
        <div className="hidden w-1/2 desktop:block">
          <QuoteOverImage image={image} />
        </div>
      ) : null}
      {variant === "quote-image-02" ? (
        <div className="hidden w-1/2 desktop:block">
          <QuoteImage variant="floating" className="min-h-full" />
        </div>
      ) : null}
      {variant === "quote-image-03" ? (
        <div className="hidden w-1/2 py-4xl pe-4xl desktop:block">
          <QuoteImage variant="flush" className="min-h-full rounded-[20px]" />
        </div>
      ) : null}
    </main>
  )
}
