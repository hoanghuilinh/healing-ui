import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block cta-15 (Figma CTA section 1365:198726, type abstract-images): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Desktop: hai cột 588 cách 64 căn giữa dọc: trái là chữ (tiêu đề Display lg, mô tả Text xl cách 24) và hai nút xl cách 48; phải là
// cụm 5 ảnh đặt tự do 588x496. Mobile: tiêu đề Display sm, mô tả Text lg cách 16, nút xếp dọc tràn rộng (nút chính lên trên) cách 32;
// cách 64 là cụm ảnh 361x488 căn giữa, có ảnh tràn ra ngoài khung (section cắt phần tràn). Ảnh là ô nền bg-tertiary, chỉ để trang trí
// (aria-hidden); thay bằng ảnh thật. theme brand: nền bg-brand-section, chữ on-brand.
// Cắt bằng overflow-clip: với overflow-hidden, đổi chiều chữ lúc trang đang mở thì Chrome vẽ cả section lệch sang bên.

// Vị trí 5 ảnh của cụm (Figma Contents, mobile 361x488, desktop 588x496): trái, trên, rộng, cao.
const COLLAGE = [
  "start-[184px] top-0 h-[240px] w-[160px] desktop:start-[302px]",
  "start-[268px] top-[248px] h-[128px] w-[192px] desktop:start-[390px] desktop:top-[256px]",
  "-start-[100px] top-[248px] h-[128px] w-[192px] desktop:start-[6px] desktop:top-[256px]",
  "start-[100px] top-[248px] h-[240px] w-[160px] desktop:start-[214px] desktop:top-[256px]",
  "start-[16px] top-[80px] h-[160px] w-[160px] desktop:start-[126px]",
]

type CtaAbstractImagesProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export function CtaAbstractImages({
  theme = "default",
  title = "No long-term contracts. No catches.",
  description = "Start your 30-day free trial today.",
  primaryAction = (
    <Button size="xl" render={<a href="#signup" />}>
      Get started
    </Button>
  ),
  secondaryAction = (
    <Button size="xl" hierarchy="secondary" render={<a href="#learn-more" />}>
      Learn more
    </Button>
  ),
  className,
  ...props
}: CtaAbstractImagesProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      data-slot="cta-abstract-images"
      className={cn(
        "overflow-clip py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center">
        <div className="flex flex-col gap-5xl desktop:w-[588px] desktop:gap-7xl">
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <h2
              className={cn(
                "text-display-md font-semibold desktop:text-display-lg",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "text-lg tablet:text-xl",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row">
            {secondaryAction}
            {primaryAction}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative mx-auto h-[488px] w-[361px] shrink-0 desktop:mx-0 desktop:h-[496px] desktop:w-[588px]"
        >
          {COLLAGE.map((c, i) => (
            <div key={i} className={cn("absolute bg-tertiary", c)} />
          ))}
        </div>
      </div>
    </section>
  )
}
