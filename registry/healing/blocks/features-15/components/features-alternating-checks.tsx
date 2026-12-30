import * as React from "react"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import { ScreenMockup } from "./screen-mockup"
// Block features-15 (Figma Features section 1344:104, type alternating-layout-01): chữ đầu căn giữa như features-08, cách 96
// (mobile 48) là 3 hàng cách 96 (mobile 48). Mỗi hàng desktop hai cột 572 cách 96: cột chữ giữa theo chiều dọc (Featured icon lg
// brand soft, cách 20 là tiêu đề Display sm và mô tả Text lg cách 16, mobile md cách 8; cách 32 là 3 dòng tích Check icon line
// brand 28 lùi vào 16, mobile 8, cách 20, mobile 16), cột kia là Modern screen mockup 763 x 512 tràn ra mép section (bị cắt),
// hàng chẵn đổi bên. Mobile: chữ trên, mockup 343 x 230 căn giữa cách 40. Figma chỉ có theme default.
type Row = {
  icon: React.ReactNode
  title: string
  description: string
  checks: string[]
}

const ROWS: Row[] = [
  {
    icon: <MsgsIcon />,
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.",
    checks: [
      "Leverage automation to move fast",
      "Always give customers a human to chat to",
      "Automate customer support and close leads faster",
    ],
  },
  {
    icon: <BoltSpeedIcon />,
    title: "Deliver instant answers",
    description:
      "An all-in-one customer service platform that helps you balance everything your customers need to be happy.",
    checks: [
      "Keep your customers in the loop with live chat",
      "Embed help articles right on your website",
      "Customers never have to leave the page to find an answer",
    ],
  },
  {
    icon: <SquareChartLineIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with Healing UI’s easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
    checks: [
      "Filter, export, and drilldown on the data quickly",
      "Save, schedule, and automate reports to your inbox",
      "Connect the tools you already use with 100+ integrations",
    ],
  },
]

type FeaturesAlternatingChecksProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  rows?: Row[]
}

export function FeaturesAlternatingChecks({
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  rows = ROWS,
  className,
  ...props
}: FeaturesAlternatingChecksProps) {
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
              <ul className="flex flex-col gap-2xl ps-md tablet:gap-3xl tablet:ps-2xl">
                {row.checks.map((check) => (
                  <li key={check} className="flex gap-xl">
                    <CircleCheckIcon
                      aria-hidden="true"
                      className="size-7 shrink-0 text-(--color-check-icon-fg-brand)"
                    />
                    <span className="pt-xxs text-md text-tertiary tablet:pt-0 tablet:text-lg">
                      {check}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={cn(
                "relative flex h-[230px] justify-center tablet:h-[430px] desktop:h-[512px] print:break-inside-avoid",
                i % 2 === 1 && "desktop:order-first"
              )}
            >
              <ScreenMockup
                className={cn(
                  "w-[343px] [--mockup-scale:0.282] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:absolute desktop:top-0 desktop:w-[763px] desktop:[--mockup-scale:0.6275]",
                  i % 2 === 1 ? "desktop:end-0" : "desktop:start-0"
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
