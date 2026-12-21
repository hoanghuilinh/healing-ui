"use client"

import * as React from "react"
import { CirclePlayIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"

import { COMPANY_LOGOS } from "./company-logos-hero-07"
import { LaptopMockup } from "./laptop-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenMockup, ScreenPlain } from "./screen-mockup"

// Block hero-07 đến 14 (Figma Hero header section 1316:3622, type screen-mockup-01 đến 08, phần Section; thanh điều hướng là
// block navbar riêng). Hai bố cục:
// - Giữa (01, 03, 05, 07): chữ căn giữa (tiêu đề 1024, mô tả 768), hai nút, cách 64 là khung màn hình bên dưới. 01 khung bo
//   1064 cắt ở 400; 03 màn hình phẳng 768 x 512; 05 và 07 có Badge group, khung 1216 cắt ở 496 và 560, không đệm dưới.
// - Chia đôi (02, 04, 06, 08): chữ trái 588 (08: 604) căn giữa dọc, hình phải tràn ra mép phải: 02 laptop 1024, 04 màn hình
//   phẳng 768, 06 laptop 1216, 08 khung bo 1024 cắt ở 512. 02 và 04 có dải logo "Trusted by 4,000+ companies" dưới chữ; ở mobile
//   dải logo thành một khối riêng căn giữa dưới hình (Figma Social proof section full-width).
// Dưới 1024: chữ căn giữa, đệm 64, lề 16, hình 343 (màn hình phẳng 342, 05 là khung điện thoại 293 cắt ở 360).
// Nền họa tiết (Background pattern) vẽ gần đúng bằng CSS, mờ dần từ trên xuống: grid (ô 96 hoặc 64), grid-dot (chấm 24),
// grid-check (ô vuông xen kẽ 96), tech-grid (chấm dày 8). Màn hình mẫu là dashboard dựng bằng HTML; thay bằng ảnh thật khi dùng.

export type HeroScreenMockupType =
  | "screen-mockup-01"
  | "screen-mockup-02"
  | "screen-mockup-03"
  | "screen-mockup-04"
  | "screen-mockup-05"
  | "screen-mockup-06"
  | "screen-mockup-07"
  | "screen-mockup-08"

type Pattern = "grid-md" | "grid-sm" | "grid-dot" | "grid-check" | "tech-grid"

const ANALYTICS = "Beautiful analytics to grow smarter"
const BANKING = "Beautiful banking to grow smarter"
const LONG =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups."
const SHORT =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more."
const BUDGET =
  "Powerful, self-serve product and growth analytics to help you budget, forecast, and save."

type Config = {
  title: string
  description: string
  pattern: Pattern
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
    title: BANKING,
    description: BUDGET,
    pattern: "grid-dot",
    badge: "hiring-modern",
  },
}

/** Nền họa tiết, mờ dần từ trên xuống theo hình elip (Figma _Background mask). */
function BackgroundPattern({ pattern }: { pattern: Pattern }) {
  const line = "var(--color-border-secondary)"
  const styles: Record<Pattern, React.CSSProperties> = {
    "grid-md": {
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: "96px 96px",
      backgroundPosition: "center top",
    },
    "grid-sm": {
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: "64px 64px",
      backgroundPosition: "center top",
    },
    "grid-dot": {
      backgroundImage:
        "radial-gradient(var(--color-border-primary) 1.5px, transparent 1.5px)",
      backgroundSize: "24px 24px",
    },
    "grid-check": {
      backgroundImage: `conic-gradient(var(--color-bg-secondary) 25%, transparent 0 50%, var(--color-bg-secondary) 0 75%, transparent 0)`,
      backgroundSize: "192px 192px",
      backgroundPosition: "center top",
    },
    "tech-grid": {
      backgroundImage:
        "radial-gradient(var(--color-border-primary) 1px, transparent 1px)",
      backgroundSize: "8px 8px",
    },
  }
  return (
    <div
      aria-hidden
      data-slot="hero-pattern"
      style={styles[pattern]}
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[960px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,black,transparent)] desktop:h-[1440px]"
    />
  )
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
        "flex flex-wrap items-center text-primary dark:[&_path]:fill-current dark:[&_rect]:fill-current",
        className
      )}
    >
      {COMPANY_LOGOS.slice(0, 6).map((logo) => (
        <li key={logo.name} className="flex">
          <svg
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

/** Khung "Modern screen mockup" bản mobile (293 x 592): viền bo như bản desktop thu nhỏ, màn hình là dashboard mobile. */
function PhoneScreen() {
  return (
    <div
      aria-hidden="true"
      data-slot="screen-mockup"
      className="h-[592px] w-[293px] shrink-0 rounded-[24px] bg-primary p-[3px] shadow-xl ring-1 ring-(--color-border-secondary-alt) select-none"
    >
      <div className="h-full rounded-[21px] bg-primary p-[3px] shadow-[inset_0_0_4px_var(--color-alpha-black-10)]">
        <div className="h-full overflow-hidden rounded-[18px] bg-primary ring-2 ring-utility-neutral-200">
          <MockupDashboard />
        </div>
      </div>
    </div>
  )
}

// Cắt phần dưới của hình nhưng giữ bóng đổ hai bên và phần tràn ra mép phải (bố cục chia đôi).
const CLIP_BOTTOM = "[clip-path:inset(-48px_-100vw_0_-48px)]"

/** Hình bên dưới chữ của bố cục giữa. */
function CenterMedia({ type }: { type: HeroScreenMockupType }) {
  switch (type) {
    case "screen-mockup-01":
      return (
        <div
          className={cn(
            "flex h-[230px] justify-center desktop:h-[400px]",
            CLIP_BOTTOM
          )}
        >
          <ScreenMockup className="w-[343px] [--mockup-scale:calc(343/1216)] desktop:w-[1064px] desktop:[--mockup-scale:calc(1064/1216)]" />
        </div>
      )
    case "screen-mockup-03":
      return (
        <div className="flex justify-center">
          <ScreenPlain className="w-[342px] [--mockup-scale:calc(342/1200)] desktop:w-[768px] desktop:[--mockup-scale:0.64]" />
        </div>
      )
    case "screen-mockup-05":
      return (
        <div
          className={cn(
            "flex h-[360px] justify-center desktop:h-[496px]",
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
            "flex h-[230px] justify-center desktop:h-[560px]",
            CLIP_BOTTOM
          )}
        >
          <ScreenMockup className="w-[343px] [--mockup-scale:calc(343/1216)] desktop:w-[1216px] desktop:[--mockup-scale:1]" />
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
            "flex h-[202px] justify-center desktop:block",
            big ? "desktop:h-[708px]" : "desktop:h-[598px]"
          )}
        >
          <LaptopMockup
            className={cn(
              "w-[343px] [--mockup-scale:calc(343/768)]",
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
          <ScreenPlain className="w-[342px] [--mockup-scale:calc(342/1200)] desktop:w-[768px] desktop:[--mockup-scale:0.64]" />
        </div>
      )
    default:
      return (
        <div
          className={cn(
            "flex h-[230px] justify-center desktop:block desktop:h-[512px]",
            CLIP_BOTTOM
          )}
        >
          <ScreenMockup className="w-[343px] [--mockup-scale:calc(343/1216)] desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/1216)]" />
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
        !centered && "desktop:items-start desktop:text-start"
      )}
    >
      {config.badge ? (
        <div
          className={cn(
            "flex flex-col items-center gap-2xl",
            !centered && "desktop:items-start"
          )}
        >
          <Badge kind={config.badge} />
          <h1
            id={headingId}
            className={cn(
              "text-display-lg font-semibold text-primary desktop:text-display-xl",
              centered && "desktop:w-[1024px]"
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
            centered && "desktop:w-[1024px]"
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

  if (centered) {
    const flushBottom =
      type === "screen-mockup-05" || type === "screen-mockup-07"
    return (
      <section
        aria-labelledby={headingId}
        data-slot="hero-screen-mockup"
        className={cn("relative isolate overflow-hidden bg-primary", className)}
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
      className={cn("relative isolate overflow-hidden bg-primary", className)}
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
          <Logos className="justify-center gap-x-5xl gap-y-2xl" />
        </div>
      ) : null}
    </section>
  )
}
