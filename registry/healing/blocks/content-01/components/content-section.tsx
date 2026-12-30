import * as React from "react"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block content-01 (Figma Content section 1431:222569, type simple-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Desktop hai cột bằng nhau cách 64; dưới desktop xếp dọc cách 48.
// Cột trái: Featured icon soft brand xl (mobile lg) cách tiêu đề 20; tiêu đề Display md Semibold (36, mobile 30); mô tả Text xl
// (mobile lg) cách 20 (mobile 16).
// Cột phải (Figma Rich text, các Content item size lg): đoạn văn Text lg (mobile md) text-tertiary, các đoạn cách nhau một cỡ chữ;
// tiêu đề mục Display sm Semibold (30, mobile 24) đệm trên 40 (mobile 32), dưới 20 (mobile 16).
// Nội dung bài viết là children: dùng <h3>, <p>, <ul>, <ol> bình thường, block tự định dạng theo Content item.

type ContentSectionProps = React.ComponentProps<"section"> & {
  icon?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
}

const SAMPLE = (
  <>
    <p>
      Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In aliquet pellentesque aenean hac
      vestibulum turpis mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
    </p>
    <h3>How we can help</h3>
    <p>
      Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis.
      Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt.
      At feugiat sapien varius id.
    </p>
    <p>
      Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames
      arcu quis fusce augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet.
      Ipsum molestie aliquet sodales id est ac volutpat.
    </p>
  </>
)

export function ContentSection({
  icon = <BoltSpeedIcon />,
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users.",
  children = SAMPLE,
  className,
  ...props
}: ContentSectionProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="content-section"
      className={cn("bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:flex-1">
          <div className="flex flex-col items-start gap-3xl">
            <FeaturedIcon size="lg" color="brand" type="soft" className="tablet:hidden">
              {icon}
            </FeaturedIcon>
            <FeaturedIcon size="xl" color="brand" type="soft" className="hidden tablet:inline-flex">
              {icon}
            </FeaturedIcon>
            <h2 id={headingId} className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div
          data-slot="content-section-body"
          className={cn(
            "text-md text-tertiary tablet:text-lg desktop:flex-1",
            "[&>:is(p,ul,ol)+:is(p,ul,ol)]:mt-[1em] [&>ol]:list-decimal [&>ol]:ps-[1.5em] [&>ul]:list-disc [&>ul]:ps-[1.5em]",
            "[&_h3]:pt-5xl [&_h3]:pb-2xl [&_h3]:text-display-sm [&_h3]:font-semibold [&_h3]:text-primary",
            "tablet:[&_h3]:pt-6xl tablet:[&_h3]:pb-3xl"
          )}
        >
          {children}
        </div>
      </div>
    </section>
  )
}
