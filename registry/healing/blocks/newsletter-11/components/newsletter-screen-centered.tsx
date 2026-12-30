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

// Block newsletter-11 (Figma Newsletter CTA section 1365:209591, type screen-mockup-03; chỉ có theme default): desktop đệm trên 96,
// dưới 0; chữ căn giữa rộng 768 (tiêu đề Display md, mô tả Text xl cách 20), ô đăng ký 448 giữa cách 48; cách 64 là khung màn hình cỡ
// gốc 1216 bị cắt còn 400 ở mép dưới section. Mobile: đệm trên dưới 64, chữ cũng căn giữa, khung màn hình 343 trọn vẹn.

type NewsletterScreenCenteredProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function NewsletterScreenCentered({
  title = "We’ll send you a nice letter once per week",
  description = "No spam. Just the latest releases and tips, interesting articles, and exclusive interviews with great people.",
  screen = <MockupDesktopDashboard />,
  className,
  ...props
}: NewsletterScreenCenteredProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-screen-centered"
      className={cn(
        "overflow-hidden bg-primary py-8xl desktop:pt-10xl desktop:pb-0",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl">
        <div className="mx-auto flex w-full max-w-[768px] flex-col items-center gap-5xl text-center desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:gap-3xl">
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-md text-start desktop:w-auto">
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
        <div className="flex items-start justify-center desktop:h-[400px] desktop:overflow-hidden print:break-inside-avoid">
          <ScreenMockup
            screen={screen}
            className="w-[343px] [--mockup-scale:calc(343/1216)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1216px] desktop:[--mockup-scale:1]"
          />
        </div>
      </div>
    </section>
  )
}
