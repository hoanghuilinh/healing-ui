import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CircleChartLineIcon from "@healing-icons/react/outline/circle-chart-line"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import CloudDownloadIcon from "@healing-icons/react/outline/cloud-download"
import Sparkle2Icon from "@healing-icons/react/outline/sparkle-2"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block metrics-06 (Figma Metrics section 1369:702, type simple-with-actions-02): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Desktop hai cột cách 64: trái là tiêu đề (Display md Semibold, mô tả Text xl cách 20) và hai nút xl cách 32 (secondary
// "Demo", primary "Get started"); phải là lưới 2 x 2 số liệu cách ngang 32, dọc 48. Mỗi số liệu (.Metrics section item
// small-featured-icon): Featured icon lg brand soft lùi xuống 4, cách 16; số Display lg Semibold 48, nhãn Text lg Semibold cách 4.
// Mobile: số liệu xếp dọc cách 40, icon md 40 ở trên căn giữa, chữ căn giữa; hai nút xuống cuối rộng hết, nút chính lên trên;
// các khối cách 48. Figma chỉ có theme default.

type Metric = { icon: React.ReactNode; value: string; label: string }

const METRICS: Metric[] = [
  { icon: <BoltIcon />, value: "400+", label: "Projects completed" },
  {
    icon: <CircleChartLineIcon />,
    value: "600%",
    label: "Return on investment",
  },
  { icon: <CloudDownloadIcon />, value: "10k", label: "Global downloads" },
  { icon: <Sparkle2Icon />, value: "200+", label: "5-star reviews" },
]

type MetricsIconsProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsIcons({
  title = "Build something great",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsIconsProps) {
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-icons"
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      {/* Lưới: mobile đầu, số liệu, nút; desktop cột trái đầu và nút (hàng hai giãn hết phần thừa), cột phải số liệu. */}
      <div className="mx-auto grid w-full max-w-[1280px] gap-7xl px-2xl tablet:px-3xl desktop:grid-cols-2 desktop:grid-rows-[auto_1fr] desktop:gap-x-8xl desktop:gap-y-5xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl">
          <h2
            id={headingId}
            className="text-display-md font-semibold text-primary"
          >
            {title}
          </h2>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="row-start-3 flex flex-col gap-xl tablet:flex-row-reverse tablet:justify-end desktop:row-start-2 desktop:self-start">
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
        <ul className="row-start-2 grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-7xl desktop:col-start-2 desktop:row-span-2 desktop:row-start-1 desktop:print:break-inside-avoid">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-col items-center gap-2xl text-center tablet:flex-row tablet:flex-wrap tablet:items-start tablet:text-start print:break-inside-avoid"
            >
              <FeaturedIcon
                size="lg"
                color="brand"
                type="soft"
                className="size-10 shrink-0 tablet:mt-xs tablet:size-12 [&_svg]:size-5 tablet:[&_svg]:size-6"
              >
                {metric.icon}
              </FeaturedIcon>
              {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc nhãn trước số; số vẫn hiện bên trên. */}
              <div className="flex flex-col-reverse gap-xs tablet:flex-1 tablet:basis-0">
                <p className="text-lg font-semibold text-primary">
                  {metric.label}
                </p>
                <p className="text-display-2xl font-semibold text-brand-tertiary-alt tablet:text-display-lg">
                  <bdi>{metric.value}</bdi>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
