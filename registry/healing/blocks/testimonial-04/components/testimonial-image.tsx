import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-04 (Figma Testimonial section 1377:11884, type simple-left-aligned): đệm trên dưới 96 (mobile 64), khung 1280
// lề 20 (mobile 16). Desktop: ảnh vuông 328 bo 16 bên trái, khối chữ căn trái rộng 768 dạt về mép phải khung (Figma space-between), canh đỉnh với ảnh.
// Mobile: ảnh 200 ở trên, cách 40 là khối chữ. Khối chữ: Rating md (5 sao) cách trích dẫn 24 (mobile 16), trích dẫn Display md
// Medium (36, mobile Display sm 24) cách tên 32, tên Text lg Semibold, chức danh Text md cách 4.
// Figma để gạch ngang dài trước tên; code bỏ (luật chữ của dự án). Ảnh là ô nền bg-tertiary; thay bằng ảnh thật khi dùng.
// theme brand: nền bg-brand-section, chữ on-brand, ô ảnh bg-brand-section-subtle, sao ghim giao diện tối (vàng sáng, đủ 3:1 trên nền đậm).

type TestimonialImageProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  quote?: React.ReactNode
  name?: React.ReactNode
  role?: React.ReactNode
}

export function TestimonialImage({
  theme = "default",
  quote = "Love the simplicity of the service and the prompt customer support. We can’t imagine working without it.",
  name = "Mathilde Lewis",
  role = "Head of Design, Layers",
  className,
  ...props
}: TestimonialImageProps) {
  const brand = theme === "brand"
  return (
    <section
      data-slot="testimonial-image"
      data-theme={theme}
      aria-label={props["aria-label"] ?? "Testimonial"}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-10xl">
        <div
          aria-hidden
          className={cn(
            "size-[200px] shrink-0 rounded-2xl desktop:size-[328px]",
            brand ? "bg-brand-section-subtle" : "bg-tertiary"
          )}
        />
        <figure className="flex max-w-[768px] flex-col gap-5xl desktop:w-[768px] print:break-inside-avoid">
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <Rating
              data-theme={brand ? "dark" : undefined}
              value={5}
              size="md"
              showValue={false}
              label="Rated 5 out of 5"
            />
            <blockquote
              className={cn(
                "text-display-sm font-medium desktop:text-display-md",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              <p>{quote}</p>
            </blockquote>
          </div>
          <figcaption className="flex flex-col gap-xs">
            <span
              className={cn(
                "text-lg font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {name}
            </span>
            <span
              className={cn(
                "text-md",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {role}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
