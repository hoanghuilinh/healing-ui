import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Block metrics-08 (Figma Metrics section 1369:702, type split-image-02): đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// Desktop: ảnh 664 x 560 bên trái, cột chữ 512 bên phải cách 64, giữa theo chiều dọc: dòng phụ Text md Semibold brand cách tiêu đề 12,
// tiêu đề Display lg Semibold 48, mô tả Text xl cách 20; cách 64 là lưới 2 x 2 số liệu căn trái (cột 240 cách 32, hàng cách 48):
// số Display xl Semibold 60, nhãn Text lg Semibold cách 12.
// Mobile (Figma): đầu, số liệu xếp dọc cách 32 (số 48), rồi ảnh cao 280 ở cuối; các khối cách 48.
// Figma desktop có tiêu đề khác ("Build great products, faster than ever") và không có mô tả; code dùng một nội dung cho mọi
// breakpoint, cao desktop vẫn khớp vì cột chữ nằm giữa ảnh 560.
// Ảnh là ô nền bg-tertiary; thay bằng <img> khi có ảnh thật. theme brand: nền bg-brand-section, chữ on-brand, ô ảnh bg-brand-section-subtle.

type Metric = { value: string; label: string }

const METRICS: Metric[] = [
  { value: "400+", label: "Projects completed" },
  { value: "600%", label: "Return on investment" },
  { value: "10k", label: "Global downloads" },
  { value: "200+", label: "5-star reviews" },
]

type MetricsImageLeftProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsImageLeft({
  theme = "default",
  subheading = "Launch faster",
  title = "Build something great",
  description = "Everything you need to build modern UI and great products. We’ve done all the heavy lifting so you don’t have to, the perfect starting point for any project.",
  metrics = METRICS,
  className,
  ...props
}: MetricsImageLeftProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-image-left"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn(
        "py-8xl tablet:py-10xl desktop:print:py-7xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:gap-8xl">
        <div
          aria-hidden
          className={cn(
            "order-last h-[280px] w-full tablet:h-[400px] desktop:order-first desktop:h-[560px] desktop:flex-1",
            brand ? "bg-brand-section-subtle" : "bg-tertiary"
          )}
        />
        <div className="flex flex-col gap-7xl tablet:gap-8xl desktop:w-[512px] desktop:shrink-0">
          <div className="flex flex-col gap-2xl tablet:gap-3xl">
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
                  "text-display-md font-semibold desktop:text-display-lg",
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
          <ul className="grid gap-5xl tablet:grid-cols-2 tablet:gap-y-7xl">
            {metrics.map((metric) => (
              <li
                key={metric.label}
                className="flex flex-col-reverse gap-xl print:break-inside-avoid"
              >
                {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc nhãn trước số; số vẫn hiện bên trên. */}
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
                    "text-display-2xl font-semibold desktop:text-display-xl",
                    brand ? "text-primary-on-brand" : "text-brand-tertiary-alt"
                  )}
                >
                  <bdi>{metric.value}</bdi>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
