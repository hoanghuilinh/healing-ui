import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Block metrics-03 (Figma Metrics section 1369:702, type minimal-centered-text): chỉ có dải số liệu, không tiêu đề.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Từ tablet: dải có vạch trên và dưới 1 px (border-secondary, brand
// border-brand), đệm trên dưới 64; 4 số liệu chia đều cách 16. Số Display xl Semibold 60 (dưới desktop Display 2xl: mobile 48, tablet 60), nhãn Text lg Semibold cách 12,
// căn giữa. Mobile xếp dọc cách 32, không vạch. Tablet 2 cột. theme brand: nền bg-brand-section, chữ on-brand.

type Metric = { value: string; label: string }

const METRICS: Metric[] = [
  { value: "400+", label: "Projects completed" },
  { value: "600%", label: "Return on investment" },
  { value: "10k", label: "Global downloads" },
  { value: "200+", label: "5-star reviews" },
]

type MetricsMinimalProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  metrics?: Metric[]
}

export function MetricsMinimal({
  theme = "default",
  metrics = METRICS,
  className,
  ...props
}: MetricsMinimalProps) {
  const brand = theme === "brand"
  return (
    <section
      data-slot="metrics-minimal"
      data-theme={theme}
      aria-label={props["aria-label"] ?? "Metrics"}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <ul
          className={cn(
            "grid gap-5xl tablet:grid-cols-2 tablet:gap-2xl tablet:py-8xl desktop:grid-cols-4",
            // Vạch trên dưới vẽ bằng bóng inset (nét bên trong như Figma), không cộng 2 px vào chiều cao.
            brand
              ? "tablet:shadow-[inset_0_1px_0_var(--color-border-brand),inset_0_-1px_0_var(--color-border-brand)] forced-colors:tablet:border-y forced-colors:tablet:border-[Highlight]"
              : "tablet:shadow-[inset_0_1px_0_var(--color-border-secondary),inset_0_-1px_0_var(--color-border-secondary)] forced-colors:tablet:border-y"
          )}
        >
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-col-reverse gap-xl text-center print:break-inside-avoid"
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
                  brand ? "text-primary-on-brand" : "text-primary"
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
