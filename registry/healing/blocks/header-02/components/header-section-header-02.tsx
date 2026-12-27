"use client"

import * as React from "react"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { cn } from "@/registry/healing/lib/utils"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"

// Block header-02 (Figma Header section 1322:1923, alignment=left, actions=search-bar): phần đầu trang con có ô tìm (Blog, Help).
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16), canh trái. Chữ tối đa 768: subheading Text md Semibold (mobile sm)
// màu brand, cách tiêu đề 12; tiêu đề Display lg Semibold (48, mobile 36) là h1; mô tả Text xl (mobile lg) cách 24 (mobile 16).
// Ô tìm Input group lg rộng 320 (mobile tràn rộng), đệm dọc 12 cao 48 như instance Figma, cách chữ 48 (mobile 32); là form role search.
// theme brand: nền bg-brand-section, subheading text-secondary-on-brand, chữ on-brand.
type HeaderSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  searchLabel?: string
}

export function HeaderSection({
  theme = "default",
  subheading = "Our blog",
  title = "Resources and insights",
  description = "The latest industry news, interviews, technologies, and resources.",
  searchLabel = "Search",
  className,
  ...props
}: HeaderSectionProps) {
  const brand = theme === "brand"
  return (
    <section data-theme={theme} className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5xl px-2xl tablet:gap-7xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
          <div className="flex flex-col gap-xl">
            <p className={cn("text-sm font-semibold tablet:text-md", brand ? "text-secondary-on-brand" : "text-brand-secondary")}>{subheading}</p>
            <h1 className={cn("text-display-lg font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{title}</h1>
          </div>
          <p className={cn("text-lg tablet:text-xl", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{description}</p>
        </div>
        <form role="search" className="w-full tablet:w-[320px]" onSubmit={(event) => event.preventDefault()}>
          <InputGroup size="lg">
            <InputGroupAddon>
              <MagnifierIcon />
            </InputGroupAddon>
            <InputGroupInput type="search" name="q" aria-label={searchLabel} placeholder="Search" className="py-xl" />
          </InputGroup>
        </form>
      </div>
    </section>
  )
}
