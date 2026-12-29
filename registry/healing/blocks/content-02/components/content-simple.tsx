import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

// Block content-02 đến 05 (Figma Content section 1431:222569, type simple-02, 03, 04, 05): đệm trên dưới 96 (mobile 64), khung
// 1280 lề 20 (mobile 16). Đoạn văn theo Content item paragraph lg: Text lg (mobile md) text-tertiary, các đoạn cách nhau một cỡ chữ.
// - simple-02: cột trái 588 là đầu mục (dòng phụ brand, tiêu đề, mô tả) cách 40 (mobile 48) đường kẻ và đoạn văn; cột phải đoạn văn.
// - simple-03: đầu mục rộng 768, cách 64 (mobile 48) là hai cột đoạn văn 588 cách 64.
// - simple-04: chỉ hai cột đoạn văn.
// - simple-05: trích dẫn căn giữa rộng 672 (Content item quote-center xl): câu Display xs Medium (mobile 20), ảnh đại diện, tên, vai trò.
// Dưới desktop hai cột nối thành một bài, cách nhau như hai đoạn văn (Figma mobile gộp hai cột vào một khối chữ).

export type ContentSimpleType =
  "simple-02" | "simple-03" | "simple-04" | "simple-05"

const TAIL =
  " Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut tortor tellus. Sed vel, congue felis elit erat nam nibh orci."

/** Một phần tử là một đoạn văn; mảng là danh sách gạch đầu dòng. */
type Passage = string | string[]

const LEFT = [
  "Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam.",
  "Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac volutpat.",
  "Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce aliquet. Nam elementum urna nisi aliquet erat dolor enim. Ornare id morbi eget ipsum. Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut tortor tellus. Sed vel, congue felis elit erat nam nibh orci.",
]

// Simple-02 dùng đoạn trái ngắn, đoạn phải dài; simple-03, 04 ngược lại (đúng chữ Figma từng type).
const LEFT_SHORT = LEFT.map((text) => text.replace(TAIL, ""))

const RIGHT: Passage[] = [
  "Sagittis et eu at elementum, quis in. Proin praesent volutpat egestas sociis sit lorem nunc nunc sit. Eget diam curabitur mi ac. Auctor rutrum lacus malesuada massa ornare et. Vulputate consectetur ac ultrices at diam dui eget fringilla tincidunt. Arcu sit dignissim massa erat cursus vulputate gravida id. Sed quis auctor vulputate hac elementum gravida cursus dis.",
  [
    "Lectus id duis vitae porttitor enim gravida morbi.",
    "Eu turpis posuere semper feugiat volutpat elit, ultrices suspendisse. Auctor vel in vitae placerat.",
    "Suspendisse maecenas ac donec scelerisque diam sed est duis purus.",
  ],
  "Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id. Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut tortor tellus. Sed vel, congue felis elit erat nam nibh orci.",
]

const RIGHT_SHORT = RIGHT.map((item) =>
  typeof item === "string" ? item.replace(TAIL, "") : item
)

const HEADER: Record<
  "simple-02" | "simple-03",
  { subheading: string; title: string; description: string }
> = {
  "simple-02": {
    subheading: "Our mission",
    title: "Transforming marketplaces",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper mattis lorem non.",
  },
  "simple-03": {
    subheading: "Features",
    title: "Beautiful analytics to grow smarter",
    description:
      "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  },
}

function Paragraphs({
  items,
  className,
}: {
  items: Passage[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "space-y-[1em] text-md text-tertiary desktop:flex-1 desktop:text-lg",
        className
      )}
    >
      {items.map((item) =>
        typeof item === "string" ? (
          <p key={item}>{item}</p>
        ) : (
          <ul key={item[0]} className="list-disc ps-[1.5em]">
            {item.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        )
      )}
    </div>
  )
}

export function ContentSimple({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: ContentSimpleType }) {
  const id = React.useId()
  const headingId = `${id}-title`

  if (type === "simple-05") {
    return (
      <section
        aria-label="Quote"
        data-slot="content-simple"
        className={cn("bg-primary py-8xl desktop:py-10xl", className)}
        {...props}
      >
        <figure className="mx-auto flex max-w-[712px] flex-col items-center gap-4xl px-2xl text-center tablet:px-3xl desktop:gap-5xl print:break-inside-avoid">
          <blockquote className="text-xl font-medium text-primary desktop:text-display-xs">
            <p>
              Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus
              id scelerisque est ultricies ultricies. Duis est sit sed leo nisl,
              blandit elit sagittis. Quisque tristique consequat quam sed. Nisl
              at scelerisque amet nulla purus.
            </p>
          </blockquote>
          <figcaption className="flex flex-col items-center gap-xl">
            <Avatar size="md" shape="rounded" className="desktop:hidden">
              <AvatarFallback>OR</AvatarFallback>
            </Avatar>
            <Avatar size="lg" shape="rounded" className="hidden desktop:flex">
              <AvatarFallback>OR</AvatarFallback>
            </Avatar>
            <span className="flex flex-col gap-xxs text-md">
              <span className="font-semibold text-primary">Olivia Rhye</span>
              <span className="text-tertiary">Product Designer</span>
            </span>
          </figcaption>
        </figure>
      </section>
    )
  }

  const header =
    type === "simple-02" || type === "simple-03" ? HEADER[type] : null

  const heading = header ? (
    <div className="flex flex-col gap-2xl desktop:gap-3xl">
      <div className="flex flex-col gap-xl">
        <p className="text-sm font-semibold text-brand-secondary desktop:text-md">
          {header.subheading}
        </p>
        <h2
          id={headingId}
          className="text-display-md font-semibold text-primary"
        >
          {header.title}
        </h2>
      </div>
      <p className="text-lg text-tertiary desktop:text-xl">
        {header.description}
      </p>
    </div>
  ) : null

  return (
    <section
      aria-labelledby={header ? headingId : undefined}
      aria-label={header ? undefined : "Content"}
      data-slot="content-simple"
      className={cn("bg-primary py-8xl desktop:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto max-w-[1280px] px-2xl tablet:px-3xl">
        {type === "simple-02" ? (
          <div className="flex flex-col gap-2xl desktop:flex-row desktop:items-start desktop:gap-8xl">
            <div className="flex flex-col gap-7xl desktop:flex-1 desktop:gap-6xl">
              {heading}
              <div className="border-t border-secondary pt-[31px] desktop:pb-[18px]">
                <Paragraphs items={LEFT_SHORT} />
              </div>
            </div>
            <Paragraphs items={RIGHT} />
          </div>
        ) : (
          <div className="flex flex-col gap-7xl desktop:gap-8xl">
            {heading ? (
              <div className="desktop:max-w-[768px]">{heading}</div>
            ) : null}
            <div className="flex flex-col gap-2xl desktop:flex-row desktop:items-start desktop:gap-8xl">
              <Paragraphs items={LEFT} />
              <Paragraphs items={RIGHT_SHORT} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
