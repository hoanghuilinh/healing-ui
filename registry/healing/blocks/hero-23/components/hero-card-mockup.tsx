"use client"

import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

import {
  BackgroundPattern,
  type HeroPattern,
} from "@/registry/healing/blocks/hero-07/components/hero-pattern"

import { CARD_LAYOUTS, type CardPlacement } from "./card-layouts"
import { CreditCard } from "./credit-card-hero-23"

// Block hero-23 đến 33 (Figma Hero header section 1316:3622, type card-mockup-01 đến 11, phần Section; thanh điều hướng là
// block navbar riêng). Hình là các thẻ ngân hàng (CreditCard) đặt nghiêng theo ma trận lấy từ Figma (card-layouts.tsx):
// - Giữa (01, 03, 05, 06): chữ căn giữa (tiêu đề 1024 hoặc 768), hai nút, cách 64 là khung thẻ rộng 1240 sát đáy section.
//   01 nền khung bg-quaternary, 03 bg-brand-section (5 thẻ xoè), 05 và 06 không nền, có vầng sáng trắng (Light accent).
// - Chia đôi (02, 04, 07, 09): chữ trái 588 (09: 604) căn giữa dọc, khung thẻ phải 588 (09: 604, bo 16).
// - 08 và 10: chữ trái 768, khung thẻ 1240 x 480 bo 16 bên dưới. 08 có ô email và ba dòng check bên phải, 25 thẻ kính mờ xếp
//   lưới nghiêng trên nền utility-neutral-500; 10 có hai nút, 9 thẻ nhiều màu tràn lên trên khung 128.
// - 11: hai nửa 720, chữ trái có ô email, nửa phải nền bg-secondary chứa 9 thẻ nhiều màu.
// Dưới 1024: chữ căn trái, đệm 64, lề 16, khung thẻ tràn ngang cao 184 đến 320 (thẻ căn giữa theo khung Figma 393).
// Nền họa tiết như hero-07. Thẻ chỉ là hình minh hoạ nên cả khung đặt aria-hidden.

export type HeroCardMockupType =
  | "card-mockup-01"
  | "card-mockup-02"
  | "card-mockup-03"
  | "card-mockup-04"
  | "card-mockup-05"
  | "card-mockup-06"
  | "card-mockup-07"
  | "card-mockup-08"
  | "card-mockup-09"
  | "card-mockup-10"
  | "card-mockup-11"

const MO_MONEY =
  "Mo money, no problems. Healing UI is a next-generation financial technology company in the process of reinventing banking. 30-day free trial."
const NEXT_GEN =
  "Healing UI is a next-gen financial technology company in the process of reinventing banking."
const ANALYTICS =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more."

type Badge = {
  label: string
  message: string
  type: "pill-color" | "badge-modern"
  color: "brand" | "success"
  href: string
}

const WHATS_NEW: Badge = {
  label: "What’s new?",
  message: "Instantly issue virtual cards",
  type: "badge-modern",
  color: "brand",
  href: "#cards",
}

type Config = {
  layout: "center" | "split" | "wide" | "half"
  title: string
  /** Mô tả desktop và mobile (một số type Figma đổi câu ở mobile). */
  description: [string, string]
  badge?: Badge
  subheading?: boolean
  action: "buttons" | "email"
  pattern: HeroPattern
  bg: string
  /** Nền khung thẻ. */
  box?: string
  /** Chiều cao khung thẻ desktop và mobile. */
  height: [string, string]
}

const CONFIG: Record<HeroCardMockupType, Config> = {
  "card-mockup-01": {
    layout: "center",
    title: "No more banking headaches",
    description: [MO_MONEY, MO_MONEY],
    badge: WHATS_NEW,
    action: "buttons",
    pattern: "grid-md",
    bg: "bg-primary",
    box: "bg-quaternary",
    height: ["desktop:h-[480px]", "h-[272px]"],
  },
  "card-mockup-02": {
    layout: "split",
    title: "No more business banking headaches",
    description: [NEXT_GEN, NEXT_GEN],
    badge: { ...WHATS_NEW, type: "pill-color" },
    action: "buttons",
    pattern: "grid-dot",
    bg: "bg-secondary",
    box: "bg-quaternary",
    height: ["desktop:h-[640px] desktop:print:border-y-[36px]", "h-[320px]"],
  },
  "card-mockup-03": {
    layout: "center",
    title: "No more banking headaches",
    description: [MO_MONEY, NEXT_GEN],
    badge: WHATS_NEW,
    action: "buttons",
    pattern: "grid-sm",
    bg: "bg-secondary-alt",
    box: "bg-brand-section",
    height: ["desktop:h-[516px]", "h-[204px]"],
  },
  "card-mockup-04": {
    layout: "split",
    title: "No more business banking headaches",
    description: [NEXT_GEN, NEXT_GEN],
    badge: WHATS_NEW,
    action: "buttons",
    pattern: "grid-dot",
    bg: "bg-secondary",
    box: "bg-brand-section",
    height: ["desktop:h-[560px] desktop:print:border-y-[56px]", "h-[320px]"],
  },
  "card-mockup-05": {
    layout: "center",
    title: "Simple banking that works like magic.",
    description: [
      "Simple, transparent banking. No hidden fees and free overdrafts.",
      "Simple, transparent banking. No hidden fees and free overdrafts.",
    ],
    subheading: true,
    action: "buttons",
    pattern: "grid-md",
    bg: "bg-primary",
    height: ["desktop:h-[400px]", "h-[212px]"],
  },
  "card-mockup-06": {
    layout: "center",
    title: "Banking technology that has your back.",
    description: [
      "Simple, transparent banking. No hidden fees and free overdrafts.",
      "Simple, transparent banking. No hidden fees and free overdrafts.",
    ],
    subheading: true,
    action: "buttons",
    pattern: "grid-sm",
    bg: "bg-brand-section",
    height: ["desktop:h-[456px]", "h-[184px]"],
  },
  "card-mockup-07": {
    layout: "split",
    title: "Banking technology that has your back.",
    description: [
      "Simple, transparent banking. No hidden fees.",
      "Simple, transparent banking. No hidden fees.",
    ],
    subheading: true,
    action: "buttons",
    pattern: "grid-dot",
    bg: "bg-brand-section",
    height: ["desktop:h-[560px]", "h-[320px]"],
  },
  "card-mockup-08": {
    layout: "wide",
    title: "Simple, transparent business credit cards",
    description: [MO_MONEY, MO_MONEY],
    action: "email",
    pattern: "grid-md",
    bg: "bg-primary",
    box: "bg-utility-neutral-500",
    height: ["desktop:h-[480px]", "h-[272px]"],
  },
  "card-mockup-09": {
    layout: "split",
    title: "Smart business credit cards",
    description: [NEXT_GEN, MO_MONEY],
    badge: {
      label: "New!",
      message: "Download the new iOS app",
      type: "badge-modern",
      color: "success",
      href: "#ios-app",
    },
    action: "buttons",
    pattern: "grid-dot",
    bg: "bg-primary",
    box: "bg-tertiary",
    height: ["desktop:h-[560px]", "h-[320px]"],
  },
  "card-mockup-10": {
    layout: "wide",
    title: "Simple, transparent business credit cards",
    description: [MO_MONEY, MO_MONEY],
    action: "buttons",
    pattern: "grid-sm",
    bg: "bg-primary",
    box: "bg-secondary",
    height: ["desktop:h-[480px] desktop:print:border-t-[120px]", "h-[320px]"],
  },
  "card-mockup-11": {
    layout: "half",
    title: "Smart business credit cards",
    description: [ANALYTICS, ANALYTICS],
    badge: {
      label: "We’re hiring!",
      message: "Join our remote team",
      type: "badge-modern",
      color: "brand",
      href: "#careers",
    },
    action: "email",
    pattern: "grid-dot",
    bg: "bg-primary",
    box: "bg-secondary",
    height: ["", "h-[320px]"],
  },
}

const CHECKS = [
  "Instantly issue virtual corporate cards",
  "Control spending before it happens",
  "Automate your expense management",
]

/** Hai nút xl cách 12; dưới tablet xếp dọc rộng đầy, Sign up lên trên. */
function Actions({ center }: { center: boolean }) {
  return (
    <div
      className={cn(
        "flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row",
        center && "desktop:justify-center"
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

/** Ô email lg (cao 48) và nút xl Get started cách 16, rộng 448; dưới tablet xếp dọc, nút rộng đầy. */
function EmailCapture() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <div className="flex flex-col gap-md">
      <form
        className="flex w-full flex-col gap-2xl tablet:max-w-[448px] tablet:flex-row tablet:items-start print:break-inside-avoid"
        onSubmit={(event) => {
          event.preventDefault()
          setDone(true)
        }}
      >
        <Field className="flex-1">
          <FieldLabel htmlFor={`${id}-email`} className="sr-only">
            Email
          </FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            size="lg"
            className="py-xl"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          <FieldDescription>
            We care about your data in our{" "}
            <a
              href="#privacy"
              className="rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
            >
              privacy policy
            </a>
            .
          </FieldDescription>
        </Field>
        <Button type="submit" size="xl">
          Get started
        </Button>
      </form>
      <p role="status" className="text-sm text-secondary empty:hidden">
        {done ? "Thanks! We’ll be in touch shortly." : ""}
      </p>
    </div>
  )
}

/** Ba dòng check (Figma Check item text lg, màu success): biểu tượng tròn 32 (mobile 28) và chữ lg. */
function CheckItems({ className }: { className?: string }) {
  return (
    <ul
      className={cn("flex flex-col gap-2xl ps-md desktop:gap-3xl", className)}
    >
      {CHECKS.map((check) => (
        <li key={check} className="flex gap-xl">
          <span
            aria-hidden="true"
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success-secondary text-(--color-check-icon-fg-success) desktop:size-8"
          >
            <CheckIcon className="size-4.5" />
          </span>
          <span className="text-lg text-tertiary desktop:pt-xxs">{check}</span>
        </li>
      ))}
    </ul>
  )
}

function transform([, width, [a, c, tx, b, d, ty]]: CardPlacement) {
  const s = width / 316
  return `matrix(${a * s}, ${b * s}, ${c * s}, ${d * s}, ${tx}, ${ty})`
}

// Bóng mờ dưới chồng thẻ (Figma Shadow: khung 316 x 190 neutral-900, mờ 32): 09 dưới cả chồng, 08 dưới thẻ trên cùng.
const SHADOWS: Partial<
  Record<string, { at: number; look: string; card: CardPlacement }>
> = {
  "09d": {
    at: 0,
    look: "rounded-[17px] opacity-15 blur-[13.5px]",
    card: ["gray-dark", 375.345, [0.866, -0.866, 237, 0.5, 0.5, 272], ""],
  },
  "09m": {
    at: 0,
    look: "rounded-[17px] opacity-15 blur-[13.5px]",
    card: [
      "gray-dark",
      258.74,
      [0.866, -0.866, 151.693, 0.5, 0.5, 144.471],
      "",
    ],
  },
  "08d": {
    at: 24,
    look: "rounded-3xl opacity-25 blur-[16px]",
    card: [
      "transparent",
      316,
      [0.949, 0.707, 394.041, -0.316, 0.707, 230.566],
      "",
    ],
  },
  "08m": {
    at: 24,
    look: "rounded-3xl opacity-25 blur-[16px]",
    card: [
      "transparent",
      147.388,
      [0.949, 0.707, 96.706, -0.316, 0.707, 131.54],
      "",
    ],
  },
}

// Vầng sáng trắng (Figma Light accent, ảnh mờ trắng) của 05, 06, 07: vị trí và kích thước theo góc trên trái khung thẻ.
const ACCENTS: Partial<Record<string, string>> = {
  "05d": "top-[-320px] left-[457px] h-[720px] w-[1280px]",
  "05m": "top-[-2px] left-[-147px] h-[358px] w-[640px]",
  "06d": "top-[-216px] left-[465px] h-[720px] w-[1280px] opacity-50",
  "06m": "top-[-126px] left-[-35px] h-[358px] w-[640px] opacity-50",
  "07d": "top-[192px] left-[-596px] h-[720px] w-[1280px] opacity-50",
  "07m": "top-[90px] left-[-237px] h-[358px] w-[640px] opacity-50",
}

// Góc thẻ ở cỡ gốc 316 theo từng khung (Figma đặt riêng); khung không có tên ở đây giữ 16.
const RADIUS: Partial<Record<string, string>> = {
  "01d": "rounded-5xl",
  "02d": "rounded-4xl",
  "03d": "rounded-5xl",
  "05d": "rounded-5xl",
  "06d": "rounded-5xl",
  "08m": "rounded-md",
}

/**
 * Lớp thẻ của một breakpoint, đặt theo góc trên trái của khung Figma (rộng cố định, căn theo khung code). Khung ngoài theo chiều
 * trang, phần hình bên trong giữ chiều trái sang phải.
 */
function CardStage({
  layoutKey,
  className,
}: {
  layoutKey: string
  className?: string
}) {
  const cards = CARD_LAYOUTS[layoutKey] ?? []
  const shadow = SHADOWS[layoutKey]
  const accent = ACCENTS[layoutKey]
  const lift = layoutKey === "10d" || layoutKey.startsWith("11")
  return (
    <div className={cn("absolute top-0", className)}>
      <div dir="ltr" className="absolute inset-0">
        {accent ? (
          <div
            className={cn(
              "absolute bg-radial-[closest-side] from-(--color-white)/90 to-transparent",
              layoutKey.startsWith("05") && "dark:opacity-10",
              accent
            )}
          />
        ) : null}
        {cards.map((card, index) => (
          <React.Fragment key={index}>
            {shadow?.at === index ? (
              <span
                className={cn(
                  "absolute top-0 left-0 h-[190px] w-[316px] origin-[0_0] bg-(--color-neutral-900)",
                  shadow.look
                )}
                style={{ transform: transform(shadow.card) }}
              />
            ) : null}
            <CreditCard
              theme={card[0]}
              cardholder={card[3]}
              className={cn(
                "absolute top-0 left-0 origin-[0_0]",
                RADIUS[layoutKey],
                lift && "shadow-xs"
              )}
              style={{ transform: transform(card) }}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

/** Khung thẻ: lớp desktop rộng theo khung Figma, lớp mobile 393 căn giữa. */
function Media({ type }: { type: HeroCardMockupType }) {
  const n = type.slice(-2)
  const config = CONFIG[type]
  const desktopWidth =
    config.layout === "split"
      ? n === "09"
        ? "w-[604px]"
        : "w-[588px]"
      : config.layout === "half"
        ? "w-[720px]"
        : "w-[1240px]"
  const centerDesktop = config.layout === "center" || config.layout === "wide"
  // 10 và 11 ở mobile: thẻ nằm trong mặt nạ cao 358 nhô lên trên khung 38 (Figma Card mask).
  const maskMobile = n === "10" || n === "11"
  return (
    <div
      aria-hidden
      data-slot="hero-card-stage"
      className={cn(
        "relative w-full print:break-inside-avoid print:contain-size",
        // Thẻ nhô ra ngoài ô: trên giấy thêm viền trong suốt để phần nhô nằm cùng tờ với ô.
        "print:box-content print:border-y-[44px] print:border-transparent print:bg-clip-padding",
        config.height[1],
        config.height[0],
        config.box,
        (n === "01" || n === "03" || n === "08") && "overflow-hidden",
        n === "08" || n === "10" || n === "09"
          ? "desktop:rounded-2xl"
          : undefined,
        config.layout === "half" && "desktop:h-full desktop:print:border-y-0"
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 overflow-hidden desktop:hidden",
          maskMobile ? "-top-[38px] bottom-0" : "inset-y-0",
          !maskMobile && n !== "01" && n !== "03" && n !== "08"
            ? "overflow-visible"
            : undefined
        )}
      >
        <CardStage
          layoutKey={`${n}m`}
          className="left-1/2 h-full w-[393px] -translate-x-1/2"
        />
      </div>
      {n === "10" ? (
        <div className="absolute inset-x-0 -top-[128px] bottom-0 hidden overflow-hidden rounded-2xl desktop:block">
          <CardStage
            layoutKey="10d"
            className="top-[128px] left-1/2 w-[1240px] -translate-x-1/2"
          />
        </div>
      ) : (
        <CardStage
          layoutKey={`${n}d`}
          className={cn(
            "hidden h-full desktop:block",
            desktopWidth,
            centerDesktop ? "left-1/2 -translate-x-1/2" : "start-0"
          )}
        />
      )}
    </div>
  )
}

export function HeroCardMockup({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroCardMockupType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const config = CONFIG[type]
  const n = type.slice(-2)
  const onBrand = config.bg === "bg-brand-section"
  const center = config.layout === "center"
  const big = n === "05" || n === "06"
  const [descDesktop, descMobile] = config.description

  const descriptionClass = cn(
    "text-lg desktop:text-xl",
    onBrand ? "text-tertiary-on-brand" : "text-tertiary",
    center && "desktop:mx-auto desktop:max-w-[768px]",
    config.layout === "split" && "desktop:max-w-[480px]",
    n === "11" && "desktop:max-w-[448px]"
  )

  const text = (
    <div
      className={cn(
        "flex flex-col gap-5xl desktop:gap-7xl",
        center && "desktop:items-center desktop:text-center"
      )}
    >
      <div className="flex w-full flex-col gap-2xl desktop:gap-4xl">
        <div
          className={cn(
            "flex flex-col",
            config.subheading ? "gap-xl" : "gap-2xl",
            center && "desktop:items-center"
          )}
        >
          {config.badge ? (
            <>
              <BadgeGroup
                href={config.badge.href}
                type={config.badge.type}
                color={config.badge.color}
                label={config.badge.label}
                size="md"
                className="desktop:hidden"
              >
                {config.badge.message}
              </BadgeGroup>
              <BadgeGroup
                href={config.badge.href}
                type={config.badge.type}
                color={config.badge.color}
                label={config.badge.label}
                size="lg"
                className="hidden desktop:inline-flex"
              >
                {config.badge.message}
              </BadgeGroup>
            </>
          ) : null}
          {config.subheading ? (
            <p
              className={cn(
                "text-sm font-semibold desktop:text-md",
                onBrand ? "text-secondary-on-brand" : "text-brand-secondary"
              )}
            >
              Super. Simple. Banking.
            </p>
          ) : null}
          <h1
            id={headingId}
            className={cn(
              "w-full text-display-lg font-semibold",
              onBrand ? "text-primary-on-brand" : "text-primary",
              big ? "desktop:text-display-2xl" : "desktop:text-display-xl",
              big && "desktop:mx-auto desktop:max-w-[768px]"
            )}
          >
            {config.title}
          </h1>
        </div>
        {descDesktop === descMobile ? (
          <p className={descriptionClass}>{descDesktop}</p>
        ) : (
          <>
            <p className={cn(descriptionClass, "desktop:hidden")}>
              {descMobile}
            </p>
            <p className={cn(descriptionClass, "hidden desktop:block")}>
              {descDesktop}
            </p>
          </>
        )}
      </div>
      {n === "08" ? <CheckItems className="desktop:hidden" /> : null}
      {config.action === "email" ? (
        <EmailCapture />
      ) : (
        <Actions center={center} />
      )}
    </div>
  )

  if (config.layout === "half") {
    return (
      <section
        aria-labelledby={headingId}
        data-slot="hero-card-mockup"
        className={cn(
          "relative isolate overflow-hidden py-8xl desktop:grid desktop:min-h-[720px] desktop:grid-cols-2 desktop:py-0",
          config.bg,
          className
        )}
        {...props}
      >
        <BackgroundPattern
          pattern={config.pattern}
          className={onBrand ? "opacity-20" : undefined}
        />
        <div className="flex px-2xl tablet:px-3xl desktop:justify-end desktop:px-0 desktop:pt-[128px] desktop:pb-10xl">
          <div className="w-full min-w-0 desktop:w-[576px] desktop:px-3xl desktop:pe-[52px]">
            {text}
          </div>
        </div>
        <div className="mt-8xl desktop:mt-0">
          <Media type={type} />
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-card-mockup"
      className={cn(
        "relative isolate overflow-hidden pt-8xl",
        config.bg,
        n === "03" || n === "06" ? "pb-0" : "pb-8xl",
        center
          ? "desktop:pt-10xl desktop:pb-0"
          : config.layout === "split"
            ? "desktop:pt-8xl desktop:pb-10xl"
            : "desktop:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <BackgroundPattern
        pattern={config.pattern}
        className={onBrand ? "opacity-20" : undefined}
      />
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] flex-col gap-8xl desktop:px-3xl",
          config.layout === "split" && "desktop:flex-row desktop:items-center",
          config.layout === "split" &&
            (n === "09" ? "desktop:gap-5xl" : "desktop:gap-8xl"),
          n === "10" && "desktop:gap-10xl"
        )}
      >
        <div
          className={cn(
            "px-2xl tablet:px-3xl desktop:px-0",
            config.layout === "split" && "desktop:shrink-0",
            config.layout === "split" &&
              (n === "09" ? "desktop:w-[604px]" : "desktop:w-[588px]"),
            config.layout === "wide" &&
              "desktop:flex desktop:items-end desktop:justify-between"
          )}
        >
          <div
            className={cn(
              config.layout === "wide" && "desktop:w-[768px]",
              center && "mx-auto desktop:max-w-[1024px]"
            )}
          >
            {text}
          </div>
          {n === "08" ? (
            <CheckItems className="hidden ps-2xl pb-4xl desktop:flex" />
          ) : null}
        </div>
        <div
          className={cn(
            "desktop:flex-1",
            config.layout === "split" && "desktop:self-stretch"
          )}
        >
          <Media type={type} />
        </div>
      </div>
    </section>
  )
}
