import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block metrics-01 (Figma Metrics section 1369:702, type simple-accent-line): đệm trên dưới 96 (mobile 64), hai khối cách 64
// (mobile 48), khung 1280 lề 20 (mobile 16). Đầu: Featured icon xl (default gray modern, brand solid) cách tiêu đề 24 (mobile 16),
// tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16), tối đa 768, căn giữa.
// Số liệu (.Metrics section item small-accent-line): desktop 4 cột cách 32, vạch trái 2 và đệm trái 24, số 48 Semibold (Display lg desktop; mobile Figma vẫn 48 nên dùng Display 2xl, bản mobile của token đó là 48),
// nhãn Text lg Semibold cách 4, link md có mũi tên cách 16. Mobile xếp dọc cách 40, vạch trên 2 và đệm trên 16, link ở góc trên bên phải.
// Vạch vẽ bằng bóng inset (nét bên trong như Figma) để không cộng vào kích thước. Tablet 2 cột.
// theme brand: nền bg-brand-section, vạch border-brand, chữ on-brand.

type Metric = { value: string; label: string; action: string; href: string }

const METRICS: Metric[] = [
  { value: "400+", label: "Projects completed", action: "View projects", href: "#projects" },
  { value: "600%", label: "Return on investment", action: "Learn more", href: "#roi" },
  { value: "10k", label: "Global downloads", action: "Download now", href: "#download" },
  { value: "200+", label: "5-star reviews", action: "View reviews", href: "#reviews" },
]

type MetricsSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsSection({
  theme = "default",
  title = "Build something great",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsSectionProps) {
  const brand = theme === "brand"
  return (
    <section data-theme={theme} className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl tablet:gap-4xl">
            <FeaturedIcon size="xl" color={brand ? "brand" : "gray"} type={brand ? "solid" : "modern"}>
              <BoltSpeedIcon />
            </FeaturedIcon>
            <h2 className={cn("text-display-md font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>{title}</h2>
          </div>
          <p className={cn("text-lg tablet:text-xl", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{description}</p>
        </div>
        <ul className="grid gap-6xl tablet:grid-cols-2 tablet:gap-5xl desktop:grid-cols-4">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className={cn(
                "flex flex-wrap items-start justify-between gap-2xl pt-2xl tablet:flex-col tablet:flex-nowrap tablet:items-start tablet:justify-start tablet:pt-0 tablet:ps-4xl print:break-inside-avoid",
                brand
                  ? "shadow-[inset_0_2px_0_var(--color-border-brand)] forced-colors:border-t-2 forced-colors:border-[Highlight] tablet:shadow-[inset_2px_0_0_var(--color-border-brand)] rtl:tablet:shadow-[inset_-2px_0_0_var(--color-border-brand)] forced-colors:tablet:border-t-0 forced-colors:tablet:border-s-2"
                  : "shadow-[inset_0_2px_0_var(--color-fg-brand-primary-alt)] forced-colors:border-t-2 forced-colors:border-[Highlight] tablet:shadow-[inset_2px_0_0_var(--color-fg-brand-primary-alt)] rtl:tablet:shadow-[inset_-2px_0_0_var(--color-fg-brand-primary-alt)] forced-colors:tablet:border-t-0 forced-colors:tablet:border-s-2"
              )}
            >
              {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc "Projects completed, 400+"; số vẫn hiện bên trên. */}
              <div className="flex max-w-full flex-1 basis-32 flex-col-reverse gap-xs tablet:flex-none">
                <p className={cn("text-lg font-semibold", brand ? "text-tertiary-on-brand" : "text-primary")}>{metric.label}</p>
                <p className={cn("text-display-2xl font-semibold tablet:text-display-lg", brand ? "text-primary-on-brand" : "text-brand-tertiary-alt")}>
                  <bdi>{metric.value}</bdi>
                </p>
              </div>
              <Link size="md" hierarchy={brand ? "white" : "color"} href={metric.href} iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />} className="shrink-0">
                {metric.action}
                <span className="sr-only">: {metric.label.toLowerCase()}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
