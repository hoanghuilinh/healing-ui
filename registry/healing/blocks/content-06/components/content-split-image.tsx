import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Rating } from "@/registry/healing/ui/rating"

// Block content-06, 07, 08 (Figma Content section 1431:222569, type split-image-01, 02, 03): đệm trên dưới 96 (mobile 64), khung
// 1280 lề 20 (mobile 16), hai cột 588 cách 64. Đoạn văn theo Content item paragraph lg (Text lg, mobile md, các đoạn cách nhau một cỡ chữ),
// tiêu đề mục heading lg (Display sm, đệm 40 trên 20 dưới; mobile 32 và 16) hoặc md (24/32, đệm 32 và 16 ở mọi cỡ).
// - split-image-01: đầu mục rộng 768 và nút Get started bên phải; cách 64 là bài viết trái, ảnh 588 x 560 phải.
// - split-image-02: cột trái đầu mục, đường kẻ, bài viết, hai nút; ảnh 588 x 640 có thẻ tên và năm sao ở đáy (Figma .Quote image
//   bottom panel full-width, không có câu trích dẫn; mobile sao nằm trên tên). Mobile hai nút xuống dưới ảnh.
// - split-image-03: cột trái căn giữa dọc theo ảnh 588 x 654: đầu mục, bài viết, hai nút cách 48 (mobile 32).
// Mobile ảnh xuống cuối (cao 240; 02 cao 560). Ảnh là ô nền bg-tertiary (02: nền tối bg-primary-solid để chữ trắng đọc được);
// thay bằng <img> khi có ảnh thật.

export type ContentSplitImageType =
  "split-image-01" | "split-image-02" | "split-image-03"

const BODY =
  "text-md text-tertiary desktop:text-lg [&_h3]:font-semibold [&_h3]:text-primary [&_p+p]:mt-[1em]"
const H3_LG =
  "[&_h3]:pt-5xl [&_h3]:pb-2xl [&_h3]:text-display-sm desktop:[&_h3]:pt-6xl desktop:[&_h3]:pb-3xl"
const H3_MD =
  "[&_h3]:pt-5xl [&_h3]:pb-2xl [&_h3]:text-display-sm desktop:[&_h3]:text-display-xs"

const MI =
  "Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam."
const EGET =
  "Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac volutpat."
const DOLOR =
  "Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla."

function Header({
  id,
  subheading,
  title,
  description,
}: {
  id: string
  subheading: string
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col gap-2xl desktop:gap-3xl">
      <div className="flex flex-col gap-xl">
        <p className="text-sm font-semibold text-brand-secondary desktop:text-md">
          {subheading}
        </p>
        <h2 id={id} className="text-display-md font-semibold text-primary">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="text-lg text-tertiary desktop:text-xl">{description}</p>
      ) : null}
    </div>
  )
}

function Actions({
  secondary,
  primary,
}: {
  secondary: string
  primary: string
}) {
  return (
    <div className="flex flex-col-reverse gap-xl tablet:flex-row tablet:flex-wrap">
      <Button size="xl" hierarchy="secondary" render={<a href="#contact" />}>
        {secondary}
      </Button>
      <Button size="xl" render={<a href="#more" />}>
        {primary}
      </Button>
    </div>
  )
}

/** Ô ảnh có thẻ tên ở đáy: lớp chuyển tối, thẻ nền đen 60% mờ nền, viền trên trắng 30%, chữ trắng. */
function ImageWithName() {
  return (
    <figure className="relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-primary-solid desktop:min-h-[640px] desktop:min-w-0 desktop:flex-1 print:break-inside-avoid desktop:print:h-[560px] desktop:print:min-h-0">
      <figcaption
        data-theme="dark"
        className="bg-(image:--gradient-overlay-shade) pt-8xl desktop:pt-10xl"
      >
        <div className="flex flex-col gap-sm border-t border-overlay-card bg-overlay-control px-2xl pt-2xl pb-3xl text-white backdrop-blur-lg desktop:gap-md desktop:p-4xl">
          <span className="flex flex-col gap-2xl desktop:flex-row-reverse desktop:items-center desktop:justify-between">
            <Rating
              value={5}
              size="md"
              showValue={false}
              label="Rated 5 out of 5"
            />
            <span className="text-xl font-semibold desktop:text-display-xs">
              Lulu Meyers
            </span>
          </span>
          <span className="flex flex-col gap-xxs">
            <span className="text-md font-semibold">PM, Hourglass</span>
            <span className="text-sm font-medium">Web Design Agency</span>
          </span>
        </div>
      </figcaption>
    </figure>
  )
}

export function ContentSplitImage({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: ContentSplitImageType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const section = cn("bg-primary py-8xl desktop:py-10xl", className)

  if (type === "split-image-01") {
    return (
      <section
        aria-labelledby={headingId}
        data-slot="content-split-image"
        className={section}
        {...props}
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:gap-8xl">
          <div className="flex flex-col gap-5xl desktop:flex-row desktop:items-start desktop:justify-between">
            <div className="desktop:max-w-[768px]">
              <Header
                id={headingId}
                subheading="Why we’re different"
                title="We bring honesty and transparency to financial services technology"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper mattis lorem non."
              />
            </div>
            <Button
              size="xl"
              className="tablet:self-start"
              render={<a href="#get-started" />}
            >
              Get started
            </Button>
          </div>
          <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-start desktop:gap-8xl">
            <div className={cn(BODY, H3_LG, "desktop:flex-1")}>
              <p>{DOLOR}</p>
              <h3>Why we’re better</h3>
              <p>
                {MI.replace(
                  "etiam.",
                  "etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien varius id."
                )}
              </p>
              <p>{EGET}</p>
            </div>
            <div
              aria-hidden="true"
              className="h-[240px] bg-tertiary desktop:h-[560px] desktop:min-w-0 desktop:flex-1"
            />
          </div>
        </div>
      </section>
    )
  }

  const two = type === "split-image-02"
  return (
    <section
      aria-labelledby={headingId}
      data-slot="content-split-image"
      className={section}
      {...props}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl",
          two
            ? "desktop:items-start"
            : "desktop:items-center desktop:print:items-start"
        )}
      >
        <div
          className={cn(
            "flex flex-col desktop:flex-1",
            two ? "gap-7xl" : "gap-5xl desktop:gap-7xl"
          )}
        >
          <Header
            id={headingId}
            subheading={two ? "Case study" : "Our studio"}
            title={
              two ? "How we helped Hourglass" : "People first. Design later."
            }
          />
          {two ? (
            <div
              className={cn(BODY, H3_MD, "border-t border-secondary pt-[31px]")}
            >
              <p>{MI}</p>
              <p>{EGET}</p>
              <h3>Closing more clients</h3>
              <p>{DOLOR}</p>
            </div>
          ) : (
            <div className={BODY}>
              <p>{MI}</p>
              <p>{DOLOR.replace(" fringilla.", ".")}</p>
              <p>
                Elit nisi in eleifend sed nisi. Pulvinar at orci, proin
                imperdiet commodo consectetur convallis risus. Sed condimentum
                enim dignissim adipiscing faucibus consequat, urna. Viverra
                purus et erat auctor aliquam. Risus, volutpat vulputate posuere
                purus sit congue convallis aliquet.
              </p>
              <p>
                Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim
                mauris id. Non pellentesque congue eget consectetur turpis.
                Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt
                aenean.
              </p>
            </div>
          )}
          <div className={cn(two && "hidden desktop:block")}>
            <Actions
              secondary={two ? "Chat to us" : "Get in touch"}
              primary={two ? "Read case study" : "Our process"}
            />
          </div>
        </div>
        {two ? (
          <>
            <ImageWithName />
            <div className="desktop:hidden">
              <Actions secondary="Chat to us" primary="Read case study" />
            </div>
          </>
        ) : (
          <div
            aria-hidden="true"
            className="h-[240px] bg-tertiary desktop:h-[654px] desktop:min-w-0 desktop:flex-1 desktop:print:h-[560px]"
          />
        )}
      </div>
    </section>
  )
}
