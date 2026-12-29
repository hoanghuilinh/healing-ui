"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

// Block hero-01 (Figma Hero header section 1316:3622, type split-image-01, phần Section; thanh điều hướng Dropdown header
// navigation phía trên là block riêng, làm sau). Desktop hai nửa: trái chữ (đệm trên dưới 96, khung 576 lề 20, nội dung lùi
// phải 32, căn giữa dọc, sát mép giữa), phải ảnh tràn mép cao 720. Dưới desktop xếp dọc: đệm 64, chữ rồi ảnh cao 280 cách 64.
// Chữ: Badge group badge-modern brand (lg, mobile md) cách tiêu đề 16; tiêu đề Display xl Semibold (60, tablet 48, mobile
// Display lg 36) rộng tối đa 504; mô tả Text xl (mobile lg) tối đa 448 cách 24 (mobile 16). Ô email Input lg cao 48 và nút xl
// "Get started" cách 16 (mobile xếp dọc, nút rộng đầy), rộng 448, cách phần chữ 48 (mobile 32).
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); thay bằng <img> khi có ảnh thật.
// Background pattern của Figma là type empty nên không vẽ.

type HeroSectionProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
}

export function HeroSection({
  title = "People who care about your growth",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more.",
  className,
  ...props
}: HeroSectionProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  const [done, setDone] = React.useState(false)
  const badge = (size: "md" | "lg", extra: string) => (
    <BadgeGroup
      href="#careers"
      type="badge-modern"
      color="brand"
      size={size}
      label="We’re hiring!"
      className={extra}
    >
      Join our remote team
    </BadgeGroup>
  )
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="hero-section"
      className={cn("bg-primary", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8xl py-8xl desktop:grid desktop:grid-cols-2 desktop:gap-0 desktop:py-0">
        <div className="flex desktop:items-center desktop:justify-end desktop:py-10xl">
          <div className="w-full px-2xl tablet:px-3xl desktop:max-w-[576px] print:break-inside-avoid">
            <div className="flex flex-col gap-5xl desktop:gap-7xl desktop:pe-5xl">
              <div className="flex flex-col gap-2xl desktop:gap-4xl">
                <div className="flex flex-col items-start gap-2xl">
                  {badge("md", "desktop:hidden")}
                  {badge("lg", "hidden desktop:inline-flex")}
                  <h1
                    id={headingId}
                    className="max-w-[504px] text-display-lg font-semibold text-primary desktop:text-display-xl"
                  >
                    {title}
                  </h1>
                </div>
                <p className="max-w-[448px] text-lg text-tertiary tablet:text-xl">
                  {description}
                </p>
              </div>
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
          </div>
        </div>
        <div className="px-2xl tablet:px-3xl desktop:px-0">
          <div
            aria-hidden="true"
            className="h-[280px] w-full bg-tertiary desktop:h-full desktop:min-h-[720px] desktop:print:min-h-[560px]"
          />
        </div>
      </div>
    </section>
  )
}
