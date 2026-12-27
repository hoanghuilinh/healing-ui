"use client"

import ImageIcon from "@healing-icons/react/outline/image"

import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"

import spec from "../../../../../scripts/review/carousel.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/carousel.json.
// 5 slide như Figma (5 chấm); loop để nút Trước không mờ ở slide đầu.
export default function CarouselReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const { size, controls } = r.variants[0] as { size: "md" | "lg"; controls: string }
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            <Carousel size={size} loop className="w-160">
              <CarouselContent>
                {[1, 2, 3, 4, 5].map((n) => (
                  <CarouselItem key={n} className="flex h-100 items-center justify-center">
                    <ImageIcon aria-hidden className="size-12 text-fg-quaternary" />
                  </CarouselItem>
                ))}
              </CarouselContent>
              {controls !== "dots" ? (
                <>
                  <CarouselPrevious />
                  <CarouselNext />
                </>
              ) : null}
              {controls !== "arrows" ? <CarouselIndicators /> : null}
            </Carousel>
          </div>
        )
      })}
    </div>
  )
}
