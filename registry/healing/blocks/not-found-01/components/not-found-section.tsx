"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block not-found-01 (Figma 404 section 1607:263544, type simple-01): khung 1280 lề 20 (mobile 16), nội dung trái tối đa 768.
// Nhãn 404 error (Text md Semibold, text-brand-secondary), tiêu đề Display xl (mobile Display md), mô tả Text xl (mobile lg),
// hai nút xl: Go back (secondary, quay lại trang trước) và Take me home (primary). Desktop nút cạnh nhau, mobile xếp dọc tràn rộng.
export function NotFoundSection({ homeHref = "/", className, ...props }: React.ComponentProps<"section"> & { homeHref?: string }) {
  return (
    <section className={cn("mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl", className)} {...props}>
      <div className="flex max-w-[768px] flex-col gap-5xl tablet:gap-7xl">
        <div className="flex flex-col gap-2xl tablet:gap-4xl">
          <div className="flex flex-col gap-xl">
            <p className="text-md font-semibold text-brand-secondary">404 error</p>
            <h1 className="text-display-lg font-semibold text-primary tablet:text-display-xl">We can’t find that page</h1>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">Sorry, the page you are looking for doesn’t exist or has been moved.</p>
        </div>
        <div className="flex flex-col-reverse gap-xl tablet:flex-row">
          <Button size="xl" hierarchy="secondary" iconLeading={<ArrowLeftIcon className="rtl:-scale-x-100" aria-hidden />} onClick={() => window.history.back()}>
            Go back
          </Button>
          <Button size="xl" render={<a href={homeHref} />}>
            Take me home
          </Button>
        </div>
      </div>
    </section>
  )
}
