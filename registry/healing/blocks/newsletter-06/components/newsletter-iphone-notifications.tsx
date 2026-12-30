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

// Block newsletter-06 (Figma Newsletter CTA section 1365:209083, type iphone-mockup-02; chỉ có theme default): chữ và ô đăng ký như newsletter-05;
// cột phải là mảng bg-tertiary 588x560 (mobile tràn rộng 393x360, sát mép màn hình) chứa khung iPhone 314x640 cách trên 64 (mobile 284
// rộng cách trên 24), phần dưới máy bị cắt ở mép mảng. Desktop có thêm 4 thông báo (320 rộng, cách 12) lấn ra trái mảng 80, mờ dần.

type NewsletterIphoneNotificationsProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình iPhone; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function NewsletterIphoneNotifications({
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
}: NewsletterIphoneNotificationsProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-iphone-notifications"
      className={cn(
        "overflow-hidden bg-primary pt-8xl desktop:py-10xl desktop:print:py-7xl",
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
        <div className="relative -mx-2xl h-[360px] tablet:-mx-3xl desktop:mx-0 desktop:h-[560px] desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <div className="absolute inset-0 overflow-hidden bg-tertiary">
            <IphoneMockup className="absolute top-[24px] left-1/2 -translate-x-1/2 desktop:start-[258px] desktop:top-[64px] desktop:translate-x-0 min-[1280px]:start-[218px]">
              {screen}
            </IphoneMockup>
          </div>
          <NotificationQueue className="absolute -start-[40px] top-[204px] hidden desktop:flex min-[1280px]:-start-[80px]" />
        </div>
      </div>
    </section>
  )
}
