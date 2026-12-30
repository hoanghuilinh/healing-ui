import * as React from "react"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { LinePattern } from "@/registry/healing/blocks/hero-19/components/line-pattern"

import { ScreenPlain } from "./screen-mockup"

// Block features-16 (Figma Features section 1344:104, type alternating-layout-02): như features-15 nhưng cột chữ không có dòng
// tích mà có hai Button xl (Demo secondary có icon phát, Learn more primary) cách 32; cột kia là khung bg-tertiary 572 x 400 có
// Screen mockup 3:2 cỡ sm 480 x 320 cách mép 40 (hàng chẵn sát phải) và Line pattern tràn ra ngoài khung (chỉ desktop).
// Mobile: khung xám tràn hai mép cao 276 (đệm 24), mockup 342 x 228 căn giữa. Figma ghi tên sản phẩm "Beacon" ở hàng 2: code đổi
// thành "our help widget". Figma chỉ có theme default.
type Row = {
  icon: React.ReactNode
  title: string
  description: string
  demoHref?: string
  href?: string
}

// Vị trí Line pattern so với khung xám từng hàng (Figma): hàng 1 dưới phải, hàng 2 dưới trái, hàng 3 trên phải.
const PATTERN = [
  "top-[88px] start-[370px]",
  "top-[88px] start-[-96px]",
  "top-[-96px] start-[370px]",
]

const ROWS: Row[] = [
  {
    icon: <MsgsIcon />,
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop. Leverage automation to move fast, while always giving customers a human, helpful experience.",
  },
  {
    icon: <BoltSpeedIcon />,
    title: "Deliver instant answers",
    description:
      "Keep your customers in the loop by embedding help articles right on your website. With our help widget, they never have to leave the page to find an answer.",
  },
  {
    icon: <SquareChartLineIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with Healing UI’s easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
]

type FeaturesAlternatingActionsProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  rows?: Row[]
}

export function FeaturesAlternatingActions({
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  rows = ROWS,
  className,
  ...props
}: FeaturesAlternatingActionsProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:gap-10xl print:block print:space-y-7xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        {rows.map((row, i) => (
          <div
            key={row.title}
            className="grid grid-cols-1 gap-6xl desktop:grid-cols-2 desktop:items-center desktop:gap-10xl"
          >
            <div className="flex flex-col gap-5xl">
              <div className="flex flex-col gap-3xl">
                <FeaturedIcon size="lg" color="brand" type="soft">
                  {row.icon}
                </FeaturedIcon>
                <div className="flex flex-col gap-md tablet:gap-2xl">
                  <h3 className="text-display-sm font-semibold text-primary">
                    {row.title}
                  </h3>
                  <p className="text-md text-tertiary tablet:text-lg">
                    {row.description}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-xl">
                <Button
                  size="xl"
                  hierarchy="secondary"
                  iconLeading={<CirclePlayIcon />}
                  render={<a href={row.demoHref ?? "#demo"} />}
                >
                  Demo
                </Button>
                <Button size="xl" render={<a href={row.href ?? "#"} />}>
                  Learn more
                  <span className="sr-only">
                    {" "}
                    about {row.title.toLowerCase()}
                  </span>
                </Button>
              </div>
            </div>
            <div
              className={cn(
                "relative -mx-2xl flex h-[276px] items-center justify-center bg-tertiary tablet:-mx-3xl desktop:mx-0 desktop:h-[400px] desktop:p-5xl print:break-inside-avoid",
                i % 2 === 1
                  ? "desktop:order-first desktop:justify-end"
                  : "desktop:justify-start"
              )}
            >
              <LinePattern
                className={cn(
                  "absolute hidden text-fg-brand-secondary opacity-20 desktop:block rtl:-scale-x-100",
                  PATTERN[i % PATTERN.length]
                )}
              />
              <ScreenPlain size="sm" shadow={false} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
