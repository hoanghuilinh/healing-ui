import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"

// Block metrics-09 (Figma Metrics section 1369:702, type image-with-cards-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16), hai khối cách 64 (mobile 48). Đầu căn giữa rộng 768: Badge lg outline-pill brand cách tiêu đề 16, tiêu đề Display md
// Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16). Khối ảnh đệm 64 (mobile 32 24), trong là 3 thẻ kính cách 32 (mobile xếp dọc):
// nền đen 60% (overlay-control), viền trong trắng 30% (ring inset, Figma viền nằm trong), bo 16, đệm 24, làm mờ nền 24; chữ trắng căn giữa: số Display xl Semibold 60 (mobile 48),
// nhãn Text lg Semibold cách 12, mô tả Text md cách 4.
// Máy tính bảng (Figma không vẽ): ba cột đều nhau, đệm khối 24, cách 20, đệm ngang thẻ 16, số Display lg 48 để chữ không bị bóp.
// Ảnh là ô nền bg-primary-solid (tối, để chữ trắng đủ tương phản như trên ảnh mẫu); thay bằng ảnh thật khi dùng.
// Figma mobile có mô tả đầu dài hơn desktop; code dùng một nội dung. Figma chỉ có theme default.

type Metric = { value: string; label: string; description: string }

const METRICS: Metric[] = [
  {
    value: "400+",
    label: "Projects completed",
    description: "We’ve helped build over 400 projects with great companies.",
  },
  {
    value: "600%",
    label: "Return on investment",
    description: "Our customers have reported an average of ~600% ROI.",
  },
  {
    value: "10k",
    label: "Global downloads",
    description: "Our app has been downloaded over 10k times across the globe.",
  },
]

type MetricsImageCardsProps = React.ComponentProps<"section"> & {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsImageCards({
  badge = "Launch faster",
  title = "Build something great",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsImageCardsProps) {
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-image-cards"
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col items-center gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl">
            <Badge size="lg" type="outline-pill" color="brand">
              {badge}
            </Badge>
            <h2
              id={headingId}
              className="text-display-md font-semibold text-primary"
            >
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ul className="grid gap-5xl bg-primary-solid px-4xl py-5xl tablet:grid-cols-3 tablet:gap-3xl tablet:p-4xl desktop:gap-5xl desktop:p-8xl">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-col-reverse justify-end gap-xl rounded-2xl bg-overlay-control p-4xl text-center text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset tablet:px-2xl desktop:px-4xl print:break-inside-avoid"
            >
              {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc nhãn trước số; số vẫn hiện bên trên. */}
              <div className="flex flex-col gap-xs">
                <p className="text-lg font-semibold">{metric.label}</p>
                <p className="text-md">{metric.description}</p>
              </div>
              <p className="text-display-2xl font-semibold tablet:text-display-lg desktop:text-display-xl">
                <bdi>{metric.value}</bdi>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
