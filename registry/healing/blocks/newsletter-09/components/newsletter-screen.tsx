"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

import CheckIcon from "@healing-icons/react/outline/check"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"
import { ScreenMockup } from "./screen-mockup"

const ITEMS = [
  "Latest releases and tips",
  "Our favorite articles each week",
  "Exclusive interviews with great people",
]

// Block newsletter-09 (Figma Newsletter CTA section 1365:209133, type screen-mockup-01; chỉ có theme default): đệm trên dưới 96
// (mobile 64), khung 1280 lề 20 (mobile 16). Desktop: cột trái 588 (tiêu đề Display lg, 3 dòng có dấu kiểm Text lg cách 20 thụt 16,
// ô đăng ký cách 48); cột phải cao 512 chứa khung màn hình 1024 tràn ra phải, bị cắt ở mép section. Mobile: tiêu đề Display sm, dòng
// kiểm Text md cách 16 thụt 8 (Text lg như desktop thì dòng cuối xuống dòng ở 393); khung màn hình 343 giữa, dưới phần chữ cách 64. Ô đăng ký như newsletter-02.

type NewsletterScreenProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  /** Các dòng lợi ích có dấu kiểm. */
  items?: string[]
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function NewsletterScreen({
  title = "We’ll send you a nice letter once per week",
  items = ITEMS,
  screen = <MockupDesktopDashboard />,
  className,
  ...props
}: NewsletterScreenProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-screen"
      className={cn(
        "overflow-hidden bg-primary py-8xl desktop:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-5xl">
            <h2 className="text-display-md font-semibold text-primary desktop:text-display-lg">
              {title}
            </h2>
            <ul className="flex flex-col gap-2xl ps-md tablet:gap-3xl tablet:ps-2xl">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-xl text-md text-tertiary tablet:text-lg"
                >
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-primary text-(--color-check-icon-fg-brand)"
                  >
                    <CheckIcon className="size-4.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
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
        <div className="flex items-start justify-center desktop:h-[512px] desktop:w-[588px] desktop:justify-start print:break-inside-avoid">
          <ScreenMockup
            screen={screen}
            className="w-[343px] [--mockup-scale:calc(343/1216)] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1024px] desktop:[--mockup-scale:calc(1024/1216)]"
          />
        </div>
      </div>
    </section>
  )
}
