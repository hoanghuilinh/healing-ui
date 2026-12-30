import * as React from "react"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { BackgroundPattern } from "@/registry/healing/blocks/hero-07/components/hero-pattern"

// Block hero-39, 40 (Figma Hero header section 1316:3622, type simple-text-01, 02, phần Section; thanh điều hướng là block
// navbar riêng). Chữ trái (tiêu đề 1024, mô tả 576), hai nút, cách 64 là ô ảnh 1240 x 516 (mobile 240).
// - 01: nền bg-secondary, họa tiết grid-md.
// - 02: nền bg-brand-section, chữ on-brand, nét gạch chân zigzag fg-brand-secondary dưới chữ "experiences", họa tiết grid-dot.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); thay bằng <img> khi có ảnh thật. Figma ghi mô tả bắt
// đầu bằng dấu gạch ngang dài: code bỏ dấu này.

export type HeroSimpleTextType = "simple-text-01" | "simple-text-02"

/** Nét gạch chân zigzag (Figma Underline: nét 16, mobile 12), co theo bề rộng chữ. */
function Underline() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 334 8"
      preserveAspectRatio="none"
      fill="none"
      className="absolute start-0 top-[34px] -z-10 h-2 w-full overflow-visible stroke-[12px] desktop:top-[56px] desktop:stroke-[16px]"
    >
      <path
        d="M0 0H252.84L72.59 8H334"
        stroke="var(--color-fg-brand-secondary)"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function HeroSimpleText({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroSimpleTextType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const onBrand = type === "simple-text-02"

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-simple-text"
      className={cn(
        "relative isolate overflow-hidden py-8xl desktop:py-10xl",
        onBrand ? "bg-brand-section" : "bg-secondary",
        className
      )}
      {...props}
    >
      <BackgroundPattern
        pattern={onBrand ? "grid-dot" : "grid-md"}
        className={onBrand ? "opacity-20" : undefined}
      />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl">
        <div className="flex flex-col gap-5xl desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:max-w-[1024px] desktop:gap-4xl">
            <h1
              id={headingId}
              className={cn(
                "text-display-lg font-medium desktop:text-display-xl",
                onBrand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              We design{" "}
              {onBrand ? (
                <>
                  digital{" "}
                  <span className="relative inline-block">
                    experiences
                    <Underline />
                  </span>
                </>
              ) : (
                <span className="underline decoration-[0.067em] underline-offset-[0.2em]">
                  digital experiences
                </span>
              )}{" "}
              that create more happy in the world
            </h1>
            <p
              className={cn(
                "text-lg desktop:max-w-[576px] desktop:text-xl",
                onBrand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              We’re a full-service design and development agency who specialize
              in simple, useful and beautiful solutions.
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
            <Button
              size="xl"
              hierarchy="secondary"
              iconLeading={<CirclePlayIcon />}
              render={<a href="#showreel" />}
            >
              Showreel
            </Button>
            <Button size="xl" render={<a href="#contact" />}>
              Get in touch
            </Button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="h-[240px] w-full bg-tertiary desktop:h-[516px]"
        />
      </div>
    </section>
  )
}
