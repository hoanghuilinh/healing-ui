"use client"

import * as React from "react"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"

import { COMPANY_LOGOS } from "./company-logos-hero-07"
import { LaptopMockup } from "./laptop-mockup"
import { BackgroundPattern, type HeroPattern } from "./hero-pattern"
import { PhoneScreen } from "./phone-screen"
import { ScreenMockup, ScreenPlain } from "./screen-mockup"

// Block hero-07 đến 14 (Figma Hero header section 1316:3622, type screen-mockup-01 đến 08, phần Section; thanh điều hướng là
// block navbar riêng). Hai bố cục:
// - Giữa (01, 03, 05, 07): chữ căn giữa (tiêu đề 1024, mô tả 768), hai nút, cách 64 là khung màn hình bên dưới. 01 khung bo
//   1064 thấy 496, chạm mép dưới section; 03 màn hình phẳng 768 x 512; 05 và 07 có Badge group, khung 1216 cắt ở 496 và 560, không đệm dưới.
// - Chia đôi (02, 04, 06, 08): chữ trái 588 (08: 604) căn giữa dọc, hình phải tràn ra mép phải: 02 laptop 1024, 04 màn hình
//   phẳng 768, 06 laptop 1216, 08 khung bo 1024 chạy tới mép dưới section (thấy 608). 02 và 04 có dải logo "Trusted by 4,000+ companies" dưới chữ; ở mobile
//   dải logo thành một khối riêng căn giữa dưới hình (Figma Social proof section full-width).
// Dưới 1024: chữ căn giữa, đệm 64, lề 16, hình 343 (màn hình phẳng 342, 05 là khung điện thoại 293 cắt ở 360).
// Nền họa tiết (Background pattern) vẽ bằng CSS, mờ dần từ trên xuống: grid (ô 96 hoặc 80), grid-dot (chấm 3 cách 23),
// grid-check (lưới 96, ô tô rải rác), tech-grid (chấm 6 cách 12). Màn hình mẫu là dashboard dựng bằng HTML; thay bằng ảnh thật khi dùng.

export type HeroScreenMockupType =
  | "screen-mockup-01"
  | "screen-mockup-02"
  | "screen-mockup-03"
  | "screen-mockup-04"
  | "screen-mockup-05"
  | "screen-mockup-06"
  | "screen-mockup-07"
  | "screen-mockup-08"

/** Bốn kiểu có nền xám nhạt; bốn kiểu còn lại nền trắng. */
const GREY: HeroScreenMockupType[] = [
  "screen-mockup-01",
  "screen-mockup-02",
  "screen-mockup-03",
  "screen-mockup-04",
]

const ANALYTICS = "Beautiful analytics to grow smarter"
const BANKING = "Beautiful banking to grow smarter"
const LONG =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups."
const SHORT =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more."
const BUDGET =
  "Powerful, self-serve product and growth analytics to help you budget, forecast, and save."

type Config = {
  title: React.ReactNode
  description: string
  pattern: HeroPattern
  badge?: "dashboard" | "hiring-pill" | "hiring-modern"
}

const CONFIG: Record<HeroScreenMockupType, Config> = {
  "screen-mockup-01": {
    title: ANALYTICS,
    description: LONG,
    pattern: "grid-md",
  },
  "screen-mockup-02": {
    title: ANALYTICS,
    description: SHORT,
    pattern: "grid-dot",
  },
  "screen-mockup-03": { title: BANKING, description: LONG, pattern: "grid-sm" },
  "screen-mockup-04": {
    title: ANALYTICS,
    description: SHORT,
    pattern: "grid-dot",
  },
  "screen-mockup-05": {
    title: ANALYTICS,
    description: LONG,
    pattern: "grid-check",
    badge: "dashboard",
  },
  "screen-mockup-06": {
    title: BANKING,
    description: BUDGET,
    pattern: "grid-dot",
    badge: "hiring-pill",
  },
  "screen-mockup-07": {
    title: ANALYTICS,
    description: LONG,
    pattern: "tech-grid",
    badge: "dashboard",
  },
  "screen-mockup-08": {
    title: (
      <>
        Beautiful banking <br className="max-desktop:hidden" />
        to grow smarter
      </>
    ),
    description: BUDGET,
    pattern: "grid-dot",
    badge: "hiring-modern",
  },
}

function Badge({ kind }: { kind: NonNullable<Config["badge"]> }) {
  const props =
    kind === "hiring-pill"
      ? {
          type: "pill-color" as const,
          label: "We’re hiring!",
          children: "Join our remote team",
        }
      : kind === "hiring-modern"
        ? {
            type: "badge-modern" as const,
            label: "We’re hiring!",
            children: "Join our remote team",
          }
        : {
            type: "badge-modern" as const,
            label: "New feature",
            children: "Check out the team dashboard",
          }
  const href = kind === "dashboard" ? "#dashboard" : "#careers"
  return (
    <>
      <BadgeGroup
        href={href}
        color="brand"
        size="md"
        className="desktop:hidden"
        {...props}
      />
      <BadgeGroup
        href={href}
        color="brand"
        size="lg"
        className="hidden desktop:inline-flex"
        {...props}
      />
    </>
  )
}

/** Hai nút xl cách 12; dưới tablet xếp dọc rộng đầy, Sign up lên trên. */
function Actions({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row",
        className
      )}
    >
      <Button
        size="xl"
        hierarchy="secondary"
        iconLeading={<CirclePlayIcon />}
        render={<a href="#demo" />}
      >
        Demo
      </Button>
      <Button size="xl" render={<a href="#signup" />}>
        Sign up
      </Button>
    </div>
  )
}

/** Dải 6 logo cao 40 (mobile 36). */
function Logos({ className }: { className?: string }) {
  return (
    <ul
      aria-label="Customers"
      className={cn(
        "flex flex-wrap items-center text-primary dark:[&_:is(path,rect):not([stroke])]:fill-current dark:[&_[stroke]]:stroke-current",
        className
      )}
    >
      {COMPANY_LOGOS.slice(0, 6).map((logo) => (
        <li key={logo.name} className="flex">
          <svg
            fill="none"
            role="img"
            aria-label={logo.name}
            viewBox={logo.viewBox}
            width={logo.width}
            height={48}
            className="h-9 w-auto desktop:h-10"
            dangerouslySetInnerHTML={{ __html: logo.markup }}
          />
        </li>
      ))}
    </ul>
  )
}

// Cắt phần dưới của hình nhưng giữ bóng đổ hai bên và phần tràn ra mép cuối dòng (bố cục chia đôi).
const CLIP_BOTTOM =
  "[clip-path:inset(-48px_-100vw_0_-48px)] rtl:[clip-path:inset(-48px_-48px_0_-100vw)]"

/** Hình bên dưới chữ của bố cục giữa. */
function CenterMedia({ type }: { type: HeroScreenMockupType }) {
  switch (type) {
    case "screen-mockup-01":
      return (
        <div
          className={cn(
            "flex h-[230px] items-start justify-center tablet:h-[430px] desktop:h-[496px] print:break-inside-avoid",
            CLIP_BOTTOM
          )}
        >
          <ScreenMockup className="w-[343px] [--mockup-scale:calc(343/1216)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1064px] desktop:[--mockup-scale:calc(1064/1216)]" />
        </div>
      )
    case "screen-mockup-03":
      return (
        <div className="flex justify-center">
          <ScreenPlain className="before:shadow-xl" />
        </div>
      )
    case "screen-mockup-05":
      return (
        <div
          className={cn(
            "flex h-[360px] items-start justify-center desktop:h-[496px] print:break-inside-avoid",
            CLIP_BOTTOM
          )}
        >
          <div className="desktop:hidden">
            <PhoneScreen />
          </div>
          <ScreenMockup className="hidden desktop:block" />
        </div>
      )
    default:
      return (
        <div
          className={cn(
            "flex h-[230px] items-start justify-center tablet:h-[430px] desktop:h-[560px] print:break-inside-avoid",
            CLIP_BOTTOM
          )}
        >
          <ScreenMockup className="w-[343px] [--mockup-scale:calc(343/1216)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1216px] desktop:[--mockup-scale:1]" />
        </div>
      )
  }
}

/** Hình bên phải của bố cục chia đôi; ở desktop tràn ra mép phải (section cắt phần thừa). */
function SplitMedia({ type }: { type: HeroScreenMockupType }) {
  switch (type) {
    case "screen-mockup-02":
    case "screen-mockup-06": {
      const big = type === "screen-mockup-06"
      return (
        <div
          className={cn(
            "flex h-[202px] justify-center tablet:h-[376px] desktop:block",
            big ? "desktop:h-[708px]" : "desktop:h-[598px]"
          )}
        >
          <LaptopMockup
            className={cn(
              "w-[343px] [--mockup-scale:calc(343/768)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/768)]",
              big
                ? "desktop:w-[1216px] desktop:[--mockup-scale:calc(1216/768)]"
                : "desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/768)]"
            )}
          />
        </div>
      )
    }
    case "screen-mockup-04":
      return (
        <div className="flex justify-center desktop:block">
          <ScreenPlain
            shadow={false}
            className="desktop:aspect-[784/512] desktop:w-[784px] desktop:[--mockup-scale:calc(784/1200)]"
          />
        </div>
      )
    default:
      return (
        <div
          className={cn(
            "flex h-[230px] justify-center tablet:h-[430px] desktop:block desktop:h-[512px] print:break-inside-avoid",
            CLIP_BOTTOM,
            "desktop:[clip-path:none] desktop:rtl:[clip-path:none]"
          )}
        >
          <ScreenMockup className="w-[343px] [--mockup-scale:calc(343/1216)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/1216)]" />
        </div>
      )
  }
}

export function HeroScreenMockup({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroScreenMockupType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const config = CONFIG[type]
  const centered =
    type === "screen-mockup-01" ||
    type === "screen-mockup-03" ||
    type === "screen-mockup-05" ||
    type === "screen-mockup-07"
  const logos = type === "screen-mockup-02" || type === "screen-mockup-04"
  const wide = type === "screen-mockup-08"

  const copy = (
    <div
      className={cn(
        "flex flex-col items-center gap-2xl text-center desktop:gap-4xl",
        centered
          ? "w-full"
          : "max-w-full desktop:items-start desktop:text-start"
      )}
    >
      {config.badge ? (
        <div
          className={cn(
            "flex flex-col items-center gap-2xl",
            centered ? "w-full" : "max-w-full desktop:items-start"
          )}
        >
          <Badge kind={config.badge} />
          <h1
            id={headingId}
            className={cn(
              "text-display-lg font-semibold text-primary desktop:text-display-xl",
              centered && "desktop:w-full desktop:max-w-[1024px]"
            )}
          >
            {config.title}
          </h1>
        </div>
      ) : (
        <h1
          id={headingId}
          className={cn(
            "text-display-lg font-semibold text-primary desktop:text-display-xl",
            centered && "desktop:w-full desktop:max-w-[1024px]"
          )}
        >
          {config.title}
        </h1>
      )}
      <p
        className={cn(
          "text-lg text-tertiary desktop:text-xl",
          centered
            ? "desktop:max-w-[768px]"
            : logos
              ? "desktop:max-w-[448px]"
              : "desktop:max-w-[480px]"
        )}
      >
        {config.description}
      </p>
    </div>
  )

  const surface = GREY.includes(type) ? "bg-secondary" : "bg-primary"

  if (centered) {
    const flushBottom = type !== "screen-mockup-03"
    return (
      <section
        aria-labelledby={headingId}
        data-slot="hero-screen-mockup"
        className={cn("relative isolate overflow-hidden", surface, className)}
        {...props}
      >
        <BackgroundPattern pattern={config.pattern} />
        <div
          className={cn(
            "mx-auto flex max-w-[1280px] flex-col gap-8xl px-2xl pt-8xl tablet:px-3xl desktop:pt-10xl",
            type === "screen-mockup-05"
              ? "pb-0"
              : flushBottom
                ? "pb-8xl desktop:pb-0"
                : "pb-8xl desktop:pb-10xl"
          )}
        >
          <div className="flex flex-col items-center gap-5xl desktop:gap-7xl">
            {copy}
            <Actions className="desktop:justify-center" />
          </div>
          <CenterMedia type={type} />
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-screen-mockup"
      className={cn("relative isolate overflow-hidden", surface, className)}
      {...props}
    >
      <BackgroundPattern pattern={config.pattern} />
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] flex-col gap-8xl px-2xl pt-8xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:pb-10xl",
          logos ? "pb-0" : "pb-8xl",
          type === "screen-mockup-02" || type === "screen-mockup-04"
            ? "desktop:pt-10xl"
            : "desktop:pt-8xl",
          wide ? "desktop:gap-5xl" : "desktop:gap-8xl"
        )}
      >
        <div
          className={cn(
            "relative z-10 flex min-w-0 flex-col gap-5xl desktop:shrink-0 desktop:gap-8xl",
            wide ? "desktop:w-[604px]" : "desktop:w-[588px]"
          )}
        >
          <div className="flex flex-col items-center gap-5xl desktop:items-start desktop:gap-7xl">
            {copy}
            <Actions />
          </div>
          {logos ? (
            <div className="hidden flex-col gap-4xl desktop:flex">
              <p className="text-md font-medium text-tertiary">
                Trusted by 4,000+ companies
              </p>
              <Logos className="gap-2xl" />
            </div>
          ) : null}
        </div>
        <div className="min-w-0 desktop:flex-1">
          <SplitMedia type={type} />
        </div>
      </div>
      {logos ? (
        <div className="flex flex-col gap-5xl px-2xl py-8xl text-center tablet:px-3xl desktop:hidden">
          <p className="text-md font-medium text-tertiary">
            Trusted by 4,000+ companies
          </p>
          {/* 600 px: ba logo một hàng, không rơi lẻ một logo. */}
          <Logos className="justify-center gap-x-5xl gap-y-2xl tablet:mx-auto tablet:max-w-[600px]" />
        </div>
      ) : null}
    </section>
  )
}
