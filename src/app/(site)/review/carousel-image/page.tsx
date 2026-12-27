"use client"

import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"

import spec from "../../../../../scripts/review/carousel-image.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/carousel-image.json.
// Figma tô ảnh; khung tạm thay ảnh bằng nền bg-tertiary để so được, nên slide ở đây để trống.
export default function CarouselImageReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const { size } = r.variants[0] as { size: "md" | "lg" }
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            <Carousel size={size} loop className="w-160">
              <CarouselContent>
                {[1, 2, 3, 4, 5].map((n) => (
                  <CarouselItem key={n} className="h-100" />
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
              <CarouselIndicators framed />
            </Carousel>
          </div>
        )
      })}
    </div>
  )
}
