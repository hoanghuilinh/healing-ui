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
import { NotificationQueue } from "./notification-queue"

// Block newsletter-08 (Figma Newsletter CTA section 1365:209183, type iphone-mockup-04; chỉ có theme default): đệm trên dưới 96 (mobile 64), khung
// 1280 lề 20 (mobile 16). Thẻ nền bg-brand-section bo 24 (mobile 16), desktop cao 480 chia hai nửa 620: trái là chữ on-brand (tiêu đề
// Display md, mô tả Text xl cách 20, ô đăng ký cách 48, đệm 64, căn giữa dọc); phải là khung iPhone 314 ở (236, 40) bị cắt ở mép thẻ và
// 4 thông báo lấn sang trái. Mobile: chữ đệm 40/24/48, tiêu đề Display sm, mô tả rút gọn; vùng máy cao 280, máy 268 rộng, không thông báo.

type NewsletterIphoneCardProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function NewsletterIphoneCard({
  title = "Be the first to know when we launch our new platform",
  description = (
    <>
      We’re still building. Subscribe for updates and 20% off
      <span className="hidden tablet:inline">
        {" "}
        when we launch. No spam, we promise!
      </span>
      <span className="tablet:hidden">.</span>
    </>
  ),
  screen = <MockupDashboard />,
  className,
  ...props
}: NewsletterIphoneCardProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-iphone-card"
      className={cn("bg-primary py-8xl desktop:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-brand-section desktop:min-h-[480px] desktop:flex-row desktop:rounded-4xl desktop:shadow-xl print:break-inside-avoid forced-colors:border">
          <div className="flex flex-col gap-5xl px-4xl pt-6xl pb-7xl desktop:w-[620px] desktop:justify-center desktop:gap-7xl desktop:p-8xl">
            <div className="flex flex-col gap-2xl desktop:gap-3xl">
              <h2 className="text-display-md font-semibold text-primary-on-brand">
                {title}
              </h2>
              <p className="text-lg text-tertiary-on-brand tablet:text-xl">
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
                  <FieldDescription surface={"on-brand"}>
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
              <p
                role="status"
                className="text-sm text-secondary-on-brand empty:hidden"
              >
                {done
                  ? "Thanks for subscribing. Check your inbox to confirm."
                  : ""}
              </p>
            </div>
          </div>
          <div className="relative h-[280px] desktop:h-auto desktop:w-[620px] print:break-inside-avoid">
            <IphoneMockup className="absolute top-0 left-1/2 w-[268px] -translate-x-1/2 desktop:start-[236px] desktop:top-[40px] desktop:w-[314px] desktop:translate-x-0">
              {screen}
            </IphoneMockup>
            <NotificationQueue className="absolute -start-[8px] top-[116px] hidden desktop:flex" />
          </div>
        </div>
      </div>
    </section>
  )
}
