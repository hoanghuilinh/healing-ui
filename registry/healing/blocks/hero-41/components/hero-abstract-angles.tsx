import * as React from "react"
import { CirclePlayIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import { VideoPlayer } from "@/registry/healing/ui/video-player"
import { LaptopMockup } from "@/registry/healing/blocks/hero-07/components/laptop-mockup"
import { ScreenPlain } from "@/registry/healing/blocks/hero-07/components/screen-mockup"

// Block hero-41 đến 44 (Figma Hero header section 1316:3622, type abstract-angles-01 đến 04, phần Header section; thanh điều
// hướng là block navbar riêng). Phần trên nền utility-brand-50-alt: badge pill-color, tiêu đề text-brand-primary, mô tả
// text-brand-secondary, hai nút, căn giữa (mobile căn trái), đệm trên 96 (mobile 64). Mép dưới là hình góc cạnh (Figma Background
// pattern cao 64, không cắt): nền chéo cùng màu và 5 dải xiên utility-brand-100, 200, 400-alt tràn xuống phần dưới, nằm sau hình.
// Phần dưới nền bg-primary, đệm dưới 96 (mobile 64):
// - 01, 02: video 960 x 540 (VideoPlayer lg, mobile sm rộng đầy 16:9). Figma 01 vẽ trạng thái đang phát, 02 đang dừng; code là
//   cùng một trình phát nên hai block chỉ khác trạng thái ban đầu của ảnh Figma.
// - 03: màn hình phẳng 1024 x 682 (ScreenPlain), mobile 342 x 228.
// - 04: laptop 1024 (LaptopMockup), cắt còn 416 sát đáy, mobile 342.
// Tiêu đề desktop ngắt dòng sau "teams." như Figma (U+2028). Figma badge còn chữ mẫu "Label": code ghi "What’s new?" như FB-125 (FB-127).

export type HeroAbstractAnglesType =
  | "abstract-angles-01"
  | "abstract-angles-02"
  | "abstract-angles-03"
  | "abstract-angles-04"

const BAND = "M0 58.35L466.67 0V71.11L0 129.46Z"
const BAND_WIDE = "M0 85.34L680 0V71.11L0 156.45Z"
const BAND_SM = "M0 28.46L227.64 0V34.69L0 63.15Z"
const BAND_SM_WIDE = "M0 41.63L331.71 0V34.69L0 76.32Z"

/** Mép dưới góc cạnh của phần trên (Figma Background pattern), vẽ theo toạ độ khung 64 của Figma. */
function AngledEdge() {
  const fill = (n: number) => `var(--color-utility-brand-${n}-alt)`
  return (
    <div aria-hidden className="relative h-16">
      <svg
        viewBox="-480 0 2400 430"
        fill="none"
        className="absolute top-0 left-1/2 hidden w-[2400px] -translate-x-1/2 desktop:block"
      >
        <path d="M-480 0H1920V87.56L-480 387.56Z" fill={fill(50)} />
        <path d={BAND} fill={fill(100)} transform="translate(1320 104)" />
        <path d={BAND_WIDE} fill={fill(200)} transform="translate(840 66)" />
        <path d={BAND} fill={fill(400)} transform="translate(1018 0)" />
        <path d={BAND} fill={fill(100)} transform="translate(-80 208)" />
        <path d={BAND} fill={fill(400)} transform="translate(-249 300)" />
      </svg>
      <svg
        viewBox="-405 0 1171 300"
        fill="none"
        className="absolute top-0 left-[calc(50%-601.5px)] w-[1171px] desktop:hidden"
      >
        <path d="M-405 0H765.73V146.71L-405 293.05Z" fill={fill(50)} />
        <path d={BAND_SM} fill={fill(100)} transform="translate(397 164)" />
        <path
          d={BAND_SM_WIDE}
          fill={fill(200)}
          transform="translate(246 135)"
        />
        <path d={BAND_SM} fill={fill(400)} transform="translate(332 103)" />
        <path d={BAND_SM} fill={fill(100)} transform="translate(-99 192)" />
        <path d={BAND_SM} fill={fill(400)} transform="translate(-182 236)" />
      </svg>
    </div>
  )
}

function Media({ type }: { type: HeroAbstractAnglesType }) {
  if (type === "abstract-angles-03") {
    return (
      <div className="flex justify-center desktop:h-[682px]">
        <ScreenPlain className="w-[342px] [--mockup-scale:calc(342/1200)] desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/1200)]" />
      </div>
    )
  }
  if (type === "abstract-angles-04") {
    return (
      <div className="flex h-[202px] items-start justify-center overflow-hidden desktop:h-[416px]">
        <LaptopMockup className="w-[342px] [--mockup-scale:calc(342/768)] desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/768)]" />
      </div>
    )
  }
  const label = "Team engagement dashboard overview, video"
  return (
    <>
      <VideoPlayer
        size="sm"
        label={label}
        src="/examples/sample-video.webm"
        poster="/examples/sample-video-poster.jpg"
        preload="metadata"
        className="max-w-[none] desktop:hidden"
      />
      <VideoPlayer
        size="lg"
        label={label}
        src="/examples/sample-video.webm"
        poster="/examples/sample-video-poster.jpg"
        preload="metadata"
        className="mx-auto hidden max-w-[960px] desktop:block"
      />
    </>
  )
}

export function HeroAbstractAngles({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroAbstractAnglesType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const laptop = type === "abstract-angles-04"

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-abstract-angles"
      className={cn("relative isolate overflow-hidden bg-primary", className)}
      {...props}
    >
      <div className="bg-utility-brand-50-alt pt-8xl desktop:pt-10xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5xl px-2xl tablet:px-3xl desktop:items-center desktop:gap-7xl desktop:text-center">
          <div className="flex w-full flex-col gap-2xl desktop:max-w-[1024px] desktop:items-center desktop:gap-4xl">
            <div className="flex w-full flex-col gap-2xl desktop:items-center">
              <BadgeGroup
                href="#dashboard"
                type="pill-color"
                color="brand"
                label="What’s new?"
                size="md"
                className="desktop:hidden"
              >
                Check out the team dashboard
              </BadgeGroup>
              <BadgeGroup
                href="#dashboard"
                type="pill-color"
                color="brand"
                label="What’s new?"
                size="lg"
                className="hidden desktop:inline-flex"
              >
                Check out the team dashboard
              </BadgeGroup>
              <h1
                id={headingId}
                className="w-full text-display-lg font-semibold text-brand-primary desktop:text-display-xl"
              >
                High-performing remote teams.{" "}
                <br className="hidden desktop:inline" />
                The future of work.
              </h1>
            </div>
            <p className="text-lg text-brand-secondary desktop:max-w-[768px] desktop:text-xl">
              Powerful, self-serve team engagement tools and analytics.
              Supercharge your managers &amp; keep employees engaged from
              anywhere.
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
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
        </div>
        <AngledEdge />
      </div>
      <div
        className={cn(
          "relative mx-auto max-w-[1280px] px-2xl pb-8xl tablet:px-3xl",
          laptop ? "desktop:pb-0" : "desktop:pb-10xl"
        )}
      >
        <Media type={type} />
      </div>
    </section>
  )
}
