"use client"

import * as React from "react"
import { Tabs } from "@base-ui/react/tabs"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { cn } from "@/registry/healing/lib/utils"
import { Link } from "@/registry/healing/ui/link"

import { LaptopMockup } from "./laptop-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenMockup, ScreenPlain } from "./screen-mockup"

// Block features-31 đến 34 (Figma Features section 1344:104, type tabs-mockup-05 đến 08): chữ đầu căn trái như features-12,
// cách 64 (mobile 48) là khối Tabs. Desktop hai cột cách 64: trái 512 là 3 tab dọc giữa theo chiều dọc, phải 664 là hình;
// mobile tab trên, hình dưới cách 48. Tab (Figma "Feature tab" orientation horizontal, showAction): vạch trái 4 (đang chọn
// border-brand, còn lại border-tertiary), đệm 16 trên dưới, 24 trái tính cả vạch; tên Text lg Semibold, mô tả Text md cách
// 4, cách 16 là Link md "Learn more". Link nằm ngoài tablist (tablist chỉ chứa tab theo ARIA), grid xếp nó ngay dưới tab.
// variant "screen" (05): ô bg-tertiary 664 x 528 cắt, Modern screen mockup 640 ở (48, 51); mobile ô tràn ngang cao 276 đệm 24.
// "screen-phone" (06): screen mockup 1024 ở (64, 0) và mockup điện thoại kiểu modern 293 x 592 ở (0, 104), tràn và bị
// section cắt; mobile chỉ mockup điện thoại, khung chừa 360, máy chạy tới đáy section. "laptop" (07): laptop 959 x 560 tràn phải; mobile 407.
// "screen-bleed" (08): screen mockup 1024 ở (0, 0) tràn phải; mobile 343. Prop media thay hình (tabs-mockup-09 đến 12 dùng
// hai iPhone, thẻ ngân hàng). Figma chỉ có theme default.

type Feature = {
  title: string
  description: string
  href?: string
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

type Variant = "screen" | "screen-phone" | "laptop" | "screen-bleed"

// Mockup điện thoại kiểu "Modern screen mockup" dọc của Figma (293 x 592): viền mảnh như ScreenMockup, màn hình là
// dashboard mẫu của iPhone mockup.
function PhoneScreenMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-[592px] w-[293px] shrink-0 rounded-[24px] bg-primary p-[3px] shadow-lg ring-1 ring-(--color-border-secondary-alt) print:break-inside-avoid",
        className
      )}
    >
      <div
        dir="ltr"
        className="h-full rounded-[21px] bg-primary p-[3px] shadow-[inset_0_0_3px_var(--color-alpha-black-10)]"
      >
        <div className="h-full overflow-hidden rounded-[18px] bg-primary ring-2 ring-utility-neutral-200">
          <MockupDashboard />
        </div>
      </div>
    </div>
  )
}

function DefaultMedia({ variant }: { variant: Variant }) {
  if (variant === "screen") {
    return (
      <div className="relative -mx-2xl flex h-[276px] justify-center overflow-hidden bg-tertiary py-4xl tablet:-mx-3xl tablet:h-[476px] desktop:mx-0 desktop:block desktop:h-[528px] desktop:py-0 print:break-inside-avoid">
        <ScreenPlain
          size="md"
          className="desktop:absolute desktop:start-[48px] desktop:top-[51px]"
        />
      </div>
    )
  }
  if (variant === "screen-phone") {
    return (
      <div className="relative flex h-[360px] items-start justify-center desktop:block desktop:h-[512px] print:break-inside-avoid print:contain-size">
        <ScreenMockup className="hidden desktop:absolute desktop:start-[64px] desktop:top-0 desktop:block desktop:w-[1024px] desktop:[--mockup-scale:0.8421]" />
        <PhoneScreenMockup className="desktop:absolute desktop:start-0 desktop:top-[104px]" />
      </div>
    )
  }
  if (variant === "laptop") {
    return (
      <div className="flex h-[238px] justify-center tablet:h-[376px] desktop:block desktop:h-[560px]">
        <LaptopMockup className="w-[407px] [--mockup-scale:0.53] tablet:w-[640px] tablet:[--mockup-scale:calc(640/768)] desktop:w-[959px] desktop:[--mockup-scale:1.2487]" />
      </div>
    )
  }
  return (
    <div className="flex h-[230px] justify-center tablet:h-[430px] desktop:block desktop:h-[512px] print:break-inside-avoid">
      <ScreenMockup className="w-[343px] [--mockup-scale:0.282] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1024px] desktop:[--mockup-scale:0.8421]" />
    </div>
  )
}

type FeaturesTabsSideProps = React.ComponentProps<"section"> & {
  variant?: Variant
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
  /** Hình dùng chung cho mọi tab, thay hình mặc định của variant (tab nào có media riêng thì dùng media đó). */
  media?: React.ReactNode
}

export function FeaturesTabsSide({
  variant = "screen",
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  media,
  className,
  ...props
}: FeaturesTabsSideProps) {
  const [active, setActive] = React.useState(0)
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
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
        <Tabs.Root
          value={active}
          onValueChange={(value) => setActive(value as number)}
          orientation="vertical"
          className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl max-desktop:print:block max-desktop:print:space-y-7xl"
        >
          {/* Tablist chỉ chứa nút tab (ARIA); Link nằm ngoài tablist, xếp bằng grid ngay dưới tab của nó. */}
          <div className="grid desktop:w-[512px] desktop:shrink-0">
            <Tabs.List className="contents">
              {features.map((feature, i) => (
                <Tabs.Tab
                  key={feature.title}
                  value={i}
                  style={{ gridRow: i * 2 + 1 }}
                  className={cn(
                    "flex cursor-pointer flex-col gap-xs border-s-4 ps-[20px] pt-2xl text-start outline-none focus-visible:shadow-focus-ring",
                    active === i ? "border-brand" : "border-tertiary"
                  )}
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
              <div
                key={feature.title}
                style={{ gridRow: i * 2 + 2 }}
                className={cn(
                  "border-s-4 py-2xl ps-[20px]",
                  active === i ? "border-brand" : "border-tertiary"
                )}
              >
                <Link
                  href={feature.href ?? "#"}
                  size="md"
                  iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                  className="w-fit"
                >
                  Learn more
                  <span className="sr-only">
                    {" "}
                    about {feature.title.toLowerCase()}
                  </span>
                </Link>
              </div>
            ))}
          </div>
          {features.map((feature, i) => (
            <Tabs.Panel
              key={feature.title}
              value={i}
              aria-label={feature.title}
              className="relative outline-none after:pointer-events-none after:absolute after:inset-0 after:z-10 focus-visible:after:shadow-focus-ring desktop:flex-1"
            >
              <div aria-hidden="true">
                {feature.media ?? media ?? <DefaultMedia variant={variant} />}
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  )
}
