import * as React from "react"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block metrics-02 (Figma Metrics section 1369:702, type simple-centered-text): đệm trên dưới 96 (mobile 64), hai khối cách 64
// (mobile 48), khung 1280 lề 20 (mobile 16). Đầu căn giữa, rộng tối đa 768: Featured icon xl (default brand soft, brand solid) cách
// tiêu đề 24 (mobile 16), tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Số liệu (.Metrics section item centered-with-supporting-text): desktop 3 cột trong khung 768, cách vạch dọc 1 px hai bên 16
// (border-secondary, brand border-brand); số Display xl Semibold 60 (dưới desktop Display 2xl: mobile 48, tablet 60), nhãn Text lg Semibold cách 12, căn giữa.
// Mobile xếp dọc cách 32, không vạch. theme brand: nền bg-brand-section, chữ on-brand.

type Metric = { value: string; label: string }

const METRICS: Metric[] = [
  { value: "400+", label: "Projects completed" },
  { value: "600%", label: "Return on investment" },
  { value: "10k", label: "Global downloads" },
]

type MetricsCenteredProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsCentered({
  theme = "default",
  title = "Build something great",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsCenteredProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-centered"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col items-center gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl tablet:gap-4xl">
            <FeaturedIcon
              size="xl"
              color="brand"
              type={brand ? "solid" : "soft"}
            >
              <BoltSpeedIcon />
            </FeaturedIcon>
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
        <ul className="flex w-full max-w-[768px] flex-col gap-5xl tablet:flex-row tablet:gap-0">
          {metrics.map((metric, index) => (
            <li
              key={metric.label}
              className={cn(
                "flex flex-1 flex-col-reverse gap-xl text-center print:break-inside-avoid max-tablet:print:basis-auto",
                index > 0 &&
                  (brand
                    ? "tablet:ms-2xl tablet:border-s tablet:border-brand tablet:ps-2xl"
                    : "tablet:ms-2xl tablet:border-s tablet:border-secondary tablet:ps-2xl")
              )}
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
