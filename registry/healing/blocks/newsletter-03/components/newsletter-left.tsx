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

// Block newsletter-03 (Figma Newsletter CTA section 1365:208633, type simple-left): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Desktop: chữ trái rộng 760 và ô đăng ký 448 cùng hàng (dồn hai mép); dưới desktop xếp dọc cách 32. Tiêu đề Display md
// (mobile Display sm), mô tả Text xl (mobile lg) cách 20 (mobile 16). Ô đăng ký như newsletter-02: Input lg có dòng gợi ý (link chính
// sách) và nút xl Subscribe cách 16; mobile xếp dọc tràn rộng; nhãn email sr-only; gửi form báo bằng dòng role="status".
// theme brand: nền section bg-brand-section, chữ on-brand, dòng gợi ý surface on-brand.

type NewsletterLeftProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
}

export function NewsletterLeft({
  theme = "default",
  title = "Sign up for our newsletter",
  description = "Be the first to know about releases and industry news and insights.",
  className,
  ...props
}: NewsletterLeftProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <section
      data-theme={theme}
      data-slot="newsletter-left"
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col gap-5xl desktop:flex-row desktop:justify-between"
          )}
        >
          <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:w-[760px]">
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
