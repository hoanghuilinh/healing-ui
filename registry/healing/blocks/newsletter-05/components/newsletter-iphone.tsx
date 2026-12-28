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

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"

// Block newsletter-05 (Figma Newsletter CTA section 1365:209030, type iphone-mockup-01; chỉ có theme default): đệm trên dưới 96
// (mobile chỉ trên 64), khung 1280 lề 20 (mobile 16). Desktop: hai cột 588 cách 64; trái là chữ rộng 448 (tiêu đề Display lg, mô tả
// Text xl cách 24) và ô đăng ký cách 48; phải là khung iPhone 314x640 giữa cột trên mảng nền bg-secondary, phần dưới máy bị cắt ở mép
// section. Mobile: xếp dọc cách 64, tiêu đề Display sm, mô tả Text lg (bỏ câu cuối), ô đăng ký xếp dọc; vùng máy cao 360, máy 284 rộng.
// Ô đăng ký như newsletter-02 (nhãn sr-only, gửi form báo bằng dòng role="status").

type NewsletterIphoneProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function NewsletterIphone({
  title = "Be the first to know when we launch",
  description = (
    <>
      We’re still building. Subscribe for updates and 20% off when we launch.
      <span className="hidden tablet:inline"> No spam, we promise!</span>
    </>
  ),
  screen = <MockupDashboard />,
  className,
  ...props
}: NewsletterIphoneProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-iphone"
      className={cn(
        "overflow-hidden bg-primary pt-8xl desktop:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:w-[448px] desktop:gap-4xl">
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
        <div className="relative h-[360px] w-full desktop:h-[400px] desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <div
            aria-hidden="true"
            className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:top-[80px] desktop:h-[480px] desktop:w-[532px] rtl:-scale-x-100"
          />
          <IphoneMockup className="absolute top-0 left-1/2 -translate-x-1/2">
            {screen}
          </IphoneMockup>
        </div>
      </div>
    </section>
  )
}
