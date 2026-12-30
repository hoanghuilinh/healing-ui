import * as React from "react"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block metrics-10 (Figma Metrics section 1369:702, type image-with-cards-02, Figma chỉ có theme brand): nửa trên nền bg-brand-section
// đệm trên 96 dưới 160 (mobile 64, 112): đầu căn giữa rộng 768 (dòng phụ Text md Semibold cách 12, tiêu đề Display md Semibold, mô tả
// Text xl cách 20, chữ on-brand) và hai nút xl cách 32 (secondary "Demo", primary "Get started"; mobile rộng hết, nút chính lên trên).
// Nửa dưới nền bg-primary, đệm dưới 96 (mobile 64): khối ảnh kéo lên đè nền brand 96 (mobile 64), đệm 64 (mobile 32 24), trong là 3 thẻ
// kính sáng cách 32: nền alpha-white-80, viền trong alpha-white-60 (ring inset), bo 16, đệm 24, làm mờ nền 16. Thẻ luôn sáng nên đặt data-theme="light" (khai báo lại token sáng cho khung con)
// (chữ token text-primary, text-tertiary không đổi sang màu tối ở dark mode): số Display xl Semibold 60 (mobile 48) text-brand-tertiary-alt,
// nhãn Text lg Semibold cách 12, mô tả Text md cách 4. Ảnh là ô nền bg-tertiary; thay bằng ảnh thật khi dùng.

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

type MetricsBrandImageCardsProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsBrandImageCards({
  subheading = "Launch faster",
  title = "Build something great",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsBrandImageCardsProps) {
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-brand-image-cards"
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn("bg-primary pb-8xl tablet:pb-10xl", className)}
      {...props}
    >
      <div className="bg-brand-section pt-8xl pb-[112px] tablet:pt-10xl tablet:pb-[160px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-5xl px-2xl text-center tablet:px-3xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-secondary-on-brand tablet:text-md">
                {subheading}
              </p>
              <h2
                id={headingId}
                className="text-display-md font-semibold text-primary-on-brand"
              >
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary-on-brand tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-xl tablet:w-auto tablet:flex-row-reverse">
            <Button size="xl" render={<a href="#get-started" />}>
              Get started
            </Button>
            <Button
              size="xl"
              hierarchy="secondary"
              iconLeading={<CirclePlayIcon />}
              render={<a href="#demo" />}
            >
              Demo
            </Button>
          </div>
        </div>
      </div>
      <div className="mx-auto -mt-8xl w-full max-w-[1280px] px-2xl tablet:-mt-10xl tablet:px-3xl">
        <ul className="flex flex-col gap-5xl bg-tertiary px-4xl py-5xl tablet:p-8xl desktop:flex-row">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              data-theme="light"
              className="flex flex-1 flex-col-reverse gap-xl rounded-2xl bg-alpha-white-80 p-4xl text-center ring-1 ring-alpha-white-60 backdrop-blur-md ring-inset print:break-inside-avoid forced-colors:ring-[CanvasText]"
            >
              {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc nhãn trước số; số vẫn hiện bên trên. */}
              <div className="flex flex-col gap-xs">
                <p className="text-lg font-semibold text-primary">
                  {metric.label}
                </p>
                <p className="text-md text-tertiary">{metric.description}</p>
              </div>
              <p className="text-display-2xl font-semibold text-brand-tertiary-alt desktop:text-display-xl">
                <bdi>{metric.value}</bdi>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
