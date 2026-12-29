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
import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenPlain } from "./screen-mockup"

// Block newsletter-10 (Figma Newsletter CTA section 1365:209148, type screen-mockup-02; chỉ có theme default): chữ trái 588 (tiêu
// đề Display lg, mô tả Text xl cách 24, ô đăng ký cách 48); cột phải cao 568: màn hình phẳng 3:2 rộng 768 ở (96, 0) tràn ra phải bị cắt
// ở mép section, khung iPhone 244 ở (0, 72) đè lên. Mobile giống newsletter-05: mảng nền bg-secondary và khung iPhone 284, vùng cao 360.

type NewsletterScreenIphoneProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy tính (cỡ 1200x800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  phoneScreen?: React.ReactNode
}

export function NewsletterScreenIphone({
  title = "We’ll send you a nice letter once per week",
  description = "No spam. Just the latest releases and tips, interesting articles, and exclusive interviews with great people.",
  screen = <MockupDesktopDashboard />,
  phoneScreen = <MockupDashboard />,
  className,
  ...props
}: NewsletterScreenIphoneProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-screen-iphone"
      className={cn(
        "overflow-hidden bg-primary pt-8xl desktop:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <h2 className="text-display-md font-semibold text-primary desktop:text-display-lg">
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
        <div className="relative h-[360px] w-full desktop:h-[568px] desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <div
            aria-hidden="true"
            className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:hidden rtl:-scale-x-100"
          />
          <ScreenPlain
            screen={screen}
            className="absolute start-[96px] top-0 hidden w-[768px] [--mockup-scale:0.64] desktop:block"
          />
          <IphoneMockup className="absolute top-0 left-1/2 -translate-x-1/2 desktop:start-0 desktop:top-[72px] desktop:w-[244px] desktop:translate-x-0">
            {phoneScreen}
          </IphoneMockup>
        </div>
      </div>
    </section>
  )
}
