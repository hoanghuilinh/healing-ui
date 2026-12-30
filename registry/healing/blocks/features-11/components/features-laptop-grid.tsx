import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import SquareChartLineIcon from "@healing-icons/react/outline/square-chart-line"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import { LaptopMockup } from "./laptop-mockup"

// Block features-11 (Figma Features section 1344:104, type icons-and-image-01): chữ đầu căn trái rộng tối đa 768 như features-01,
// cách 64 (mobile 48) là thân. Desktop hai cột cách 64: trái lưới 2 x 2 tính năng (cột cách 32, hàng cách 48) giữa theo chiều dọc;
// mỗi tính năng là Featured icon lg (mobile md) gray modern, cách 16 là tên và mô tả cách 4. Phải là khung ảnh bg-tertiary
// 768 x 560 bo 24 tràn ra mép phải section (bị cắt), trong có laptop 768 x 449 lệch (40, 56) và mũi tên vẽ tay (Figma
// Hand-drawn arrow 33, xuất SVG) chỉ vào màn hình. Mobile: tính năng xếp dọc cách 40, khung ảnh tràn hai mép cao 286 (đệm 24),
// laptop rộng 407 căn giữa, không có mũi tên. Figma chỉ có theme default.

type Feature = { icon: React.ReactNode; title: string; description: string }

const FEATURES: Feature[] = [
  {
    icon: <MsgsIcon />,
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
    icon: <SquareChartLineIcon />,
    title: "Manage your team with reports",
    description:
      "Measure what matters with our easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
  {
    icon: <MsgSmileIcon />,
    title: "Connect with customers",
    description:
      "Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.",
  },
]

// Figma Hand-drawn arrow (arrow 33), xuất SVG đã xoay sẵn, màu theo chữ (currentColor).
function LaptopArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="283"
      height="244"
      viewBox="0 0 283 244"
      fill="none"
      className={className}
    >
      <path
        fill="currentColor"
        d="M201.555 235.315C200.887 236.831 201.575 238.602 203.091 239.27C204.607 239.938 206.378 239.25 207.046 237.734L204.3 236.524L201.555 235.315ZM113.314 118.038L110.777 119.639L110.777 119.64L113.314 118.038ZM197.936 96.9693L194.973 96.503L194.972 96.5034L197.936 96.9693ZM44.8861 41.334C43.4564 42.1713 42.9761 44.0091 43.8134 45.4388C44.6506 46.8686 46.4884 47.3489 47.9181 46.5116L46.4021 43.9228L44.8861 41.334ZM223.441 232.424C224.942 231.723 225.591 229.938 224.891 228.437C224.19 226.935 222.405 226.286 220.903 226.987L222.172 229.706L223.441 232.424ZM203.645 238.354L201.11 239.959C201.918 241.234 203.546 241.711 204.914 241.072L203.645 238.354ZM194.655 219.359C193.628 218.059 191.741 217.837 190.441 218.864C189.141 219.891 188.919 221.777 189.946 223.078L192.3 221.218L194.655 219.359ZM204.3 236.524L207.046 237.734C207.088 237.638 216.921 215.309 220.902 187.444C224.863 159.719 223.161 125.512 198.914 102.751L196.86 104.938L194.807 107.126C216.831 127.8 218.849 159.385 214.962 186.595C213.032 200.109 209.674 212.31 206.793 221.142C205.353 225.553 204.037 229.113 203.083 231.563C202.606 232.788 202.22 233.735 201.955 234.371C201.823 234.689 201.721 234.929 201.653 235.088C201.619 235.167 201.593 235.226 201.577 235.264C201.569 235.283 201.563 235.297 201.559 235.306C201.557 235.31 201.556 235.313 201.555 235.314C201.555 235.315 201.555 235.315 201.554 235.316C201.555 235.315 201.555 235.315 201.555 235.315L204.3 236.524ZM196.86 104.938L198.914 102.751C175.029 80.3303 149.394 77.5715 131.36 83.8203C122.411 86.9211 115.229 92.2893 111.247 98.684C107.212 105.164 106.458 112.797 110.777 119.639L113.314 118.038L115.851 116.437C112.978 111.885 113.289 106.755 116.34 101.856C119.444 96.8713 125.373 92.2447 133.324 89.4896C149.091 84.0265 172.42 86.1112 194.807 107.126L196.86 104.938ZM113.314 118.038L110.777 119.64C114.867 126.115 122.193 130.871 130.622 133.715C139.098 136.576 148.999 137.617 158.663 136.401C178.028 133.963 196.992 122.291 200.9 97.4352L197.936 96.9693L194.972 96.5034C191.595 117.989 175.441 128.241 157.913 130.448C149.13 131.553 140.141 130.596 132.54 128.03C124.891 125.449 118.954 121.351 115.85 116.436L113.314 118.038ZM197.936 96.9693L200.9 97.4356C202.901 84.7128 197.867 72.3869 188.65 61.8549C179.435 51.3258 165.87 42.3633 150.164 36.1379C118.793 23.7037 78.082 21.8946 44.8861 41.334L46.4021 43.9228L47.9181 46.5116C79.1369 28.2299 117.837 29.7789 147.953 41.7157C162.99 47.6758 175.686 56.152 184.135 65.8065C192.582 75.4581 196.616 86.0607 194.973 96.503L197.936 96.9693ZM222.172 229.706L220.903 226.987L202.376 235.636L203.645 238.354L204.914 241.072L223.441 232.424L222.172 229.706ZM203.645 238.354L206.179 236.749C206.177 236.746 203.957 233.24 201.423 229.336C198.934 225.502 196.008 221.074 194.655 219.359L192.3 221.218L189.946 223.078C192.312 226.074 201.045 239.855 201.11 239.959L203.645 238.354Z"
      />
    </svg>
  )
}

type FeaturesLaptopGridProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesLaptopGrid({
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesLaptopGridProps) {
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl",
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl max-desktop:print:block max-desktop:print:space-y-7xl">
          <ul className="grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-7xl desktop:flex-1">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex flex-col gap-2xl print:break-inside-avoid"
              >
                <FeaturedIcon
                  size="md"
                  color="gray"
                  type="modern"
                  className="tablet:hidden"
                >
                  {feature.icon}
                </FeaturedIcon>
                <FeaturedIcon
                  size="lg"
                  color="gray"
                  type="modern"
                  className="hidden tablet:inline-flex"
                >
                  {feature.icon}
                </FeaturedIcon>
                <div className="flex flex-col gap-xs">
                  <h3 className="text-lg font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-md text-tertiary">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="relative -mx-2xl tablet:-mx-3xl desktop:mx-0 desktop:h-[560px] desktop:flex-1 print:break-inside-avoid">
            <div className="flex h-[286px] justify-center overflow-hidden bg-tertiary py-4xl tablet:h-[424px] desktop:absolute desktop:start-0 desktop:top-0 desktop:block desktop:h-[560px] desktop:w-[768px] desktop:rounded-4xl desktop:py-0 print:break-inside-avoid">
              <LaptopMockup className="w-[407px] [--mockup-scale:0.53] tablet:w-[640px] tablet:[--mockup-scale:calc(640/768)] desktop:absolute desktop:start-6xl desktop:top-[56px] desktop:w-[768px] desktop:[--mockup-scale:1]" />
            </div>
            <LaptopArrow className="pointer-events-none absolute start-[113px] top-[-141px] hidden text-fg-brand-primary min-[1280px]:block rtl:-scale-x-100" />
          </div>
        </div>
      </div>
    </section>
  )
}
