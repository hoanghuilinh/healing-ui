import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Block metrics-07 (Figma Metrics section 1369:702, type split-image-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16),
// hai khối cách 64 (mobile 48). Đầu trái rộng tối đa 768: dòng phụ Text md Semibold brand (mobile sm) cách tiêu đề 12, tiêu đề
// Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16). Thân desktop: lưới 2 x 2 số liệu rộng 512 (cột 240 cách 32,
// hàng cách 64) giữa theo chiều dọc bên cạnh ảnh 664 x 560, cách 64. Mỗi số liệu căn giữa: số Display xl Semibold 60 (mobile 48),
// nhãn Text lg Semibold cách 12, mô tả Text md cách 4. Mobile: số liệu xếp dọc cách 32, ảnh cao 280 xuống cuối.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); thay bằng <img> khi có ảnh thật.
// theme brand: nền bg-brand-section, chữ on-brand, ô ảnh bg-brand-section-subtle.

type Metric = { value: string; label: string; description: string }

const METRICS: Metric[] = [
  {
    value: "400+",
    label: "Projects completed",
    description: "We’ve helped build over 400 amazing projects.",
  },
  {
    value: "600%",
    label: "Return on investment",
    description: "Our customers have reported an average of ~600% ROI.",
  },
  {
    value: "10k",
    label: "Global downloads",
    description: "Our free UI kit has been downloaded over 10k times.",
  },
  {
    value: "200+",
    label: "5-star reviews",
    description: "We’re proud of our 5-star rating with over 200 reviews.",
  },
]

type MetricsSplitImageProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsSplitImage({
  theme = "default",
  subheading = "Launch faster",
  title = "Build something great",
  description = "Everything you need to build modern UI and great products. We’ve done all the heavy lifting so you don’t have to, the perfect starting point for any project.",
  metrics = METRICS,
  className,
  ...props
}: MetricsSplitImageProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-split-image"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p
              className={cn(
                "text-sm font-semibold tablet:text-md",
                brand ? "text-secondary-on-brand" : "text-brand-secondary"
              )}
            >
              {subheading}
            </p>
            <h2
              id={headingId}
              className={cn(
                "text-display-md font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
          </div>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl max-desktop:print:block max-desktop:print:space-y-7xl">
          <ul className="grid gap-5xl tablet:grid-cols-2 tablet:gap-y-8xl desktop:w-[512px] desktop:shrink-0">
            {metrics.map((metric) => (
              <li
                key={metric.label}
                className="flex flex-col-reverse gap-xl text-center print:break-inside-avoid"
              >
                {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc nhãn trước số; số vẫn hiện bên trên. */}
                <div className="flex flex-col gap-xs">
                  <p
                    className={cn(
                      "text-lg font-semibold",
                      brand ? "text-primary-on-brand" : "text-primary"
                    )}
                  >
                    {metric.label}
                  </p>
                  <p
                    className={cn(
                      "text-md",
                      brand ? "text-tertiary-on-brand" : "text-tertiary"
                    )}
                  >
                    {metric.description}
                  </p>
                </div>
                <p
                  className={cn(
                    "text-display-2xl font-semibold desktop:text-display-xl",
                    brand ? "text-primary-on-brand" : "text-brand-tertiary-alt"
                  )}
                >
                  <bdi>{metric.value}</bdi>
                </p>
              </li>
            ))}
          </ul>
          <div
            aria-hidden
            className={cn(
              "h-[280px] w-full tablet:h-[400px] desktop:h-[560px] desktop:flex-1",
              brand ? "bg-brand-section-subtle" : "bg-tertiary"
            )}
          />
        </div>
      </div>
    </section>
  )
}
