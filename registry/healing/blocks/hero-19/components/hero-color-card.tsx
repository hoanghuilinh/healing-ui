"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

import { ScreenPlain } from "@/registry/healing/blocks/hero-07/components/screen-mockup"

import { ChartCard, GaugeCard } from "./chart-card"
import { LinePattern } from "./line-pattern"

// Block hero-19 đến 22 (Figma Hero header section 1316:3622, type color-card-01 đến 04, phần Section; thanh điều hướng là
// block navbar riêng). Thẻ màu brand (bg-brand-section, bo 24, đệm trên 32 dưới 96 quanh thẻ) chứa tiêu đề Display 2xl hai màu
// ("Smarter." màu text-secondary-on-brand), mô tả và ô email:
// - 01, 03: chữ căn giữa 768 (đệm thẻ 96 trên, 192 dưới), hình bên dưới đè lên đáy thẻ 96: 01 thẻ biểu đồ 800 và đồng hồ
//   tròn 272, 03 màn hình phẳng 768. Hai họa tiết đường kẻ hai bên. 01 nền trang bg-primary, 03 bg-secondary.
// - 02, 04: thẻ cao 640 chia đôi, chữ trái (02 rộng 540, 04 rộng 488), hình phải tràn và bị thẻ cắt: 02 biểu đồ và đồng hồ,
//   04 màn hình phẳng. 02 nền trang bg-primary, 04 bg-secondary.
// Dưới 1024: thẻ tràn ngang không bo, chữ căn giữa (đệm 64 trên, 96 dưới), hình bên dưới đè lên đáy thẻ 32 (biểu đồ 341,
// đồng hồ 192 tràn phải; màn hình phẳng 342), đệm dưới 64.

export type HeroColorCardType =
  "color-card-01" | "color-card-02" | "color-card-03" | "color-card-04"

const LONG =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups."
const SHORT =
  "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more."

/** Ô email lg (cao 48) và nút xl Get started cách 16, rộng 448; dưới tablet xếp dọc, nút rộng đầy. Chữ gợi ý màu on-brand. */
function EmailCapture({ centered }: { centered: boolean }) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-md",
        centered ? "items-center" : "items-center desktop:items-start"
      )}
    >
      <form
        className="flex w-full flex-col gap-2xl text-start tablet:max-w-[448px] tablet:flex-row tablet:items-start print:break-inside-avoid"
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
          <FieldDescription className="text-tertiary-on-brand">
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
      <p role="status" className="text-sm text-primary-on-brand empty:hidden">
        {done ? "Thanks! We’ll be in touch shortly." : ""}
      </p>
    </div>
  )
}

/** Biểu đồ và đồng hồ tròn (01 bên dưới thẻ, 02 bên phải thẻ ở desktop). */
function Charts({ split }: { split?: boolean }) {
  if (split) {
    return (
      <div className="relative h-[508px] w-[864px] print:break-inside-avoid">
        <ChartCard className="absolute start-[64px] top-0 h-[460px] w-[800px]" />
        <GaugeCard className="absolute start-[8px] top-[228px] size-[272px]" />
      </div>
    )
  }
  return (
    <div className="relative h-[272px] w-[341px] tablet:h-[432px] tablet:w-[640px] desktop:h-[492px] desktop:w-[800px] print:break-inside-avoid max-tablet:print:box-content max-tablet:print:border-b-[40px] max-tablet:print:border-transparent">
      <ChartCard className="absolute inset-x-0 top-0 h-[272px] tablet:h-[400px] desktop:h-[460px]" />
      <GaugeCard className="absolute start-[213px] top-[120px] size-[192px] tablet:start-[488px] tablet:top-[240px] desktop:start-[624px] desktop:top-[220px] desktop:size-[272px]" />
    </div>
  )
}

/** Màn hình nằm trên thẻ màu brand nên viền máy màu trắng mờ; bản nằm bên phải thẻ (split) không có bóng. */
function Plain({ split }: { split?: boolean }) {
  return (
    <ScreenPlain
      shadow={!split}
      className="[--mockup-bezel-color:var(--color-alpha-white-50)]"
    />
  )
}

export function HeroColorCard({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroColorCardType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const centered = type === "color-card-01" || type === "color-card-03"
  const charts = type === "color-card-01" || type === "color-card-02"

  const text = (
    <div
      className={cn(
        "flex flex-col items-center gap-6xl text-center desktop:gap-7xl",
        !centered && "desktop:items-start desktop:text-start"
      )}
    >
      <div className="flex flex-col gap-2xl desktop:gap-4xl">
        <h1
          id={headingId}
          className="text-display-lg font-semibold text-primary-on-brand desktop:text-display-2xl"
        >
          Grow your users.{" "}
          <span className="text-secondary-on-brand">Smarter.</span>
        </h1>
        <p
          className={cn(
            "text-lg text-tertiary-on-brand desktop:text-xl",
            !centered && "desktop:max-w-[480px]"
          )}
        >
          {type === "color-card-01" ? LONG : SHORT}
        </p>
      </div>
      <EmailCapture centered={centered} />
    </div>
  )

  // Hình bên dưới thẻ: mọi type ở mobile, 01 và 03 ở desktop.
  const below = (
    <div
      className={cn(
        "relative z-10 -mt-5xl flex justify-center px-2xl tablet:px-3xl desktop:-mt-10xl desktop:px-0",
        !centered && "desktop:hidden"
      )}
    >
      {charts ? <Charts /> : <Plain />}
    </div>
  )

  return (
    <section
      aria-labelledby={headingId}
      data-slot="hero-color-card"
      className={cn(
        "relative isolate overflow-hidden pb-8xl desktop:pb-10xl",
        type === "color-card-01" || type === "color-card-02"
          ? "bg-primary"
          : "bg-secondary",
        className
      )}
      {...props}
    >
      <div className="relative mx-auto max-w-[1280px] desktop:px-3xl desktop:pt-5xl">
        {centered ? (
          <>
            <LinePattern className="absolute -start-[190px] top-[426px] hidden text-fg-brand-secondary opacity-30 desktop:block rtl:-scale-x-100" />
            <LinePattern className="absolute -end-[44px] top-[754px] hidden text-fg-brand-secondary opacity-30 desktop:block rtl:-scale-x-100" />
          </>
        ) : null}
        <div
          className={cn(
            "relative overflow-hidden bg-brand-section px-2xl pt-8xl pb-10xl tablet:px-3xl desktop:rounded-4xl desktop:forced-colors:border",
            centered
              ? "desktop:px-5xl desktop:pt-10xl desktop:pb-[192px]"
              : "desktop:flex desktop:min-h-[640px] desktop:items-center desktop:px-5xl desktop:py-0",
            type === "color-card-02" && "desktop:gap-5xl",
            type === "color-card-04" && "desktop:gap-8xl"
          )}
        >
          <div
            className={cn(
              centered
                ? "mx-auto desktop:max-w-[768px]"
                : "desktop:shrink-0 desktop:py-5xl desktop:ps-5xl",
              type === "color-card-02" && "desktop:w-[572px]",
              type === "color-card-04" && "desktop:w-[520px]"
            )}
          >
            {text}
          </div>
          {!centered ? (
            <div className="relative hidden flex-1 self-stretch desktop:block">
              <div
                className={cn(
                  "absolute start-0",
                  charts ? "top-[66px]" : "top-[64px]"
                )}
              >
                {charts ? <Charts split /> : <Plain split />}
              </div>
            </div>
          ) : null}
        </div>
        {below}
      </div>
    </section>
  )
}
