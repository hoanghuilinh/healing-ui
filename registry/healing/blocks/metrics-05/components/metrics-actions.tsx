import * as React from "react"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block metrics-05 (Figma Metrics section 1369:702, type simple-with-actions-01): đệm trên dưới 96 (mobile 64), khung 1280 lề 20
// (mobile 16). Desktop: hàng đầu có tiêu đề (Display md Semibold, mô tả Text xl cách 20, rộng tối đa 768) bên trái và hai nút xl
// (secondary "Demo", primary "Get started", cách 12) bên phải; cách 64 là 4 số liệu căn trái cách 32: số Display xl Semibold 60,
// nhãn Text lg Semibold cách 12, mô tả Text md cách 4. Tablet 2 cột.
// Mobile (Figma): số liệu căn giữa, chỉ số và nhãn (ẩn mô tả), số 48; hai nút xuống cuối, rộng hết, nút chính lên trên; các khối cách 48.
// Figma chỉ có theme default.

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
    description: "Our free UI kit has been downloaded over 100k times.",
  },
  {
    value: "200+",
    label: "5-star reviews",
    description: "We’re proud of our 5-star rating with over 200 reviews.",
  },
]

type MetricsActionsProps = React.ComponentProps<"section"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  metrics?: Metric[]
}

export function MetricsActions({
  title = "Build something great",
  description = "Everything you need to build modern UI and great products.",
  metrics = METRICS,
  className,
  ...props
}: MetricsActionsProps) {
  const headingId = React.useId()
  return (
    <section
      data-slot="metrics-actions"
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      {/* Lưới: mobile đầu, số liệu, nút; từ tablet nút lên cạnh đầu, số liệu xuống hàng hai. */}
      <div className="mx-auto grid w-full max-w-[1280px] gap-7xl px-2xl tablet:grid-cols-[1fr_auto] tablet:gap-x-5xl tablet:gap-y-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <h2
            id={headingId}
            className="text-display-md font-semibold text-primary"
          >
            {title}
          </h2>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="row-start-3 flex flex-col gap-xl tablet:col-start-2 tablet:row-start-1 tablet:flex-row-reverse tablet:items-start">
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
        <ul className="row-start-2 grid gap-5xl tablet:col-span-2 tablet:grid-cols-2 desktop:grid-cols-4">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-col-reverse gap-xl text-center tablet:text-start print:break-inside-avoid"
            >
              {/* Nhãn đứng trước số trong mã để trình đọc màn hình đọc nhãn trước số; số vẫn hiện bên trên. */}
              <div className="flex flex-col gap-xs">
                <p className="text-lg font-semibold text-primary">
                  {metric.label}
                </p>
                <p className="hidden text-md text-tertiary tablet:block print:block">
                  {metric.description}
                </p>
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
