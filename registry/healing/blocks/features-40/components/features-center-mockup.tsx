import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltIcon from "@healing-icons/react/outline/bolt"
import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import InboxIcon from "@healing-icons/react/outline/inbox"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"
import { ScreenMockup, ScreenPlain } from "./screen-mockup"

// Block features-39, 40 (Figma Features section 1344:104, type center-mockup-01, 02): chữ đầu căn giữa có Badge trên tiêu đề,
// cách 64 (mobile 48) là hình, cách 96 (mobile 48) là 3 tính năng căn giữa (icon, tên, mô tả, Link "Learn more"), desktop 3 cột
// 392 cách 32, mobile xếp dọc cách 40. Mỗi mục: các phần cách 16.
// variant screen (center-mockup-01): Badge modern có chấm; hình là Modern screen mockup 1216 x 816 (mobile 343 x 230).
// variant devices (center-mockup-02): Badge outline-pill; desktop vùng 1240 x 558 có Screen mockup 3:2 cỡ lg 768 x 512 (x 285) và
// khung iPhone 244 (x 165, lệch xuống 64, không bóng) đè lên; mobile vùng cao 360 tràn mép có mảng nền giọt và khung iPhone 284
// căn giữa bị cắt đáy (như features-21). iPhone 244 dựng ở cỡ 314 rồi thu nhỏ để màn hình bên trong thu nhỏ theo như Figma.
// Chữ mẫu Figma có "Untitled’s": code đổi thành "our". Figma chỉ có theme default.

type Feature = {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
}

const FEATURES: Feature[] = [
  {
    icon: <InboxIcon />,
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.",
  },
  {
    icon: <BoltIcon />,
    title: "Deliver instant answers",
    description:
      "An all-in-one customer service platform that helps you balance everything your customers need to be happy.",
  },
  {
    icon: <ChartBarIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
]

export type FeaturesCenterMockupVariant = "screen" | "devices"

type FeaturesCenterMockupProps = React.ComponentProps<"section"> & {
  variant?: FeaturesCenterMockupVariant
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
  /** Thay toàn bộ hình giữa (mặc định theo variant). */
  media?: React.ReactNode
}

function DefaultMedia({ variant }: { variant: FeaturesCenterMockupVariant }) {
  if (variant === "screen") {
    return (
      <div className="flex h-[230px] justify-center desktop:h-[816px] print:break-inside-avoid">
        <ScreenMockup className="w-[343px] [--mockup-scale:0.28207] desktop:w-[1216px] desktop:[--mockup-scale:1]" />
      </div>
    )
  }
  return (
    <div className="relative -mx-2xl h-[360px] overflow-hidden tablet:-mx-3xl desktop:mx-0 desktop:h-[558px] desktop:overflow-visible print:break-inside-avoid print:contain-size">
      <div
        aria-hidden="true"
        className="absolute top-[94px] left-1/2 h-[380px] w-[420px] -translate-x-1/2 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-secondary desktop:hidden rtl:-scale-x-100"
      />
      <IphoneMockup className="absolute top-px left-1/2 w-[284px] -translate-x-1/2 desktop:hidden">
        <MockupDashboard />
      </IphoneMockup>
      <div className="absolute top-0 left-1/2 hidden h-[558px] w-[1240px] -translate-x-1/2 desktop:block">
        <ScreenPlain className="absolute start-[285px] top-0 w-[768px] [--mockup-scale:0.64]" />
        <div className="absolute start-[165px] top-8xl h-[497px] w-[244px]">
          <IphoneMockup className="w-[314px] origin-[0_0] scale-[0.7771] desktop:w-[314px] rtl:origin-top-right">
            <MockupDashboard />
          </IphoneMockup>
        </div>
      </div>
    </div>
  )
}

export function FeaturesCenterMockup({
  variant = "screen",
  badge = "Features",
  title = "Cutting-edge features for advanced analytics",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  media,
  className,
  ...props
}: FeaturesCenterMockupProps) {
  const badgeType = variant === "screen" ? "modern" : "outline-pill"
  const dot = variant === "screen"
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
            {dot ? (
              <>
                <Badge
                  type="modern"
                  size="md"
                  color="brand"
                  dot
                  className="tablet:hidden"
                >
                  {badge}
                </Badge>
                <Badge
                  type="modern"
                  size="lg"
                  color="brand"
                  dot
                  className="hidden tablet:inline-flex"
                >
                  {badge}
                </Badge>
              </>
            ) : (
              <>
                <Badge
                  type={badgeType}
                  size="md"
                  color="brand"
                  className="tablet:hidden"
                >
                  {badge}
                </Badge>
                <Badge
                  type={badgeType}
                  size="lg"
                  color="brand"
                  className="hidden tablet:inline-flex"
                >
                  {badge}
                </Badge>
              </>
            )}
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="flex flex-col gap-7xl desktop:gap-10xl">
          {media ?? <DefaultMedia variant={variant} />}
          <ul className="grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-7xl desktop:grid-cols-3">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex flex-col items-center gap-2xl text-center print:break-inside-avoid"
              >
                <FeaturedIcon
                  size="md"
                  color="gray"
                  type="modern"
                  className="shrink-0 tablet:hidden"
                >
                  {feature.icon}
                </FeaturedIcon>
                <FeaturedIcon
                  size="lg"
                  color="gray"
                  type="modern"
                  className="hidden shrink-0 tablet:inline-flex"
                >
                  {feature.icon}
                </FeaturedIcon>
                <div className="flex flex-col gap-xs">
                  <h3 className="text-lg font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-md text-tertiary">{feature.description}</p>
                </div>
                <Link
                  href={feature.href ?? "#"}
                  size="md"
                  hierarchy="color"
                  iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                  className="w-fit"
                >
                  Learn more
                  <span className="sr-only">
                    {" "}
                    about {feature.title.toLowerCase()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
