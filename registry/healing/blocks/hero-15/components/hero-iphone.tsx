"use client"

import * as React from "react"
import { CirclePlayIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Label } from "@/registry/healing/ui/label"
import { Rating } from "@/registry/healing/ui/rating"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { SocialLogo } from "@/registry/healing/ui/social-button"

import {
  BackgroundPattern,
  type HeroPattern,
} from "@/registry/healing/blocks/hero-07/components/hero-pattern"
import { MockupDashboard } from "@/registry/healing/blocks/hero-07/components/mockup-dashboard"
import { PhoneScreen } from "@/registry/healing/blocks/hero-07/components/phone-screen"
import {
  ScreenMockup,
  ScreenPlain,
} from "@/registry/healing/blocks/hero-07/components/screen-mockup"

import { IphoneMockup } from "./iphone-mockup"
import { NotificationQueue } from "./notification-queue"

// Block hero-15 đến 18 (Figma Hero header section 1316:3622, type iphone-mockup-01 đến 04, phần Section; thanh điều hướng là
// block navbar riêng). Khung 1280 lề 20, chữ trái căn giữa dọc, hình phải:
// - 01: Badge group, hai nút tải ứng dụng; iPhone 314 trên vệt nền bo tròn (Blob). Chữ 664, cách hình 64, đệm 96.
// - 02: hai nút tải ứng dụng; màn hình phẳng 768 tràn phải, iPhone 244 đè mép trái. Chữ 588, cách 64, đệm 96.
// - 03: ô số điện thoại (chọn mã nước) và nút Text me a link; khung màn hình 1024 và khung điện thoại 293 tràn xuống đáy.
//   Chữ 604, cách 32, đệm trên 64 dưới 96.
// - 04: hai nút và đánh giá; khối nền bo trên 320 dưới 24, iPhone cắt ở 560, chồng thông báo đè mép trái. Chữ 696, cách 32.
// Dưới 1024: chữ trái, đệm trên 64, lề 16, hình bên dưới cách 64 trong khung tràn ngang cao 360 (04: 416), không đệm dưới.
// Màn hình iPhone và khung màn hình là dashboard mẫu dựng bằng HTML; thay bằng ảnh thật khi dùng.

export type HeroIphoneType =
  | "iphone-mockup-01"
  | "iphone-mockup-02"
  | "iphone-mockup-03"
  | "iphone-mockup-04"

const CREATORS =
  "Designed by creators, for creators. Healing UI gives you the guidance, data and innovation you need to sell more and growth your digital business."

const CONFIG: Record<
  HeroIphoneType,
  { title: string; description: string; pattern: HeroPattern }
> = {
  "iphone-mockup-01": {
    title: "Portfolio performance tracking made easy",
    description:
      "Designed by marketers. Healing UI gives you the guidance, data and innovation you need to become a better marketer.",
    pattern: "grid-md",
  },
  "iphone-mockup-02": {
    title: "#1 paid ads tracking app for marketers",
    description:
      "Designed by marketers, for marketers. Healing UI gives you the guidance, data and innovation you need to become a better marketer.",
    pattern: "grid-dot",
  },
  "iphone-mockup-03": {
    title: "Banking, but for digital creators",
    description: CREATORS,
    pattern: "grid-sm",
  },
  "iphone-mockup-04": {
    title: "Growth performance tracking made easy",
    description: CREATORS,
    pattern: "grid-dot",
  },
}

const STORES = [
  {
    logo: "apple",
    small: "Download on the",
    big: "App Store",
    href: "#app-store",
    width: "w-[132px]",
  },
  {
    logo: "google",
    small: "Get it on",
    big: "Google Play",
    href: "#google-play",
    width: "w-[149px]",
  },
] as const

/** Hai nút tải ứng dụng (Figma Mobile app store badge size lg, cao 44) cách 12. */
function StoreBadges() {
  return (
    <div className="flex gap-xl">
      {STORES.map((store) => (
        <a
          key={store.big}
          href={store.href}
          className={cn(
            "flex h-11 items-center gap-sm rounded-md bg-(--color-black) px-lg text-fg-white shadow-[inset_0_0_0_1px_var(--color-fg-quaternary)] outline-none focus-visible:shadow-focus-ring",
            store.width
          )}
        >
          <SocialLogo
            social={store.logo}
            variant={store.logo === "apple" ? "mono" : "color"}
            className="size-6 shrink-0"
          />
          <span className="flex flex-col whitespace-nowrap">
            <span className="text-[8px] leading-[10px] uppercase">
              {store.small}
            </span>
            <span className="text-[15px] leading-[18px] font-semibold tracking-tight">
              {store.big}
            </span>
          </span>
        </a>
      ))}
    </div>
  )
}

/** Hai nút xl cách 12; dưới tablet xếp dọc rộng đầy, Sign up lên trên. */
function Actions() {
  return (
    <div className="flex flex-col-reverse gap-xl tablet:flex-row">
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

const PEOPLE = ["O", "P", "L", "D", "M"]

/** Năm ảnh đại diện 40 chồng nhau, 5 sao, 5.0, from 200+ reviews (cách 16). */
function Reviews() {
  return (
    <div className="flex items-center gap-2xl">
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
          <span className="text-md font-semibold text-primary">5.0</span>
        </div>
        <p className="text-md font-medium text-tertiary">from 200+ reviews</p>
      </div>
    </div>
  )
}

const COUNTRIES = [
  { value: "US", label: "US", code: "+1" },
  { value: "VN", label: "VN", code: "+84" },
  { value: "GB", label: "GB", code: "+44" },
  { value: "SG", label: "SG", code: "+65" },
]

/** Ô số điện thoại lg có chọn mã nước (Figma Input leading-dropdown) và nút xl Text me a link, rộng 448 (mobile xếp dọc). */
function PhoneCapture() {
  const id = React.useId()
  const [country, setCountry] = React.useState("US")
  const [done, setDone] = React.useState(false)
  const code = COUNTRIES.find((c) => c.value === country)?.code
  return (
    <div className="flex flex-col gap-md">
      <form
        className="flex w-full flex-col gap-2xl tablet:max-w-[448px] tablet:flex-row tablet:items-start"
        onSubmit={(event) => {
          event.preventDefault()
          setDone(true)
        }}
      >
        {/* Không bọc Field: Field gắn cùng id cho mọi ô bên trong (Select và ô số), nên dùng Label htmlFor như contact-10. */}
        <div className="flex min-w-0 flex-1 flex-col gap-sm">
          <Label htmlFor={`${id}-phone`} className="sr-only">
            Phone number
          </Label>
          <InputGroup size="lg">
            <InputGroupAddon>
              <Select
                size="lg"
                items={COUNTRIES}
                value={country}
                onValueChange={(value) => value && setCountry(value)}
              >
                <SelectTrigger aria-label="Country code">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="w-48">
                  {COUNTRIES.map((c) => (
                    <SelectItem
                      key={c.value}
                      value={c.value}
                      description={c.code}
                    >
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InputGroupAddon>
            <InputGroupInput
              id={`${id}-phone`}
              name="phone"
              type="tel"
              className="desktop:py-xl"
              autoComplete="tel-national"
              placeholder={`${code} (555) 000-0000`}
              aria-describedby={`${id}-hint`}
              required
            />
          </InputGroup>
          <p id={`${id}-hint`} className="text-sm text-tertiary">
            We care about your data in our{" "}
            <a
              href="#privacy"
              className="rounded-xs underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
            >
              privacy policy
            </a>
            .
          </p>
        </div>
        <Button type="submit" size="xl">
          Text me a link
        </Button>
      </form>
      <p role="status" className="text-sm text-secondary empty:hidden">
        {done ? "Thanks! We’ve sent you a download link." : ""}
      </p>
    </div>
  )
}

/** Vệt nền bo tròn sau iPhone (Figma Blob), màu bg-secondary. */
function Blob({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 532 480"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute", className)}
    >
      <path
        d="M182.034 461.691C74.9901 428.768 1.32278 329.846 0.0121784 217.408C-1.15817 117.003 82.1936 43.2414 176.777 10.7273C260.07 -17.9056 346.327 12.9156 406.143 77.7959C484.913 163.236 571.343 274.645 512.702 375.097C449.003 484.212 302.448 498.727 182.034 461.691Z"
        fill="var(--color-bg-secondary)"
      />
    </svg>
  )
}

function Phone({ className }: { className?: string }) {
  return (
    <IphoneMockup className={className}>
      <MockupDashboard />
    </IphoneMockup>
  )
}

/** Hình bên phải (desktop) hoặc bên dưới chữ (mobile, khung tràn ngang, cắt phần thừa). */
function Media({ type }: { type: HeroIphoneType }) {
  switch (type) {
    case "iphone-mockup-01":
      return (
        <div className="relative -mx-2xl h-[360px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[640px] desktop:w-[512px] desktop:shrink-0 desktop:overflow-visible">
          <Blob className="top-[94px] left-[calc(50%-220px)] h-[380px] w-[440px] desktop:top-[80px] desktop:-left-[10px] desktop:h-[480px] desktop:w-[532px]" />
          <Phone className="absolute top-px left-1/2 -translate-x-1/2 desktop:top-0 desktop:left-[99px] desktop:translate-x-0" />
        </div>
      )
    case "iphone-mockup-02":
      return (
        <div className="relative -mx-2xl h-[360px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[568px] desktop:w-[588px] desktop:shrink-0 desktop:overflow-visible">
          <Blob className="top-[94px] left-[calc(50%-210px)] h-[380px] w-[420px] desktop:hidden" />
          <ScreenPlain className="absolute top-0 left-[96px] hidden w-[768px] [--mockup-scale:0.64] desktop:block" />
          <Phone className="absolute top-px left-1/2 -translate-x-1/2 desktop:top-[72px] desktop:left-0 desktop:w-[244px] desktop:translate-x-0" />
        </div>
      )
    case "iphone-mockup-03":
      return (
        <div className="relative -mx-2xl h-[360px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[512px] desktop:w-[604px] desktop:shrink-0 desktop:overflow-visible">
          <ScreenMockup className="absolute top-0 left-[64px] hidden w-[1024px] [--mockup-scale:calc(1024/1216)] desktop:block" />
          <PhoneScreen className="absolute top-px left-1/2 -translate-x-1/2 desktop:top-[104px] desktop:left-0 desktop:translate-x-0" />
        </div>
      )
    default:
      return (
        <div className="relative -mx-2xl h-[416px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[640px] desktop:w-[512px] desktop:shrink-0 desktop:overflow-visible">
          <div
            aria-hidden
            className="absolute top-[80px] left-[calc(50%-249px)] h-[376px] w-[498px] rounded-t-[320px] bg-tertiary desktop:inset-0 desktop:h-auto desktop:w-auto desktop:rounded-b-[24px]"
          />
          <div className="absolute top-0 left-1/2 h-[480px] w-[393px] -translate-x-1/2 overflow-hidden desktop:top-[80px] desktop:left-[98px] desktop:h-[560px] desktop:w-[316px] desktop:translate-x-0">
            <Phone className="absolute top-0 left-1/2 -translate-x-1/2 desktop:left-px desktop:translate-x-0" />
          </div>
          <NotificationQueue className="absolute top-[328px] -left-[96px] hidden desktop:flex" />
        </div>
      )
  }
}

export function HeroIphone({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroIphoneType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const config = CONFIG[type]
  const wideGap = type === "iphone-mockup-01" || type === "iphone-mockup-02"

  const heading = (
    <h1
      id={headingId}
      className="text-display-lg font-semibold text-primary desktop:text-display-xl"
    >
      {config.title}
    </h1>
  )

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-iphone"
      className={cn("relative isolate overflow-hidden bg-primary", className)}
      {...props}
    >
      <BackgroundPattern pattern={config.pattern} />
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] flex-col gap-8xl px-2xl pt-8xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:pb-10xl",
          wideGap ? "desktop:gap-8xl desktop:pt-10xl" : "desktop:gap-5xl"
        )}
      >
        <div
          className={cn(
            "relative z-10 flex min-w-0 flex-col gap-5xl desktop:flex-1 desktop:gap-7xl",
            {
              "iphone-mockup-01": "desktop:max-w-[664px]",
              "iphone-mockup-02": "desktop:max-w-[588px]",
              "iphone-mockup-03": "desktop:max-w-[604px]",
              "iphone-mockup-04": "desktop:max-w-[696px]",
            }[type]
          )}
        >
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            {type === "iphone-mockup-01" ? (
              <div className="flex flex-col items-start gap-2xl">
                <BadgeGroup
                  href="#coaching"
                  type="badge-modern"
                  color="brand"
                  size="md"
                  label="New feature"
                  className="desktop:hidden"
                >
                  Personalized coaching in-app
                </BadgeGroup>
                <BadgeGroup
                  href="#coaching"
                  type="badge-modern"
                  color="brand"
                  size="lg"
                  label="New feature"
                  className="hidden desktop:inline-flex"
                >
                  Personalized coaching in-app
                </BadgeGroup>
                {heading}
              </div>
            ) : (
              heading
            )}
            <p
              className={cn(
                "text-lg text-tertiary desktop:text-xl",
                {
                  "iphone-mockup-01": "",
                  "iphone-mockup-02": "desktop:max-w-[480px]",
                  "iphone-mockup-03": "desktop:max-w-[448px]",
                  "iphone-mockup-04": "desktop:max-w-[480px]",
                }[type]
              )}
            >
              {config.description}
            </p>
          </div>
          {type === "iphone-mockup-01" || type === "iphone-mockup-02" ? (
            <StoreBadges />
          ) : null}
          {type === "iphone-mockup-03" ? <PhoneCapture /> : null}
          {type === "iphone-mockup-04" ? (
            <div className="flex flex-col gap-5xl desktop:gap-7xl">
              <Actions />
              <Reviews />
            </div>
          ) : null}
        </div>
        <Media type={type} />
      </div>
    </section>
  )
}
