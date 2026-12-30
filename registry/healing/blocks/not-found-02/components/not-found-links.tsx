"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Link } from "@/registry/healing/ui/link"

// Block not-found-02 (Figma 404 section 1607:263544, type simple-02): như not-found-01 nhưng nhãn là Badge modern có dot,
// thêm danh sách link gợi ý (Link md có mũi tên, mô tả Text md tertiary; link cách mô tả 4, mục cách nhau 24).

export type NotFoundResource = { title: string; description: string; href: string }

const RESOURCES: NotFoundResource[] = [
  { title: "Documentation", description: "Dive in to learn all about our product.", href: "#docs" },
  { title: "Our blog", description: "Read the latest posts on our blog.", href: "#blog" },
  { title: "Chat to support", description: "Our friendly team is here to help.", href: "#support" },
]

export function NotFoundLinks({
  homeHref = "/",
  resources = RESOURCES,
  className,
  ...props
}: React.ComponentProps<"section"> & { homeHref?: string; resources?: NotFoundResource[] }) {
  return (
    <section className={cn("mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl", className)} {...props}>
      <div className="flex max-w-[768px] flex-col gap-5xl tablet:gap-7xl">
        <div className="flex flex-col gap-2xl tablet:gap-4xl">
          <div className="flex flex-col items-start gap-xl tablet:gap-2xl">
            <Badge type="modern" size="lg" color="brand" dot>
              404 error
            </Badge>
            <h1 className="text-display-lg font-semibold text-primary tablet:text-display-xl">Page not found</h1>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">Sorry, the page you are looking for doesn’t exist.</p>
        </div>
        <div className="flex flex-col-reverse gap-xl tablet:flex-row">
          <Button size="xl" hierarchy="secondary" iconLeading={<ArrowLeftIcon className="rtl:-scale-x-100" aria-hidden />} onClick={() => window.history.back()}>
            Go back
          </Button>
          <Button size="xl" render={<a href={homeHref} />}>
            Go home
          </Button>
        </div>
        <ul className="flex flex-col gap-4xl">
          {resources.map((item) => (
            <li key={item.href} className="flex flex-col items-start gap-xs">
              <Link href={item.href} size="md" iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" aria-hidden />}>
                {item.title}
              </Link>
              <p className="text-md text-tertiary">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
