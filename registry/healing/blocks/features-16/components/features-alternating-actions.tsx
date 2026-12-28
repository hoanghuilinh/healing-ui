import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import InboxIcon from "@healing-icons/react/outline/inbox"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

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

// Figma Line pattern (style line-pattern) 298 x 408, xuất từ 209 nét LINE thành một path; nét fg-brand-secondary mờ 20%.
function LinePattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="298"
      height="408"
      viewBox="0 0 298 408"
      fill="none"
      className={cn("text-fg-brand-secondary opacity-20", className)}
    >
      <path
        stroke="currentColor"
        strokeWidth="2"
        d="M203.2 12.7L207.5 1M229.9 12.2L236.1 1.4M256.7 11.6L264.7 2.1M283.7 10.7L293.2 2.7M17.7 12.3L8.2 4.3M44.5 12.9L36.5 3.4M71.1 13.2L64.8 2.4M97.5 13.4L93.3 1.7M123.9 13.6L121.8 1.4M150.3 13.5L150.3 1M176.7 13.3L178.9 1M175.2 34.5L179.5 22.8M201.8 34L208.1 23.2M228.6 33.4L236.6 23.9M255.6 32.5L265.2 24.5M282.9 31.3L293.6 25M16.4 34.7L8.4 25.2M43 35L36.8 24.2M69.5 35.2L65.2 23.5M95.9 35.4L93.7 23.2M122.3 35.3L122.3 22.8M148.7 35.1L150.9 22.8M147.2 56.3L151.4 44.6M173.8 55.8L180 45M200.6 55.2L208.6 45.7M227.6 54.3L237.1 46.3M254.8 53.1L265.6 46.8M282.3 52.2L294 48M15 56.8L8.8 46M41.5 57L37.2 45.3M67.9 57.2L65.7 45M94.3 57.1L94.3 44.6M120.7 56.9L122.9 44.6M119.2 78.1L123.4 66.4M145.8 77.6L152 66.8M172.6 77L180.6 67.5M199.6 76.1L209.1 68.1M226.8 74.9L237.6 68.6M254.3 74L266 69.8M282.1 72.8L294.3 70.6M13.5 78.8L9.2 67.1M39.9 79L37.7 66.8M66.2 78.8L66.2 66.4M92.7 78.7L94.8 66.4M91.1 99.9L95.4 88.2M117.8 99.4L124 88.6M144.6 98.8L152.6 89.3M171.6 97.9L181.1 89.9M198.8 96.7L209.6 90.4M226.3 95.8L238 91.6M254.1 94.6L266.3 92.4M11.8 100.8L9.7 88.6M38.2 100.6L38.2 88.2M64.6 100.5L66.8 88.2M297.7 95.4L285.2 95.4M63.1 121.7L67.4 110M89.7 121.2L96 110.4M116.5 120.6L124.5 111.1M143.5 119.7L153.1 111.7M170.8 118.5L181.5 112.2M198.3 117.6L210 113.4M226 116.4L238.3 114.2M10.2 122.4L10.2 110M36.6 122.3L38.8 110M269.7 117.2L257.2 117.2M297.4 118.4L285.1 116.2M35.1 143.5L39.3 131.8M61.7 143L67.9 132.2M88.5 142.4L96.5 132.9M115.5 141.5L125 133.5M142.7 140.3L153.5 134M170.2 139.4L181.9 135.1M198 138.2L210.3 136M8.6 144.1L10.8 131.8M241.6 139L229.2 139M269.3 140.2L257.1 138M296.8 141.3L285.1 137M7.1 165.3L11.3 153.6M33.7 164.8L39.9 154M60.5 164.2L68.5 154.7M87.5 163.3L97 155.3M114.7 162.1L125.5 155.8M142.2 161.2L153.9 156.9M170 160L182.2 157.8M295.9 163.8L285.1 157.6M213.6 160.8L201.2 160.8M241.3 162L229 159.8M268.7 163.1L257 158.8M5.7 186.6L11.9 175.8M32.5 186L40.5 176.5M59.5 185.1L69 177.1M86.7 183.9L97.5 177.6M114.2 183L125.9 178.7M142 181.8L154.2 179.6M267.9 185.6L257.1 179.4M294.9 186.7L285.3 178.6M185.6 182.6L173.1 182.6M213.3 183.8L201 181.6M240.7 184.9L229 180.6M4.4 207.8L12.4 198.3M31.4 206.9L41 198.9M58.7 205.7L69.4 199.4M86.2 204.8L97.9 200.5M113.9 203.6L126.2 201.4M239.9 207.4L229.1 201.2M266.8 208.5L257.3 200.4M293.6 209.1L285.6 199.6M157.6 204.4L145.1 204.4M185.3 205.6L173 203.4M212.7 206.7L201 202.4M3.4 228.7L12.9 220.7M30.6 227.5L41.4 221.2M58.1 226.6L69.8 222.3M85.9 225.4L98.2 223.2M211.9 229.2L201.1 223M238.8 230.3L229.3 222.2M265.6 230.9L257.5 221.4M292.1 231.2L285.9 220.4M129.5 226.2L117.1 226.2M157.2 227.4L145 225.2M184.7 228.5L173 224.2M2.6 249.2L13.4 243M30.1 248.4L41.8 244.1M57.9 247.2L70.1 245M183.8 251L173 244.8M210.8 252L201.2 244M237.5 252.7L229.5 243.2M264.1 252.9L257.9 242.2M290.6 253.2L286.3 241.5M101.5 248L89 248M129.2 249.2L116.9 247M156.7 250.3L144.9 246M2.1 270.2L13.8 265.9M29.8 269L42.1 266.8M155.8 272.8L145 266.6M182.8 273.8L173.2 265.8M209.5 274.5L201.5 265M236.1 274.7L229.9 264M262.6 275L258.3 263.3M289 275.2L286.8 262.9M73.5 269.8L61 269.8M101.2 271L88.9 268.8M128.6 272.1L116.9 267.8M1.8 290.8L14.1 288.6M127.8 294.6L117 288.3M154.7 295.6L145.2 287.6M181.5 296.3L173.5 286.8M208.1 296.5L201.8 285.8M234.5 296.8L230.3 285.1M261 297L258.8 284.7M287.3 296.8L287.3 284.4M45.5 291.6L33 291.6M73.2 292.7L60.9 290.6M100.6 293.9L88.9 289.6M99.8 316.4L89 310.1M126.7 317.4L117.2 309.4M153.5 318.1L145.4 308.6M180 318.3L173.8 307.6M206.5 318.6L202.3 306.9M232.9 318.8L230.8 306.5M259.3 318.6L259.3 306.2M285.7 318.4L287.9 306.2M17.4 313.4L5 313.4M45.1 314.5L32.9 312.4M72.6 315.7L60.9 311.4M284.2 339.7L288.5 328M71.7 338.2L60.9 331.9M98.7 339.2L89.1 331.2M125.4 339.9L117.4 330.4M152 340.1L145.8 329.4M178.5 340.4L174.2 328.7M204.9 340.6L202.7 328.3M231.3 340.4L231.3 328M257.7 340.2L259.9 328M17.1 336.3L4.8 334.2M44.5 337.5L32.8 333.2M256.2 361.5L260.4 349.8M282.8 360.9L289 350.2M43.7 360L32.9 353.7M70.7 361L61.1 353M97.4 361.7L89.4 352.1M124 361.9L117.8 351.2M150.5 362.2L146.2 350.5M176.9 362.4L174.7 350.1M203.3 362.2L203.3 349.8M229.7 362L231.8 349.8M16.5 359.3L4.8 355M228.2 383.3L232.4 371.6M254.8 382.7L261 371.9M281.6 382.2L289.6 372.7M15.7 381.8L4.9 375.5M42.6 382.8L33.1 374.8M69.4 383.5L61.4 373.9M96 383.7L89.7 372.9M122.4 384L118.2 372.3M148.9 384.2L146.7 371.9M175.2 384L175.2 371.6M201.7 383.8L203.8 371.6M200.1 405.1L204.4 393.4M226.8 404.5L233 393.7M253.5 404L261.5 394.5M280.5 403.1L290.1 395.1M14.6 404.6L5.1 396.6M41.4 405.3L33.3 395.7M67.9 405.5L61.7 394.7M94.4 405.8L90.2 394.1M120.8 406L118.7 393.7M147.2 405.8L147.2 393.4M173.6 405.6L175.8 393.4"
      />
    </svg>
  )
}

// Vị trí Line pattern so với khung xám từng hàng (Figma): hàng 1 dưới phải, hàng 2 dưới trái, hàng 3 trên phải.
const PATTERN = [
  "top-[88px] start-[370px]",
  "top-[88px] start-[-96px]",
  "top-[-96px] start-[370px]",
]

const ROWS: Row[] = [
  {
    icon: <InboxIcon />,
    title: "Share team inboxes",
    description:
      "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop. Leverage automation to move fast, while always giving customers a human, helpful experience.",
  },
  {
    icon: <BoltIcon />,
    title: "Deliver instant answers",
    description:
      "Keep your customers in the loop by embedding help articles right on your website. With our help widget, they never have to leave the page to find an answer.",
  },
  {
    icon: <ChartBarIcon />,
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
                  "pointer-events-none absolute hidden desktop:block rtl:-scale-x-100",
                  PATTERN[i % PATTERN.length]
                )}
              />
              <ScreenPlain className="relative w-[342px] [--mockup-scale:0.285] desktop:w-[480px] desktop:[--mockup-scale:0.4]" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
