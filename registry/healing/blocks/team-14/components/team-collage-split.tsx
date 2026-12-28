import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block team-14 (Figma Team section 1497:249247, type image-collage-02): desktop hai cột 588 cách 64 căn giữa: trái là đầu trang (dòng phụ,
// tiêu đề Display md, mô tả Text xl, cách 32 hai nút xl "Read our principles", "We’re hiring!"), phải là cụm 5 ảnh đặt tự do 588x496.
// Mobile: đầu trang (tiêu đề Display sm, mô tả Text lg, nút xếp dọc full rộng, nút chính lên trên), cách 64 cụm ảnh 361x488 căn giữa, có ảnh
// tràn ra ngoài khung (section cắt phần tràn). Ảnh là ô nền bg-tertiary, chỉ để trang trí (aria-hidden); thay bằng ảnh thật.
// Cắt bằng overflow-clip: với overflow-hidden, đổi chiều chữ lúc trang đang mở thì Chrome vẽ cả section lệch sang bên.

// Vị trí 5 ảnh của cụm (Figma Contents, mobile 361x488, desktop 588x496): trái, trên, rộng, cao.
const COLLAGE = [
  "start-[184px] top-0 h-[240px] w-[160px] desktop:start-[302px]",
  "start-[268px] top-[248px] h-[176px] w-[192px] desktop:start-[390px] desktop:top-[256px]",
  "-start-[100px] top-[248px] h-[192px] w-[192px] desktop:start-[6px] desktop:top-[256px]",
  "start-[100px] top-[248px] h-[240px] w-[160px] desktop:start-[214px] desktop:top-[256px]",
  "start-[16px] top-[80px] h-[160px] w-[160px] desktop:start-[126px]",
]

type TeamCollageSplitProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
}

export function TeamCollageSplit({
  subheading = "Join our team",
  title = "We’re just getting started",
  description = "Our philosophy is simple: hire a team of diverse, passionate people and foster a culture that empowers you to do your best work.",
  className,
  ...props
}: TeamCollageSplitProps) {
  const id = React.useId()
  const headingId = `${id}-title`
  return (
    <section
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      data-slot="team-collage-split"
      className={cn(
        "overflow-clip bg-primary py-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:justify-center desktop:gap-8xl">
        <div className="flex flex-col gap-5xl desktop:w-[588px]">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                {subheading}
              </p>
              <h2
                id={headingId}
                className="text-display-md font-semibold text-primary"
              >
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col-reverse gap-xl tablet:w-auto tablet:flex-row tablet:flex-wrap">
            <Button
              size="xl"
              hierarchy="secondary"
              render={<a href="#principles" />}
            >
              Read our principles
            </Button>
            <Button size="xl" render={<a href="#careers" />}>
              We’re hiring!
            </Button>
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
