import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import InboxIcon from "@healing-icons/react/outline/inbox"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenMockup } from "./screen-mockup"
// Block features-26 (Figma Features section 1344:104, type alternating-layout-03): chữ và nhịp như features-15, khác ở cột hình:
// ô nền bg-tertiary 768 x 512 tràn ra mép section (bị cắt), trong ô là mockup lệch vào 48. Hàng 1: Modern screen mockup 768.
// Hàng 2 (ô đổi bên, căn phải với cột): hai iPhone 314 ở (208, 112) và (406, 48). Hàng 3: screen mockup ở (200, 48) và iPhone
// ở (48, 112) đè lên. Mobile: ô nền tràn hết bề ngang; hàng 1 cao 276 đệm 24 với screen mockup 342, hàng 2 và 3 cao 360 với
// một iPhone 284 căn giữa cách mép trên 24 (bị cắt dưới). Figma chỉ có theme default.
type Row = {
  mockup: "screen" | "phones" | "screen-phone"
  icon: React.ReactNode
  title: string
  description: string
  checks: string[]
}

const ROWS: Row[] = [
  {
    mockup: "screen",
    icon: <InboxIcon />,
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
    mockup: "phones",
    icon: <BoltIcon />,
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
    mockup: "screen-phone",
    icon: <ChartBarIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
    checks: [
      "Filter, export, and drilldown on the data quickly",
      "Save, schedule, and automate reports to your inbox",
      "Connect the tools you already use with 100+ integrations",
    ],
  },
]

function MobileMockup({ kind }: { kind: Row["mockup"] }) {
  if (kind === "screen") {
    return (
      <div className="-mx-2xl flex justify-center bg-tertiary py-4xl tablet:-mx-3xl desktop:hidden print:break-inside-avoid">
        <ScreenMockup className="w-[342px] [--mockup-scale:0.28125]" />
      </div>
    )
  }
  return (
    <div className="-mx-2xl flex h-[360px] justify-center overflow-hidden bg-tertiary pt-4xl tablet:-mx-3xl desktop:hidden print:break-inside-avoid print:contain-size">
      <IphoneMockup className="w-[284px] shrink-0 self-start desktop:w-[284px]">
        <MockupDashboard />
      </IphoneMockup>
    </div>
  )
}

function DesktopMockup({ kind }: { kind: Row["mockup"] }) {
  const phone = "absolute w-[314px] desktop:w-[314px]"
  return (
    <div
      className={cn(
        "absolute top-0 hidden h-[512px] w-[768px] overflow-hidden bg-tertiary desktop:block",
        kind === "phones" ? "end-0" : "start-0"
      )}
    >
      {kind === "phones" ? (
        <>
          <IphoneMockup className={cn(phone, "start-[208px] top-[112px]")}>
            <MockupDashboard />
          </IphoneMockup>
          <IphoneMockup className={cn(phone, "start-[406px] top-[48px]")}>
            <MockupDashboard />
          </IphoneMockup>
        </>
      ) : (
        <>
          <ScreenMockup
            className={cn(
              "absolute top-[48px] w-[768px] [--mockup-scale:0.6316]",
              kind === "screen" ? "start-[48px]" : "start-[200px]"
            )}
          />
          {kind === "screen-phone" ? (
            <IphoneMockup className={cn(phone, "start-[48px] top-[112px]")}>
              <MockupDashboard />
            </IphoneMockup>
          ) : null}
        </>
      )}
    </div>
  )
}

type FeaturesAlternatingMockupsProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  rows?: Row[]
}

export function FeaturesAlternatingMockups({
  subheading = "Features",
  title = "Beautiful analytics to grow smarter",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  rows = ROWS,
  className,
  ...props
}: FeaturesAlternatingMockupsProps) {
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
            className="grid gap-6xl desktop:grid-cols-2 desktop:items-center desktop:gap-10xl"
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
                      className="size-7 shrink-0 text-fg-brand-primary"
                    />
                    <span className="pt-xxs text-md text-tertiary tablet:pt-0 tablet:text-lg">
                      {check}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              aria-hidden="true"
              className={cn(
                "desktop:relative desktop:h-[512px] print:break-inside-avoid",
                i % 2 === 1 && "desktop:order-first"
              )}
            >
              <MobileMockup kind={row.mockup} />
              <DesktopMockup kind={row.mockup} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
