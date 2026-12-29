"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { cn } from "@/registry/healing/lib/utils"
import {
  ActivityGauge,
  LineChartCard,
} from "@/registry/healing/blocks/features-22/components/chart-mockup"
import { ScreenMockup } from "@/registry/healing/blocks/features-41/components/screen-mockup"
import {
  LoginForm,
  SignUpPrompt,
} from "@/registry/healing/blocks/log-in-02/components/login-form"
import { Rating } from "@/registry/healing/ui/rating"

// Block log-in-14 đến 16 (Figma Log in page 1267:132397, type split-carousel, split-mockup, split-mockup-quote).
// Desktop (từ 1024): nửa form rộng 50% (carousel), 40% (mockup) hoặc 640/1440 (mockup-quote); cột 360 căn giữa, chừa 96 chân trang
// có © Healing UI (lề 20, cách đáy 32). Cột: logo có chữ cách tiêu đề 80; tiêu đề Log in căn trái, form như log-in-02, dòng Sign up.
// Nửa còn lại: carousel trên nền brand (biểu đồ mẫu, tiêu đề, mũi tên và chấm), dashboard trong khung màn hình tràn mép phải, hoặc
// trích dẫn trên dashboard. Dưới 1024: chỉ còn cột form như bản mobile Figma (logomark căn trái, tiêu đề Text xl).

export type LoginSplitMediaVariant = "carousel" | "mockup" | "mockup-quote"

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

const SLIDES = [
  {
    title: "Welcome to your new dashboard",
    description: "Sign in to explore changes we’ve made.",
  },
  {
    title: "Track users over time",
    description: "See how your audience grows, week by week.",
  },
  {
    title: "Know who is active",
    description: "Active users at a glance, updated in real time.",
  },
  {
    title: "Share reports in one click",
    description: "Send a live link to your team or clients.",
  },
  {
    title: "Set goals that matter",
    description: "Pick a target and watch your progress.",
  },
  {
    title: "Stay on top of changes",
    description: "Get notified when something needs attention.",
  },
]

const CHEVRON =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-fg-white outline-none hover:bg-overlay-ghost-hover focus-visible:shadow-focus-ring [&>svg]:size-5"

/** split-carousel: biểu đồ 432 x 300 (thẻ Users over time và vòng Active users), tiêu đề on-brand, mũi tên 36 và 6 chấm (chấm đang chọn dài 16). */
export function BrandCarousel() {
  const [index, setIndex] = React.useState(0)
  const count = SLIDES.length
  const go = (i: number) => setIndex((i + count) % count)
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Product highlights"
      className="flex w-full flex-col items-center gap-7xl px-3xl"
    >
      <div
        aria-hidden
        className="relative h-[300px] w-[432px] print:break-inside-avoid"
      >
        <LineChartCard className="w-[432px] shadow-none desktop:gap-0 desktop:p-3xl desktop:[&>div]:h-[196px] desktop:[&>p]:text-sm" />
        <div className="absolute start-[280px] top-[108px] size-[192px] rounded-xl bg-(--color-alpha-white-90) p-2xl shadow-lg forced-edge backdrop-blur-sm">
          <ActivityGauge className="size-full" />
        </div>
      </div>
      <div className="grid w-full max-w-[400px] text-center">
        {SLIDES.map((s, i) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className={cn(
              "col-start-1 row-start-1 flex flex-col gap-md",
              i !== index && "invisible"
            )}
            inert={i !== index}
          >
            <p className="text-xl font-semibold text-primary-on-brand">
              {s.title}
            </p>
            <p className="text-md text-tertiary-on-brand">{s.description}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-8xl">
        <button
          type="button"
          aria-label="Previous slide"
          className={CHEVRON}
          onClick={() => go(index - 1)}
        >
          <ChevronLeftIcon className="rtl:-scale-x-100" />
        </button>
        <div className="flex items-center gap-2xl">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className={cn(
                "h-2 rounded-full outline-none focus-visible:shadow-focus-ring",
                i === index
                  ? "w-4 forced-highlight bg-(--color-white)"
                  : "w-2 bg-overlay-control-light hover:bg-overlay-control-light-hover"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next slide"
          className={CHEVRON}
          onClick={() => go(index + 1)}
        >
          <ChevronRightIcon className="rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  )
}

/** split-mockup-quote: trích dẫn Display sm Medium, tên Text lg, chức danh Text md, 5 sao neutral; cách 80 là dashboard tràn mép. */
export function QuoteMockup() {
  return (
    <div className="absolute inset-x-0 top-0 flex flex-col gap-9xl ps-9xl pe-8xl pt-10xl">
      <figure className="flex flex-col gap-4xl">
        <blockquote className="text-display-sm font-medium text-primary">
          <p>
            Few things make me feel more powerful than setting up automations in
            Healing UI to make my life easier and more efficient.
          </p>
        </blockquote>
        <figcaption className="flex items-start justify-between gap-xl">
          <span className="flex flex-col">
            <span className="text-lg font-semibold text-primary">
              Aliah Lane
            </span>
            <span className="text-md text-tertiary">Founder, Layers.io</span>
          </span>
          <Rating
            value={5}
            size="md"
            tone="neutral"
            showValue={false}
            label="Rated 5 out of 5"
          />
        </figcaption>
      </figure>
      <ScreenMockup className="w-[1024px] [--mockup-scale:0.84211]" />
    </div>
  )
}

export function LoginSplitMedia({
  variant = "carousel",
  className,
  ...props
}: React.ComponentProps<"main"> & { variant?: LoginSplitMediaVariant }) {
  return (
    <main
      className={cn("flex min-h-svh bg-primary print:min-h-0", className)}
      {...props}
    >
      <div
        className={cn(
          "relative flex min-w-0 flex-1 flex-col items-center px-2xl pt-7xl pb-7xl desktop:flex-none desktop:justify-center desktop:px-3xl desktop:pt-5xl desktop:pb-[128px] desktop:print:pt-0 desktop:print:pb-5xl",
          variant === "carousel" && "desktop:w-1/2",
          variant === "mockup" && "desktop:w-[40%]",
          variant === "mockup-quote" && "desktop:w-[44.4444%]"
        )}
      >
        <div className="flex w-full max-w-[360px] flex-col gap-4xl desktop:gap-9xl">
          <a
            href="#home"
            aria-label="Healing UI"
            className="flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
          >
            <Logomark />
            <span className="hidden text-lg font-semibold text-primary desktop:inline">
              Healing UI
            </span>
          </a>
          <div className="flex flex-col gap-5xl">
            <div className="flex flex-col gap-md desktop:gap-xl">
              <h1 className="text-xl font-semibold text-primary desktop:text-display-xs">
                Log in
              </h1>
              <p className="text-md text-tertiary">
                Welcome back! Please enter your details.
              </p>
            </div>
            <LoginForm />
            <SignUpPrompt />
          </div>
        </div>
        <p className="absolute start-3xl bottom-5xl hidden text-sm text-tertiary desktop:block desktop:print:bottom-0">
          © Healing UI 2077
        </p>
      </div>
      {variant === "carousel" ? (
        <div className="hidden flex-1 items-center bg-brand-section desktop:flex">
          <BrandCarousel />
        </div>
      ) : null}
      {variant === "mockup" ? (
        <div className="relative hidden flex-1 overflow-hidden bg-tertiary desktop:block">
          <ScreenMockup className="absolute start-10xl top-[136px] w-[1024px] [--mockup-scale:0.84211]" />
        </div>
      ) : null}
      {variant === "mockup-quote" ? (
        <div className="relative hidden flex-1 overflow-hidden bg-tertiary desktop:block">
          <QuoteMockup />
        </div>
      ) : null}
    </main>
  )
}
