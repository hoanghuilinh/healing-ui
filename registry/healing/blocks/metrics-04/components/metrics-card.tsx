import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Block metrics-04 (Figma Metrics section 1369:702, type card-gray-light và card-brand-dark): nền section bg-primary, đệm trên dưới 96
// (mobile 64), khung 1280 lề 20 (mobile 16). Desktop: đầu căn giữa rộng 768 (tiêu đề Display md Semibold, mô tả Text xl cách 20),
// cách thẻ 64; thẻ bo 16 đệm 64, 3 số liệu chia đều cách 32. Mobile: đầu (vẫn căn giữa) nằm trong thẻ (đệm 40 24), tiêu đề cách số liệu 32, số liệu
// xếp dọc cách 32. Số Display xl Semibold 60 (dưới desktop Display 2xl: mobile 48, tablet 60), nhãn Text lg Semibold cách 12, căn giữa.
// theme default là card-gray-light (thẻ bg-secondary, số text-brand-tertiary-alt); theme brand là card-brand-dark (thẻ
// bg-brand-section, chữ on-brand; tiêu đề desktop vẫn chữ thường vì nằm ngoài thẻ).

type Metric = { value: string; label: string }

const METRICS: Metric[] = [
  { value: "400+", label: "Projects completed" },
  { value: "600%", label: "Return on investment" },
  { value: "10k", label: "Global downloads" },
]

type MetricsCardProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsCard({
  theme = "default",
  title = "Great products, faster than ever",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsCardProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  // Đầu mục: mobile nằm trong thẻ (chữ on-brand khi brand), desktop nằm ngoài thẻ (chữ thường).
  const titleColor = brand
    ? "text-primary-on-brand tablet:text-primary"
    : "text-primary"
  const descColor = brand
    ? "text-tertiary-on-brand tablet:text-tertiary"
    : "text-tertiary"
  return (
    <section
      data-slot="metrics-card"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1280px] flex-col gap-5xl rounded-2xl px-4xl py-6xl tablet:gap-8xl tablet:rounded-none tablet:bg-transparent tablet:p-0",
          brand ? "bg-brand-section" : "bg-secondary",
          "max-tablet:mx-2xl max-tablet:w-auto tablet:px-3xl"
        )}
      >
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <h2
            id={headingId}
            className={cn("text-display-md font-semibold", titleColor)}
          >
            {title}
          </h2>
          <p className={cn("text-lg tablet:text-xl", descColor)}>
            {description}
          </p>
        </div>
        <ul
          className={cn(
            "flex flex-col gap-5xl tablet:flex-row tablet:rounded-2xl tablet:p-8xl",
            brand ? "tablet:bg-brand-section" : "tablet:bg-secondary"
          )}
        >
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-1 flex-col-reverse gap-xl text-center print:break-inside-avoid max-tablet:print:basis-auto"
            >
              {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc "Projects completed, 400+"; số vẫn hiện bên trên. */}
              <p
                className={cn(
                  "text-lg font-semibold",
                  brand ? "text-tertiary-on-brand" : "text-primary"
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
    </section>
  )
}
