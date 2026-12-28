"use client"

import * as React from "react"
import { Tabs } from "@base-ui/react/tabs"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenMockup } from "./screen-mockup"

// Block features-27 đến 30 (Figma Features section 1344:104, type tabs-mockup-01 đến 04): chữ đầu căn giữa có Badge
// outline-pill brand lg (mobile md), cách 64 (mobile 48) là khối Tabs: hình ở trên, cách 80 (mobile 48) là 3 tab tính năng.
// Tab (Figma "Feature tab"): vạch trên 4 (đang chọn border-brand, còn lại border-tertiary), đệm trên 24 (desktop thêm 16 hai
// bên, chữ căn giữa), tên Text lg Semibold, mô tả Text md cách 4. Desktop 3 cột bằng nhau, mobile xếp dọc cách 40.
// variant "screen" (01): Modern screen mockup 768 x 512 (mobile 342 x 228). "phones" (02): khung 512 cắt dưới, hai iPhone
// 314 so le. "phone" (03): một iPhone giữa. "notifications" (04): nền vòm bg-tertiary 512 x 640, iPhone lùi 80 cắt ở đáy vòm,
// 4 thông báo kính mờ mờ dần đè bên trái (avatar là ô tròn giữ chỗ ảnh). Mobile 02 đến 04: khung 416 cắt, iPhone 284 giữa (04 thêm vòm 498 x 376 cách 80).
// Figma vẽ cùng một hình cho mọi tab; truyền media riêng cho từng tab khi dùng thật. Figma chỉ có theme default.

type Feature = {
  title: string
  description: string
  media?: React.ReactNode
}

const FEATURES: Feature[] = [
  {
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.",
  },
  {
    title: "Deliver instant answers",
    description:
      "An all-in-one customer service platform that helps you balance everything your customers need to be happy.",
  },
  {
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
]

type Variant = "screen" | "phones" | "phone" | "notifications"

const NOTIFICATIONS: { initials: string; parts: [string, boolean][] }[] = [
  {
    initials: "OR",
    parts: [
      ["Olivia Rhye", true],
      [" followed you!", false],
    ],
  },
  {
    initials: "CW",
    parts: [
      ["Candice Wu", true],
      [" and 2 others gave you kudos on ", false],
      ["Design 101", true],
      [" post", false],
    ],
  },
  {
    initials: "PB",
    parts: [
      ["Phoenix Baker", true],
      [" joined your team ", false],
      ["Melbourne Startups Growth", true],
    ],
  },
  {
    initials: "LS",
    parts: [
      ["Lana Steiner", true],
      [" just launched ", false],
      ["The 10k users challenge workbook", true],
    ],
  },
]

function Phone({ className }: { className?: string }) {
  return (
    <IphoneMockup
      className={cn("w-[284px] shrink-0 desktop:w-[314px]", className)}
    >
      <MockupDashboard />
    </IphoneMockup>
  )
}

function DefaultMedia({ variant }: { variant: Variant }) {
  if (variant === "screen") {
    return (
      <div className="flex h-[228px] justify-center desktop:h-[512px] print:break-inside-avoid">
        <ScreenMockup className="w-[342px] [--mockup-scale:0.28125] desktop:w-[768px] desktop:[--mockup-scale:0.6316]" />
      </div>
    )
  }
  if (variant === "notifications") {
    return (
      <div className="relative flex h-[416px] justify-center overflow-hidden desktop:h-[640px] desktop:overflow-visible print:break-inside-avoid print:contain-size">
        <div className="absolute top-[80px] left-1/2 h-[376px] w-[498px] -translate-x-1/2 rounded-t-full bg-tertiary desktop:top-0 desktop:h-[640px] desktop:w-[512px] desktop:rounded-b-4xl" />
        <div className="relative desktop:mt-[80px] desktop:h-[560px] desktop:w-[316px] desktop:overflow-hidden desktop:ps-px print:break-inside-avoid">
          <Phone />
        </div>
        <ul className="absolute start-1/2 top-[328px] ms-[-352px] hidden w-[320px] flex-col gap-xl desktop:flex">
          {NOTIFICATIONS.map((item, i) => (
            <li
              key={item.initials}
              className={cn(
                "flex gap-xl rounded-md bg-(--color-alpha-white-90) p-2xl ring-1 ring-(--color-alpha-white-100) backdrop-blur-sm ring-inset",
                i === 2 && "opacity-75",
                i === 3 && "opacity-50"
              )}
            >
              <span className="size-10 shrink-0 rounded-full bg-tertiary ring-1 ring-(--color-border-secondary) ring-inset" />
              <p className="text-sm text-secondary">
                {item.parts.map(([text, strong], j) =>
                  strong ? (
                    <span key={j} className="font-medium text-brand-secondary">
                      {text}
                    </span>
                  ) : (
                    <React.Fragment key={j}>{text}</React.Fragment>
                  )
                )}
                {i === 0 ? (
                  <span className="block text-tertiary">
                    <bdi>@oliviarhye</bdi>
                  </span>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <div className="relative flex h-[416px] justify-center overflow-hidden pt-px desktop:h-[512px] desktop:pt-0 print:break-inside-avoid print:contain-size">
      {variant === "phones" ? (
        <>
          <Phone className="hidden desktop:absolute desktop:start-1/2 desktop:top-[64px] desktop:ms-[-288px] desktop:block" />
          <Phone className="desktop:absolute desktop:start-1/2 desktop:top-0 desktop:ms-[-26px]" />
        </>
      ) : (
        <Phone />
      )}
    </div>
  )
}

type FeaturesTabsMockupProps = React.ComponentProps<"section"> & {
  variant?: Variant
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesTabsMockup({
  variant = "screen",
  badge = "Features",
  title = "Cutting-edge features for advanced analytics",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesTabsMockupProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl">
            <Badge
              type="outline-pill"
              size="md"
              color="brand"
              className="tablet:hidden"
            >
              {badge}
            </Badge>
            <Badge
              type="outline-pill"
              size="lg"
              color="brand"
              className="hidden tablet:inline-flex"
            >
              {badge}
            </Badge>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <Tabs.Root
          defaultValue={0}
          className="flex flex-col gap-7xl desktop:gap-9xl"
        >
          <Tabs.List className="order-last flex flex-col gap-6xl desktop:grid desktop:grid-cols-3 desktop:gap-0">
            {features.map((feature, i) => (
              <Tabs.Tab
                key={feature.title}
                value={i}
                className="flex cursor-pointer flex-col gap-xs border-t-4 border-tertiary pt-4xl text-start outline-none focus-visible:shadow-focus-ring desktop:px-2xl desktop:pt-[20px] desktop:text-center data-active:border-brand"
              >
                <span className="text-lg font-semibold text-primary">
                  {feature.title}
                </span>
                <span className="text-md text-tertiary">
                  {feature.description}
                </span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {features.map((feature, i) => (
            <Tabs.Panel
              key={feature.title}
              value={i}
              aria-label={feature.title}
              className="relative outline-none after:pointer-events-none after:absolute after:inset-0 after:z-10 focus-visible:after:shadow-focus-ring"
            >
              <div aria-hidden="true">
                {feature.media ?? <DefaultMedia variant={variant} />}
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  )
}
