import * as React from "react"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"
import CheckIcon from "@healing-icons/react/outline/check"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
// Block features-17 (Figma Features section 1344:104, type alternating-layout-04): chữ đầu căn giữa như features-15, cách 96
// (mobile 48) là 3 hàng cách 96 (mobile 48) tràn hết bề ngang. Desktop mỗi hàng chia đôi: nửa chữ đệm trên dưới 96, cột chữ 512
// (lề 20) sát phía ảnh cách 64, như features-15 nhưng Check icon loại default (nền bg-brand-primary, dấu tích brand); nửa kia
// là ảnh 720 x 560 sát mép trang, hàng chẵn đổi bên. Mobile: chữ trên, ảnh cao 240 cách 40.
// Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào registry); thay bằng <img> khi có ảnh thật. Figma chỉ có theme default.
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

type FeaturesAlternatingImagesProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  rows?: Row[]
}

export function FeaturesAlternatingImages({
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  rows = ROWS,
  className,
  ...props
}: FeaturesAlternatingImagesProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col px-2xl tablet:px-3xl">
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
      </div>
      <div className="mt-7xl flex flex-col gap-7xl desktop:mt-10xl desktop:gap-10xl print:block print:space-y-7xl">
        {rows.map((row, i) => (
          <div
            key={row.title}
            className="grid gap-6xl desktop:grid-cols-2 desktop:items-center desktop:gap-0"
          >
            <div
              className={cn(
                "flex px-2xl tablet:px-3xl desktop:py-10xl desktop:print:py-7xl",
                i % 2 === 1
                  ? "desktop:justify-start desktop:ps-8xl desktop:pe-0"
                  : "desktop:justify-end desktop:ps-0 desktop:pe-8xl"
              )}
            >
              <div className="w-full desktop:w-[512px] desktop:px-3xl">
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
                        <span
                          aria-hidden="true"
                          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-primary text-(--color-check-icon-fg-brand)"
                        >
                          <CheckIcon className="size-4.5" />
                        </span>
                        <span className="pt-xxs text-md text-tertiary tablet:pt-0 tablet:text-lg">
                          {check}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div
              className={cn(
                "px-2xl tablet:px-3xl desktop:px-0",
                i % 2 === 1 && "desktop:order-first"
              )}
            >
              <div
                aria-hidden="true"
                className="h-[240px] bg-tertiary desktop:h-[560px]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
