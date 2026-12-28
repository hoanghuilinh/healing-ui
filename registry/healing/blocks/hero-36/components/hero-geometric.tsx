import * as React from "react"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import {
  BackgroundPattern,
  type HeroPattern,
} from "@/registry/healing/blocks/hero-07/components/hero-pattern"
import {
  SHAPES_01_DESKTOP,
  SHAPES_01_MOBILE,
  SHAPES_03_DESKTOP,
  SHAPES_03_MOBILE,
  SHAPES_04_DESKTOP,
  SHAPE_SIZES,
} from "./geometric-shapes"

// Block hero-36, 37, 38 (Figma Hero header section 1316:3622, type geometric-shapes-01, 03, 04, phần Section; thanh điều
// hướng là block navbar riêng). Hình là mảng khối hình học (geometric-shapes.tsx) gắn biến màu brand.
// - 01: chữ trái 604 căn giữa dọc, khối 592 x 740 bên phải (đệm trên 64, dưới 96).
// - 03: hai nửa 720, chữ trái có badge-modern, khối 720 x 720 bên phải.
// - 04: chữ căn giữa có pill-color, khối 1216 x 304 bên dưới (đệm 96).
// Dưới 1024: chữ căn trái, đệm 64, lề 16, khối 361 x 342 rộng đầy (tối đa 560). Figma ghi supporting text bắt đầu bằng dấu
// gạch ngang dài: code bỏ dấu này.

export type HeroGeometricType =
  "geometric-shapes-01" | "geometric-shapes-03" | "geometric-shapes-04"

const CONFIG: Record<
  HeroGeometricType,
  {
    layout: "split" | "half" | "center"
    badge?: "badge-modern" | "pill-color"
    pattern: HeroPattern
  }
> = {
  "geometric-shapes-01": { layout: "split", pattern: "grid-md" },
  "geometric-shapes-03": {
    layout: "half",
    badge: "badge-modern",
    pattern: "grid-sm",
  },
  "geometric-shapes-04": {
    layout: "center",
    badge: "pill-color",
    pattern: "grid-dot",
  },
}

function Shapes({
  shapes,
  size,
  className,
}: {
  shapes: React.ReactNode
  size: readonly [number, number]
  className?: string
}) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      fill="none"
      className={cn("block h-auto rtl:-scale-x-100", className)}
    >
      {shapes}
    </svg>
  )
}

export function HeroGeometric({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroGeometricType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const config = CONFIG[type]
  const center = config.layout === "center"
  const n = type.slice(-2)

  const text = (
    <div
      className={cn(
        "flex flex-col gap-5xl desktop:gap-7xl",
        center && "desktop:items-center desktop:text-center"
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col gap-2xl desktop:gap-4xl",
          center && "desktop:items-center"
        )}
      >
        <div
          className={cn(
            "flex w-full flex-col gap-2xl",
            center && "desktop:items-center"
          )}
        >
          {config.badge ? (
            <>
              <BadgeGroup
                href="#careers"
                type={config.badge}
                color="brand"
                label="We’re hiring!"
                size="md"
                className="desktop:hidden"
              >
                Join our design team
              </BadgeGroup>
              <BadgeGroup
                href="#careers"
                type={config.badge}
                color="brand"
                label="We’re hiring!"
                size="lg"
                className="hidden desktop:inline-flex"
              >
                Join our design team
              </BadgeGroup>
            </>
          ) : null}
          <h1
            id={headingId}
            className="w-full text-display-lg font-semibold text-primary desktop:text-display-xl"
          >
            Creating stylish, functional and memorable spaces
          </h1>
        </div>
        <p className="text-lg text-tertiary desktop:max-w-[448px] desktop:text-xl">
          We’re a full-service interior design studio who specialize in simple
          and timeless spaces.
        </p>
      </div>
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
          render={<a href="#showreel" />}
        >
          Showreel
        </Button>
        <Button size="xl" render={<a href="#contact" />}>
          Chat to us
        </Button>
      </div>
    </div>
  )

  const mobileShapes = (
    <div className="px-2xl tablet:px-3xl desktop:hidden">
      <Shapes
        shapes={n === "01" ? SHAPES_01_MOBILE : SHAPES_03_MOBILE}
        size={SHAPE_SIZES["01m"]}
        className="w-full max-w-[560px]"
      />
    </div>
  )

  if (config.layout === "half") {
    return (
      <section
        aria-labelledby={headingId}
        data-slot="hero-geometric"
        className={cn(
          "relative isolate flex flex-col gap-8xl overflow-hidden bg-primary py-8xl desktop:grid desktop:min-h-[720px] desktop:grid-cols-2 desktop:gap-0 desktop:py-0 print:overflow-clip",
          className
        )}
        {...props}
      >
        <BackgroundPattern pattern={config.pattern} />
        <div className="flex px-2xl tablet:px-3xl desktop:items-center desktop:justify-end desktop:px-0 desktop:py-10xl">
          <div className="w-full min-w-0 desktop:w-[576px] desktop:px-3xl desktop:pe-[52px]">
            {text}
          </div>
        </div>
        {mobileShapes}
        <Shapes
          shapes={SHAPES_03_DESKTOP}
          size={SHAPE_SIZES["03d"]}
          className="hidden w-[720px] desktop:block"
        />
      </section>
    )
  }

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-geometric"
      className={cn(
        "relative isolate overflow-hidden bg-primary py-8xl",
        center ? "desktop:py-10xl" : "desktop:pt-8xl desktop:pb-10xl",
        className
      )}
      {...props}
    >
      <BackgroundPattern pattern={config.pattern} />
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] flex-col gap-8xl desktop:px-3xl",
          !center && "desktop:flex-row desktop:items-center desktop:gap-5xl"
        )}
      >
        <div
          className={cn(
            "px-2xl tablet:px-3xl desktop:px-0",
            center
              ? "desktop:mx-auto desktop:w-full desktop:max-w-[1024px]"
              : "desktop:w-[604px] desktop:shrink-0"
          )}
        >
          {text}
        </div>
        {mobileShapes}
        {center ? (
          <Shapes
            shapes={SHAPES_04_DESKTOP}
            size={SHAPE_SIZES["04d"]}
            className="mx-auto hidden w-[1216px] desktop:block"
          />
        ) : (
          <div className="hidden desktop:block desktop:flex-1">
            <Shapes
              shapes={SHAPES_01_DESKTOP}
              size={SHAPE_SIZES["01d"]}
              className="w-[592px]"
            />
          </div>
        )}
      </div>
    </section>
  )
}
