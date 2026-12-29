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

// Block newsletter-04 (Figma Newsletter CTA section 1365:208633, type card-vertical): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16); thẻ bo 16 nền bg-secondary đệm 64 (mobile trên dưới 40, hai bên 24), nội dung căn giữa cách 32: tiêu đề Display md
// (mobile Display sm) và mô tả Text xl (mobile lg) rộng 768 cách 20 (mobile 16), dưới là ô đăng ký 448 như newsletter-02 (mobile
// xếp dọc tràn rộng). theme brand: thẻ nền bg-brand-section, chữ on-brand, dòng gợi ý surface on-brand.

type NewsletterCardCenteredProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
}

export function NewsletterCardCentered({
  theme = "default",
  title = "Still thinking about it?",
  description = "Sign up for our newsletter and get 10% off your next purchase.",
  className,
  ...props
}: NewsletterCardCenteredProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-theme={theme}
      data-slot="newsletter-card-centered"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col items-center gap-5xl rounded-2xl px-4xl py-6xl desktop:p-8xl print:break-inside-avoid",
            brand ? "bg-brand-section" : "bg-secondary"
          )}
        >
          <div className="flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
            <h2
              className={cn(
                "text-display-md font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "text-lg tablet:text-xl",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-md desktop:w-auto">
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
                <FieldDescription surface={brand ? "on-brand" : "default"}>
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
              className={cn(
                "text-sm empty:hidden",
                brand ? "text-secondary-on-brand" : "text-secondary"
              )}
            >
              {done
                ? "Thanks for subscribing. Check your inbox to confirm."
                : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
