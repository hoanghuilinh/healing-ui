"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"

import { cn } from "@/registry/healing/lib/utils"
import { QuoteImage } from "@/registry/healing/blocks/cta-20/components/quote-image"
import { ScreenMockup } from "@/registry/healing/blocks/features-41/components/screen-mockup"
import {
  BrandCarousel,
  QuoteMockup,
} from "@/registry/healing/blocks/log-in-14/components/login-split-media"
import {
  LogInPrompt,
  SignUpEmailSocial,
  SignUpForm,
} from "@/registry/healing/blocks/sign-up-02/components/signup-form"

// Block sign-up-07 đến 12 (Figma Sign up page 1277:1029, type split-image, split-quote-image-01, split-quote-image-02, split-mockup,
// split-mockup-quote, split-carousel). Desktop (từ 1024): nửa form rộng 50% (mockup, mockup-quote: 40%), cột 360 căn giữa dọc; logo
// góc trên trái 32; chân trang © Healing UI trái và help@company.com phải, cách mép 32 (split-quote-image-01, 02 không có chân trang;
// 02 không có logo góc, đầu cột căn giữa có logomark). Nửa còn lại: ảnh bo trái 80, ảnh có thẻ trích dẫn (cta-20 QuoteImage), dashboard
// tràn mép (features-41 ScreenMockup), trích dẫn trên dashboard hoặc carousel trên nền brand bo 20 (log-in-14).
// Dưới 1024: chỉ còn cột form như bản mobile Figma (logomark căn trái, tiêu đề Text xl).

export type SignUpSplitVariant =
  | "image"
  | "quote-image-01"
  | "quote-image-02"
  | "mockup"
  | "mockup-quote"
  | "carousel"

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

type SignUpSplitProps = React.ComponentProps<"main"> & {
  variant?: SignUpSplitVariant
  /** Ảnh thật cho split-image; mặc định là ô nền bg-tertiary. */
  image?: React.ReactNode
  /** Nội dung nửa nền brand của split-carousel; mặc định là BrandCarousel của log-in-14. */
  carousel?: React.ReactNode
}

export function SignUpSplit({
  variant = "image",
  image,
  carousel = <BrandCarousel />,
  className,
  ...props
}: SignUpSplitProps) {
  const centered = variant === "quote-image-02"
  const narrow = variant === "mockup" || variant === "mockup-quote"
  const footer = variant !== "quote-image-01" && variant !== "quote-image-02"

  return (
    <main
      className={cn("flex min-h-svh bg-primary print:min-h-0", className)}
      {...props}
    >
      <div
        className={cn(
          "relative flex min-w-0 flex-1 flex-col items-center px-2xl pt-7xl pb-7xl desktop:flex-none desktop:justify-center desktop:px-3xl",
          // Chừa chỗ cho logo và chân trang đặt nổi: cửa sổ thấp thì trang cuộn, form không chui xuống dưới chúng.
          !centered &&
            "desktop:py-9xl desktop:print:pt-7xl desktop:print:pb-5xl",
          narrow ? "desktop:w-[40%]" : "desktop:w-1/2"
        )}
      >
        {!centered ? (
          <a
            href="#home"
            className="absolute start-5xl top-5xl hidden items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring desktop:flex desktop:print:top-0"
          >
            <Logomark />
            <span className="text-lg font-semibold text-primary">
              Healing UI
            </span>
          </a>
        ) : null}
        <div className="flex w-full max-w-[360px] flex-col gap-5xl">
          <div
            className={cn(
              "flex flex-col gap-4xl",
              centered && "items-center text-center"
            )}
          >
            <span className={cn(!centered && "desktop:hidden")}>
              <Logomark />
            </span>
            <div className="flex flex-col gap-md desktop:gap-xl">
              <h1 className="text-xl font-semibold text-primary desktop:text-display-xs">
                {centered ? "Create an account" : "Sign up"}
              </h1>
              <p className="text-md text-tertiary">
                Start your 30-day free trial.
              </p>
            </div>
          </div>
          {centered ? (
            <SignUpEmailSocial
              order="social-first"
              count={4}
              dividerLabel="OR"
            />
          ) : (
            <SignUpForm />
          )}
          <LogInPrompt />
        </div>
        {footer ? (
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
        ) : null}
      </div>

      {variant === "image" ? (
        <div
          data-slot="signup-image"
          className="hidden flex-1 overflow-hidden rounded-s-[80px] bg-tertiary *:size-full *:object-cover desktop:block"
        >
          {image}
        </div>
      ) : null}
      {variant === "quote-image-01" ? (
        <div className="hidden flex-1 desktop:block">
          <QuoteImage variant="floating" className="min-h-full" />
        </div>
      ) : null}
      {variant === "quote-image-02" ? (
        <div className="hidden flex-1 py-4xl pe-4xl desktop:block">
          <QuoteImage variant="flush" className="min-h-full rounded-[20px]" />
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
      {variant === "carousel" ? (
        <div className="hidden flex-1 py-2xl pe-2xl desktop:flex">
          <div className="flex flex-1 items-center rounded-[20px] bg-brand-section forced-edge">
            {carousel}
          </div>
        </div>
      ) : null}
    </main>
  )
}
