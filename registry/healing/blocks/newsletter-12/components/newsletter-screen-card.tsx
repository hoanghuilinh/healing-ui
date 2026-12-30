"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { ScreenMockup } from "./screen-mockup"

// Block newsletter-12 (Figma Newsletter CTA section 1365:209171, type screen-mockup-04; chỉ có theme default): đệm trên dưới 96
// (mobile 64). Thẻ bg-secondary bo 24 (mobile 16), desktop cao 480 chia hai nửa 620: trái là chữ (tiêu đề Display md, mô tả Text xl
// cách 20, ô đăng ký cách 48, đệm 64); phải là khung màn hình 768 ở (48, 48) bị cắt ở mép thẻ. Mobile: chữ đệm 40/24/48, vùng màn hình
// cao 208 với khung 342 ở (24, 0) bị cắt ở mép phải và dưới thẻ.

type NewsletterScreenCardProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function NewsletterScreenCard({
  title = "We’ll send you a nice letter once per week",
  description = "No spam. Just the latest releases and tips, interesting articles, and exclusive interviews.",
  screen = <MockupDesktopDashboard />,
  className,
  ...props
}: NewsletterScreenCardProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-screen-card"
      className={cn("bg-primary py-8xl desktop:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-secondary desktop:min-h-[480px] desktop:flex-row desktop:rounded-4xl print:break-inside-avoid forced-colors:border">
          <div className="flex flex-col gap-5xl px-4xl pt-6xl pb-7xl desktop:w-[620px] desktop:shrink-0 desktop:justify-center desktop:gap-7xl desktop:p-8xl">
            <div className="flex flex-col gap-2xl desktop:gap-3xl">
              <h2 className="text-display-md font-semibold text-primary">
                {title}
              </h2>
              <p className="text-lg text-tertiary tablet:text-xl">
                {description}
              </p>
            </div>
            <div className="flex flex-col gap-md">
              <form
                className="flex w-full flex-col gap-2xl tablet:flex-row tablet:items-start desktop:w-[448px] print:break-inside-avoid"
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
                  <FieldDescription surface={"default"}>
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
                  Subscribe
                </Button>
              </form>
              <p role="status" className="text-sm text-secondary empty:hidden">
                {done
                  ? "Thanks for subscribing. Check your inbox to confirm."
                  : ""}
              </p>
            </div>
          </div>
          <div className="relative h-[208px] tablet:h-[400px] desktop:h-auto desktop:flex-1 print:break-inside-avoid">
            <ScreenMockup
              screen={screen}
              className="absolute start-[24px] top-0 w-[342px] [--mockup-scale:calc(342/1216)] tablet:w-[1024px] tablet:[--mockup-scale:calc(1024/1216)] desktop:start-[48px] desktop:top-[48px] desktop:w-[768px] desktop:[--mockup-scale:calc(768/1216)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
