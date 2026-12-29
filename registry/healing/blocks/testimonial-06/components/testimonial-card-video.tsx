import * as React from "react"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"

import { cn } from "@/registry/healing/lib/utils"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
} from "@/registry/healing/ui/carousel"
import { Rating } from "@/registry/healing/ui/rating"

// Block testimonial-06 (Figma Testimonial section 1377:11884, type card-split-image): nền bg-primary, đệm trên dưới 96 (mobile 64),
// khung 1280 lề 20 (mobile 16). Thẻ bo 24 (mobile 16), cắt tràn: desktop cột chữ đệm 64 căn giữa dọc bên trái, ảnh 480 x 448 bên
// phải; mobile cột chữ đệm 40 24 ở trên, ảnh cao 280 ở dưới. Cột chữ: Rating md cách trích dẫn 24 (mobile 16), trích dẫn Display md
// Medium (36, mobile Display sm 24) căn trái; tên Text lg Semibold, chức danh Text md cách 4; chấm chuyển lg cách 32.
// Vùng chữ cao theo trích dẫn dài nhất: giữ các trích dẫn dài gần bằng nhau (3 dòng ở desktop) để thẻ cao đúng 448.
// Chấm chuyển là Carousel thật (mỗi trích dẫn một slide, APG carousel); ảnh đứng yên. Figma để gạch ngang dài trước tên; code bỏ.
// Ảnh là ô nền tối bg-primary-solid có nút phát video giữa ảnh (Figma .Video overlay action: nút tròn 64 kiểu overlay,
// giống Video player); nút là liên kết tới video (videoHref). Thay ô nền bằng ảnh thật khi dùng.
// theme default: thẻ bg-secondary; theme brand: thẻ bg-brand-section, chữ on-brand (nền section vẫn bg-primary như Figma),
// sao ghim giao diện tối (vàng sáng, đủ 3:1 trên nền đậm).

type Testimonial = { quote: string; name: string; role: string }

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Love the simplicity of the service and the prompt customer support. We can’t imagine working without it.",
    name: "Renee Wells",
    role: "Product Designer, Quotient",
  },
  {
    quote:
      "We shipped our new dashboard in half the time. The components just work and the docs are great.",
    name: "Mathilde Lewis",
    role: "Product Manager, Sisyphus",
  },
  {
    quote:
      "Accessibility used to be an afterthought. Now it is built in, and our audits are much cleaner.",
    name: "Kelly Williams",
    role: "Engineering Lead, Layers",
  },
]

type TestimonialCardVideoProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  testimonials?: Testimonial[]
  videoHref?: string
}

export function TestimonialCardVideo({
  theme = "default",
  testimonials = TESTIMONIALS,
  videoHref = "#video",
  className,
  ...props
}: TestimonialCardVideoProps) {
  const brand = theme === "brand"
  return (
    <section
      data-slot="testimonial-card-video"
      data-theme={theme}
      aria-label={props["aria-label"] ?? "Testimonials"}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div
          className={cn(
            "flex flex-col overflow-hidden rounded-2xl desktop:flex-row desktop:items-center desktop:rounded-4xl print:overflow-clip forced-colors:border",
            brand ? "bg-brand-section" : "bg-secondary"
          )}
        >
          <div className="min-w-0 flex-1 px-4xl py-6xl desktop:p-8xl">
            <Carousel
              size="lg"
              loop
              aria-label="Testimonials"
              className="gap-y-5xl [&_[data-slot=carousel-content]]:bg-transparent"
            >
              <CarouselContent>
                {testimonials.map((t) => (
                  <CarouselItem key={t.name}>
                    <figure className="flex flex-col gap-5xl">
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
                          <p>{t.quote}</p>
                        </blockquote>
                      </div>
                      <figcaption className="flex flex-col gap-xs">
                        <span
                          className={cn(
                            "text-lg font-semibold",
                            brand ? "text-primary-on-brand" : "text-primary"
                          )}
                        >
                          {t.name}
                        </span>
                        <span
                          className={cn(
                            "text-md",
                            brand ? "text-tertiary-on-brand" : "text-tertiary"
                          )}
                        >
                          {t.role}
                        </span>
                      </figcaption>
                    </figure>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselIndicators
                surface={brand ? "on-brand" : "default"}
                className="-ms-sm justify-self-start"
              />
            </Carousel>
          </div>
          <div className="relative flex h-[280px] shrink-0 items-center justify-center bg-primary-solid desktop:h-[448px] desktop:w-[480px] print:break-inside-avoid forced-colors:border-t forced-colors:outline-none! desktop:forced-colors:border-s desktop:forced-colors:border-t-0">
            <a
              href={videoHref}
              aria-label="Watch video"
              className={cn(
                buttonVariants({ hierarchy: "overlay", size: null }),
                "size-16 rounded-full [&>svg]:size-5"
              )}
            >
              <MediaPlayIcon aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
