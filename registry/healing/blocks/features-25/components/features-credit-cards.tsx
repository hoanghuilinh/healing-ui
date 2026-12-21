import * as React from "react"
import {
  ArrowRightIcon,
  BoltIcon,
  ChartBarIcon,
  InboxIcon,
} from "@healing-icons/react"

import {
  CreditCard,
  type CreditCardTheme,
} from "@/registry/healing/blocks/features-25/components/credit-card"
import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block features-23, 24, 25 (Figma Features section 1344:104, type icons-and-mockup-06, 07, 08): bố cục như features-12
// (chữ đầu căn trái, trái 512 là 3 tính năng có Link "Learn more", phải 664), ô phải là hình thẻ ngân hàng thay cho ảnh.
// variant "fan" (06): ô bg-tertiary 664 x 640, hai thẻ xoay -30 và -60 độ tràn ra ngoài ô.
// variant "stack" (07): ô bg-tertiary bo 16 cao 560, 4 thẻ isometric chồng cách 64 kèm bóng mờ dưới cùng.
// variant "spread" (08): ô nền brand 800 sang 700 cao 560, 3 thẻ kính mờ xoè dần từ isometric tới -60 độ.
// Mobile: ô tràn hết bề ngang, cao 320, thẻ nhỏ lại (toạ độ theo Figma breakpoint mobile, khung 393 căn giữa).
// Vị trí thẻ là ma trận relativeTransform của Figma (đã nhân tỉ lệ thẻ so với khung gốc 316 x 190). Figma chỉ có theme default.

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

type Matrix = [number, number, number, number, number, number]

type Placement = {
  theme?: CreditCardTheme
  cardholder?: string
  shadow?: boolean
  // Figma relativeTransform [[a, c, tx], [b, d, ty]] viết thành [a, c, tx, b, d, ty], kèm bề rộng thẻ.
  mobile: { width: number; m: Matrix }
  desktop: { width: number; m: Matrix }
}

const LAYOUTS: Record<
  "fan" | "stack" | "spread",
  { box: string; cards: Placement[] }
> = {
  fan: {
    box: "bg-tertiary desktop:h-[640px]",
    cards: [
      {
        theme: "brand-dark",
        cardholder: "Phoenix Baker",
        mobile: { width: 265, m: [0.866, -0.5, 92.457, 0.5, 0.866, 74.258] },
        desktop: {
          width: 496,
          m: [0.866, -0.499, 106.054, 0.501, 0.866, 158.852],
        },
      },
      {
        theme: "transparent",
        cardholder: "Olivia Rhye",
        mobile: { width: 265, m: [0.5, -0.866, 251.284, 0.866, 0.5, -31.506] },
        desktop: {
          width: 496,
          m: [0.499, -0.866, 402.449, 0.866, 0.501, -38.858],
        },
      },
    ],
  },
  stack: {
    box: "bg-tertiary desktop:h-[560px] desktop:rounded-2xl",
    cards: [
      {
        shadow: true,
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 144.471] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 272] },
      },
      {
        theme: "gray-dark",
        cardholder: "Phoenix Baker",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 100.354] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 208] },
      },
      {
        theme: "transparent",
        cardholder: "Olivia Rhye",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 56.234] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 144] },
      },
      {
        theme: "brand-dark",
        cardholder: "Lana Steiner",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 12.117] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 80] },
      },
      {
        theme: "transparent-gradient",
        cardholder: "Demi Wilkinson",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, -32] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 16] },
      },
    ],
  },
  spread: {
    box: "bg-linear-150 from-(--color-brand-800) to-(--color-brand-700) desktop:h-[560px]",
    cards: [
      {
        theme: "transparent-gradient",
        cardholder: "Phoenix Baker",
        mobile: { width: 312, m: [0.866, -0.866, 176.969, 0.5, 0.5, 111.844] },
        desktop: {
          width: 479,
          m: [0.866, -0.866, 257.552, 0.501, 0.501, 231.697],
        },
      },
      {
        theme: "transparent-gradient",
        cardholder: "Olivia Rhye",
        mobile: {
          width: 312,
          m: [0.707, -0.966, 211.144, 0.707, 0.259, 39.654],
        },
        desktop: {
          width: 479,
          m: [0.706, -0.966, 309.953, 0.708, 0.259, 120.813],
        },
      },
      {
        theme: "transparent-gradient",
        cardholder: "Lana Steiner",
        mobile: { width: 312, m: [0.5, -1, 246.657, 0.866, 0, -23.361] },
        desktop: { width: 479, m: [0.499, -1, 364.407, 0.866, 0, 24.021] },
      },
    ],
  },
}

// Ma trận CSS matrix(a, b, c, d, tx, ty); thẻ dựng ở khung gốc 316 nên nhân tỉ lệ; bóng dựng đúng kích thước nên không nhân.
function toCss({ width, m }: { width: number; m: Matrix }, scale: boolean) {
  const s = scale ? width / 316 : 1
  const [a, c, tx, b, d, ty] = m
  return `matrix(${a * s}, ${b * s}, ${c * s}, ${d * s}, ${tx}, ${ty})`
}

type FeaturesCreditCardsProps = React.ComponentProps<"section"> & {
  variant?: "fan" | "stack" | "spread"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesCreditCards({
  variant = "fan",
  subheading = "Features",
  title = "Overflowing with useful features",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesCreditCardsProps) {
  const layout = LAYOUTS[variant]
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl">
          <ul className="flex flex-col gap-6xl tablet:gap-7xl desktop:w-[512px] desktop:shrink-0">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-2xl">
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
                <div className="flex flex-col gap-2xl">
                  <div className="flex flex-col gap-xs pt-sm tablet:pt-lg">
                    <h3 className="text-lg font-semibold text-primary">
                      {feature.title}
                    </h3>
                    <p className="text-md text-tertiary">
                      {feature.description}
                    </p>
                  </div>
                  <Link
                    href={feature.href ?? "#"}
                    size="md"
                    iconTrailing={<ArrowRightIcon />}
                    className="w-fit"
                  >
                    Learn more
                    <span className="sr-only">
                      {" "}
                      about {feature.title.toLowerCase()}
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <div
            aria-hidden="true"
            className={cn(
              "relative -mx-2xl h-[320px] tablet:-mx-3xl desktop:mx-0 desktop:flex-1",
              layout.box
            )}
          >
            <div className="absolute inset-y-0 left-1/2 w-[393px] -translate-x-1/2 desktop:left-0 desktop:w-full desktop:translate-x-0">
              {layout.cards.map((card, i) => {
                const style = {
                  "--card-m": toCss(card.mobile, !card.shadow),
                  "--card-d": toCss(card.desktop, !card.shadow),
                } as React.CSSProperties
                const position =
                  "absolute top-0 left-0 origin-top-left [transform:var(--card-m)] desktop:[transform:var(--card-d)]"
                return card.shadow ? (
                  <div
                    key={i}
                    style={
                      {
                        ...style,
                        "--shadow-w": `${card.mobile.width}px`,
                        "--shadow-dw": `${card.desktop.width}px`,
                      } as React.CSSProperties
                    }
                    className={cn(
                      position,
                      "aspect-[375/226] w-(--shadow-w) rounded-3xl bg-(--color-neutral-900) opacity-15 blur-[16px] desktop:w-(--shadow-dw)"
                    )}
                  />
                ) : (
                  <CreditCard
                    key={i}
                    style={style}
                    theme={card.theme}
                    cardholder={card.cardholder}
                    className={position}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
