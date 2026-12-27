"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Input } from "@/registry/healing/ui/input"

// Block footer-05 (Figma Footer 1517:334473, type small-04): hàng logo và ô đăng ký email, hàng bản quyền căn phải.
// Đệm trên dưới 48, khung 1280 lề 20 (mobile 16), hai hàng cách 64 (mobile 48). Ô đăng ký rộng 400: Input lg và Button lg
// Subscribe cách 16; mobile xếp dọc, nút tràn rộng, bản quyền dưới cách 32. Ô email có nhãn ẩn "Email address"; gửi báo bằng
// dòng role="status". theme brand: nền bg-brand-section, bản quyền text-quaternary-on-brand (ô nhập giữ nền trắng như Figma).

// Logo sản phẩm: thay khối này bằng logo thật (Figma .Footer logo, cao 28).
function FooterLogo({ brand }: { brand: boolean }) {
  return (
    <a
      href="#home"
      className="flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
    >
      <span
        aria-hidden
        className="flex size-7 items-center justify-center rounded-md bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-[18px]" />
      </span>
      <span
        className={cn(
          "text-lg font-semibold",
          brand ? "text-primary-on-brand" : "text-primary"
        )}
      >
        Healing UI
      </span>
    </a>
  )
}

type FooterSubscribeProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
}

export function FooterSubscribe({
  theme = "default",
  copyright = "© 2077 Healing UI. All rights reserved.",
  className,
  ...props
}: FooterSubscribeProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const [sent, setSent] = React.useState(false)
  return (
    <footer
      data-theme={theme}
      className={cn(
        "py-7xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex flex-col gap-7xl tablet:flex-row tablet:items-start tablet:justify-between">
          <FooterLogo brand={brand} />
          <div className="flex flex-col gap-5xl tablet:contents">
            <form
              className="flex flex-col gap-2xl tablet:w-[400px]"
              onSubmit={(event) => {
                event.preventDefault()
                setSent(true)
              }}
            >
              <div className="flex flex-col gap-2xl tablet:flex-row">
                <label htmlFor={`${id}-email`} className="sr-only">
                  Email address
                </label>
                <Input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  size="lg"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="tablet:flex-1"
                />
                <Button type="submit" size="lg">
                  Subscribe
                </Button>
              </div>
              <p
                role="status"
                className={cn(
                  "text-sm empty:hidden",
                  brand ? "text-secondary-on-brand" : "text-secondary"
                )}
              >
                {sent ? "Thanks for subscribing." : ""}
              </p>
            </form>
            <p
              className={cn(
                "text-sm tablet:hidden",
                brand ? "text-quaternary-on-brand" : "text-quaternary"
              )}
            >
              {copyright}
            </p>
          </div>
        </div>
        <p
          className={cn(
            "hidden text-end text-sm tablet:block",
            brand ? "text-quaternary-on-brand" : "text-quaternary"
          )}
        >
          {copyright}
        </p>
      </div>
    </footer>
  )
}
