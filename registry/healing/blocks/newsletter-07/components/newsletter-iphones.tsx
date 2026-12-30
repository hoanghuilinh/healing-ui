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

// Block newsletter-07 (Figma Newsletter CTA section 1365:209121, type iphone-mockup-03; chỉ có theme default): chữ và ô đăng ký như newsletter-05;
// cột phải là mảng bg-tertiary 588x512 (mobile tràn rộng 393x360) chứa hai khung iPhone chồng lệch: sau ở (48, 112), trước ở (226, 48),
// rộng 314 (mobile 268 ở (16, 56) và (109, 24)); phần thừa bị cắt ở mép mảng.

type NewsletterIphonesProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình máy trước; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
  /** Nội dung màn hình máy sau; mặc định là dashboard mẫu. */
  backScreen?: React.ReactNode
}

export function NewsletterIphones({
  title = "Be the first to know when we launch",
  description = (
    <>
      We’re still building. Subscribe for updates and 20% off when we launch.
      <span className="hidden tablet:inline"> No spam, we promise!</span>
    </>
  ),
  screen = <MockupDashboard />,
  backScreen = <MockupDashboard />,
  className,
  ...props
}: NewsletterIphonesProps) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-slot="newsletter-iphones"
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
        <div className="relative -mx-2xl h-[360px] overflow-hidden bg-tertiary tablet:-mx-3xl tablet:h-[512px] desktop:mx-0 desktop:w-[588px] print:break-inside-avoid print:contain-size">
          <IphoneMockup className="absolute start-[calc(50%-180.5px)] top-[56px] w-[268px] tablet:start-[calc(50%-246px)] tablet:top-[112px] tablet:w-[314px] desktop:start-[48px]">
            {backScreen}
          </IphoneMockup>
          <IphoneMockup className="absolute start-[calc(50%-87.5px)] top-[24px] w-[268px] tablet:start-[calc(50%-68px)] tablet:top-[48px] tablet:w-[314px] desktop:start-[226px]">
            {screen}
          </IphoneMockup>
        </div>
      </div>
    </section>
  )
}
