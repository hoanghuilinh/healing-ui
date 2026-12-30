"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { Rating } from "@/registry/healing/ui/rating"
import {
  SocialButton,
  SocialButtonGroup,
} from "@/registry/healing/ui/social-button"

import { BackgroundPattern } from "@/registry/healing/blocks/hero-07/components/hero-pattern"

// Block hero-34, 35 (Figma Hero header section 1316:3622, type split-form-01, 02, phần Section; thanh điều hướng là block
// navbar riêng). Chữ trái (tiêu đề Display xl, mô tả 448) căn giữa dọc, thẻ đăng ký bên phải (tên, email, Get started, Google,
// GitHub, dòng Log in):
// - 01: chữ rộng 768, dưới là đánh giá (5 ảnh đại diện, 5 sao, from 200+ reviews); thẻ 440 nền bg-secondary bo 16, mũi tên
//   vẽ tay chỉ vào thẻ từ bên trái. Không nền họa tiết.
// - 02: chữ rộng 696, dưới là ba dòng check; thẻ 432 nền bg-primary bo 16 nằm trong khung 512 nền bg-tertiary bo 64 đệm 40.
//   Nền họa tiết chấm.
// Dưới 1024: hai khối xếp dọc. Khối form là section phụ riêng (đệm 48 trên, 64 dưới), đầu form căn giữa, không logomark;
// 01 nền bg-secondary-alt, 02 nền bg-primary có đường kẻ trên. Tiêu đề form là h2 (h1 là tiêu đề hero).

export type HeroSplitFormType = "split-form-01" | "split-form-02"

const CHECKS = [
  "Share inboxes with your team",
  "Deliver instant answers and embed answers",
  "Solve a problem or close a sale in real-time with chat",
]

const PEOPLE = ["O", "P", "L", "D", "M"]

/** Năm ảnh đại diện 40 chồng nhau, 5 sao, 5.0, from 200+ reviews (cách 16; màn hẹp hơn 340 px thì điểm xuống dưới). */
function Reviews() {
  return (
    <div className="flex flex-wrap items-center gap-x-2xl gap-y-lg">
      <AvatarGroup size="lg" aria-hidden>
        {PEOPLE.map((p) => (
          <Avatar key={p}>
            <AvatarFallback>{p}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <div className="flex flex-col gap-xxs">
        <div className="flex items-center gap-md">
          <Rating
            value={5}
            size="md"
            showValue={false}
            label="Rated 5 out of 5"
          />
          <span className="text-md font-semibold text-secondary">5.0</span>
        </div>
        <p className="text-md font-medium text-tertiary">from 200+ reviews</p>
      </div>
    </div>
  )
}

/** Ba dòng check (Figma Check item text md, màu success): biểu tượng tròn 28 và chữ lg, cách 16. */
function CheckItems() {
  return (
    <ul className="flex flex-col gap-2xl ps-md">
      {CHECKS.map((check) => (
        <li key={check} className="flex gap-xl">
          <span
            aria-hidden="true"
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success-secondary text-fg-success-primary"
          >
            <CheckIcon className="size-4" />
          </span>
          <span className="text-lg text-tertiary">{check}</span>
        </li>
      ))}
    </ul>
  )
}

/** Mũi tên vẽ tay của Figma (Hand-drawn arrow 33), màu brand, chỉ vào thẻ form. */
function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 360 342"
      fill="none"
      className={cn("pointer-events-none text-fg-brand-primary", className)}
    >
      <path
        fill="currentColor"
        d="M342.345 174.227C343.394 172.945 345.284 172.757 346.566 173.806C347.848 174.856 348.037 176.746 346.987 178.028L344.666 176.128L342.345 174.227ZM159.28 141.421L159.559 138.434L159.56 138.434L159.28 141.421ZM183.927 248.724L182.169 246.293L182.17 246.293L183.927 248.724ZM34.6085 108.276C34.7078 106.622 36.129 105.361 37.7829 105.461C39.4368 105.56 40.697 106.981 40.5977 108.635L37.6031 108.455L34.6085 108.276ZM350.203 200.045C350.258 201.701 348.96 203.087 347.304 203.142C345.648 203.197 344.261 201.899 344.206 200.243L347.204 200.144L350.203 200.045ZM346.351 174.344L346.635 171.358C348.137 171.5 349.3 172.737 349.35 174.245L346.351 174.344ZM319.985 174.308C318.361 173.981 317.309 172.399 317.636 170.775C317.963 169.15 319.545 168.099 321.169 168.426L320.577 171.367L319.985 174.308ZM344.666 176.128L346.987 178.028C346.921 178.109 327.458 201.876 298.45 222.223C269.56 242.489 230.366 259.931 191.262 245.78L192.283 242.959L193.304 240.138C229.541 253.251 266.54 237.278 295.005 217.311C309.162 207.381 321.013 196.595 329.33 188.282C333.486 184.129 336.751 180.601 338.972 178.117C340.083 176.876 340.932 175.896 341.501 175.23C341.785 174.897 341.999 174.642 342.14 174.473C342.211 174.388 342.264 174.325 342.298 174.284C342.315 174.263 342.327 174.248 342.335 174.239C342.339 174.234 342.342 174.23 342.343 174.229C342.344 174.228 342.345 174.227 342.345 174.227C342.345 174.227 342.345 174.227 342.345 174.227L344.666 176.128ZM192.283 242.959L191.262 245.78C152.625 231.798 135.084 204.746 131.854 181.185C130.249 169.476 132.175 158.514 136.985 150.563C141.846 142.526 149.742 137.516 159.559 138.434L159.28 141.421L159 144.408C151.881 143.742 146.017 147.224 142.119 153.668C138.169 160.198 136.336 169.707 137.798 180.37C140.702 201.554 156.599 226.855 193.304 240.138L192.283 242.959ZM159.28 141.421L159.56 138.434C168.945 139.314 178.327 144.72 186.269 152.507C194.247 160.329 201.014 170.779 205.128 182.242C213.37 205.207 211.069 232.813 185.684 251.156L183.927 248.724L182.17 246.293C204.79 229.948 207.097 205.49 199.481 184.269C195.666 173.64 189.387 163.966 182.068 156.791C174.713 149.58 166.547 145.115 159 144.408L159.28 141.421ZM183.927 248.724L185.684 251.156C172.751 260.503 156.26 261.896 139.284 257.577C122.312 253.258 104.578 243.183 88.6644 229.122C56.8702 201.032 31.7155 156.455 34.6085 108.276L37.6031 108.455L40.5977 108.635C37.8421 154.528 61.8545 197.429 92.637 224.626C108.011 238.21 124.918 247.73 140.764 251.762C156.605 255.792 171.108 254.288 182.169 246.293L183.927 248.724ZM347.204 200.144L344.206 200.243L343.353 174.443L346.351 174.344L349.35 174.245L350.203 200.045L347.204 200.144ZM346.351 174.344L346.067 177.331C346.063 177.33 340.851 176.835 335.013 176.214C329.257 175.602 322.644 174.843 319.985 174.308L320.577 171.367L321.169 168.426C325.947 169.387 346.513 171.346 346.635 171.358L346.351 174.344Z"
      />
    </svg>
  )
}

/** Thẻ đăng ký: đầu thẻ (logomark 40 chỉ từ desktop, tiêu đề, mô tả), tên và email (cách 20), Get started và hai nút mạng xã hội
 *  (cách 16), dòng Log in. Các khối cách 32 (01 desktop: 24); form và nút cách 24 (02 desktop: 32). */
function SignUpCard({
  headingId,
  roomy = false,
}: {
  headingId: string
  /** 02: các khối cách 32 cả ở desktop. */
  roomy?: boolean
}) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <div className={cn("flex flex-col gap-5xl", !roomy && "desktop:gap-4xl")}>
      <div className="flex flex-col items-center gap-4xl text-center">
        {/* Logo sản phẩm: thay khối này bằng logo thật (Figma Logomark 40). */}
        <div
          aria-hidden
          className="hidden size-10 items-center justify-center rounded-lg bg-brand-solid text-fg-white desktop:flex"
        >
          <AsteriskIcon className="size-6" />
        </div>
        <div className="flex flex-col gap-md desktop:gap-xl">
          <h2
            id={headingId}
            className="text-display-sm font-semibold text-primary"
          >
            Create an account
          </h2>
          <p className="text-md text-tertiary">Start your 30-day free trial.</p>
        </div>
      </div>
      <form
        aria-labelledby={headingId}
        className={cn("flex flex-col gap-4xl", roomy && "desktop:gap-5xl")}
        onSubmit={(event) => {
          // Nối API đăng ký của sản phẩm ở đây.
          event.preventDefault()
          setDone(true)
        }}
      >
        <div className="flex flex-col gap-3xl">
          <Field size="md">
            <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
            <Input
              id={`${id}-name`}
              name="name"
              size="lg"
              placeholder="Enter your name"
              autoComplete="name"
              required
            />
          </Field>
          <Field size="md">
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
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
        </div>
        <div className="flex flex-col gap-2xl">
          <Button type="submit" size="lg" className="w-full">
            Get started
          </Button>
          <SocialButtonGroup size="lg">
            <SocialButton social="google" theme="color" size="lg">
              Sign up with Google
            </SocialButton>
            <SocialButton social="github" theme="color" size="lg">
              Sign up with GitHub
            </SocialButton>
          </SocialButtonGroup>
        </div>
        <p role="status" className="text-sm text-secondary empty:hidden">
          {done ? "Thanks! Check your inbox to finish signing up." : ""}
        </p>
      </form>
      <p className="flex justify-center gap-xs text-sm text-tertiary">
        Already have an account?
        <Link href="#log-in" size="sm">
          Log in
        </Link>
      </p>
    </div>
  )
}

export function HeroSplitForm({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroSplitFormType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const formHeadingId = `${id}-form`
  const one = type === "split-form-01"

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-split-form"
      className={cn(
        "relative isolate overflow-hidden bg-primary desktop:pt-8xl desktop:pb-10xl",
        className
      )}
      {...props}
    >
      {one ? null : <BackgroundPattern pattern="grid-dot" />}
      <div className="mx-auto flex max-w-[1280px] flex-col desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-5xl desktop:px-3xl">
        <div
          className={cn(
            "flex flex-col gap-5xl px-2xl pt-8xl pb-7xl tablet:px-3xl desktop:gap-7xl desktop:p-0",
            one ? "desktop:w-[768px]" : "desktop:w-[696px]"
          )}
        >
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <h1
              id={headingId}
              className="text-display-lg font-semibold text-primary desktop:text-display-xl"
            >
              Super simplified{" "}
              {/* Figma 01 ngắt dòng cứng sau "simplified" (desktop). */}
              {one ? <br className="hidden desktop:inline" /> : null}
              customer service
            </h1>
            <p className="text-lg text-tertiary desktop:max-w-[448px] desktop:text-xl">
              Powerful, self-serve product and growth analytics to help you
              convert, engage, and retain more.
            </p>
          </div>
          {one ? <Reviews /> : <CheckItems />}
        </div>
        <div
          className={cn(
            "relative px-2xl pt-7xl pb-8xl tablet:px-3xl desktop:shrink-0 desktop:p-0",
            one
              ? "bg-secondary-alt desktop:bg-transparent"
              : "shadow-[inset_0_1px_0_var(--color-border-secondary)] desktop:shadow-none forced-colors:border-t desktop:forced-colors:border-t-0"
          )}
        >
          {one ? (
            <div className="desktop:relative desktop:w-[440px] desktop:rounded-2xl desktop:bg-secondary desktop:px-6xl desktop:py-5xl desktop:forced-edge">
              <HandDrawnArrow className="absolute start-[-336px] top-[305px] hidden w-[360px] min-[1280px]:block rtl:-scale-x-100" />
              <SignUpCard headingId={formHeadingId} />
            </div>
          ) : (
            <div className="desktop:w-[512px] desktop:rounded-[64px] desktop:bg-tertiary desktop:p-6xl">
              <div className="desktop:rounded-2xl desktop:bg-primary desktop:p-5xl desktop:forced-edge">
                <SignUpCard headingId={formHeadingId} roomy />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
