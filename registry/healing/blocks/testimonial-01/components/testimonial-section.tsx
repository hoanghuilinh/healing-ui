"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Carousel, CarouselContent, CarouselIndicators, CarouselItem } from "@/registry/healing/ui/carousel"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-01 (Figma Testimonial section 1377:11884, type simple-centered-01): đệm trên dưới 96 (mobile 64), khung 1280
// lề 20 (mobile 16), chữ giữa tối đa 1024. Trích dẫn Display md Medium (36, mobile 30) cách phần tên 32; Avatar xl rounded cách
// tên 16; tên Text lg Semibold, chức danh Text md cách 4; Rating md (5 sao) cách 16. Chấm chuyển (Pagination dot group lg) cách 40.
// Dùng Carousel (APG: region, mỗi trích dẫn là slide "1 of 3", chấm là nút) thay cho chấm tĩnh trong Figma; vùng cuộn bỏ nền
// bg-tertiary mặc định (dành cho ảnh) để chữ nằm thẳng trên nền section.
// Các trích dẫn nên dài gần bằng nhau: vùng cuộn cao theo trích dẫn dài nhất.
// theme brand: nền bg-brand-section, chữ on-brand, sao ghim giao diện tối (vàng sáng, đủ 3:1 trên nền đậm).

type Testimonial = { quote: string; name: string; role: string; initials: string }

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Love the simplicity of the service and the prompt customer support. We can’t imagine working without it.",
    name: "Caitlyn King",
    role: "Head of Design, Layers",
    initials: "CK",
  },
  {
    quote: "We shipped our new dashboard in half the time. The components just work, and the docs are excellent.",
    name: "Mathilde Lewis",
    role: "Product Manager, Sisyphus",
    initials: "ML",
  },
  {
    quote: "Accessibility used to be an afterthought for us. Now it comes built in, and our audits are cleaner.",
    name: "Kelly Williams",
    role: "Engineering Lead, Quotient",
    initials: "KW",
  },
]

type TestimonialSectionProps = Omit<React.ComponentProps<"section">, "children"> & {
  theme?: "default" | "brand"
  testimonials?: Testimonial[]
}

export function TestimonialSection({ theme = "default", testimonials = TESTIMONIALS, className, ...props }: TestimonialSectionProps) {
  const brand = theme === "brand"
  return (
    <section data-theme={theme} className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <Carousel size="lg" loop aria-label="Testimonials" className="mx-auto max-w-[1024px] gap-y-6xl [&_[data-slot=carousel-content]]:bg-transparent">
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name}>
                <figure className="flex flex-col items-center gap-5xl text-center">
                  <blockquote className={cn("text-display-md font-medium", brand ? "text-primary-on-brand" : "text-primary")}>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption className="flex flex-col items-center gap-2xl">
                    <Avatar size="xl" shape="rounded" color="brand">
                      <AvatarFallback>{t.initials}</AvatarFallback>
                    </Avatar>
                    <span className="flex flex-col gap-xs">
                      <span className={cn("text-lg font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{t.name}</span>
                      <span className={cn("text-md", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{t.role}</span>
                    </span>
                    <Rating data-theme={brand ? "dark" : undefined} value={5} size="md" showValue={false} label="Rated 5 out of 5" />
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselIndicators surface={brand ? "on-brand" : "default"} />
        </Carousel>
      </div>
    </section>
  )
}
