import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import InboxIcon from "@healing-icons/react/outline/inbox"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block features-14 (Figma Features section 1344:104, type icons-and-image-04): dải trên nền bg-secondary đệm trên 96 (mobile 64), dưới 160
// (mobile 112). Desktop hai cột 572 cách 96: trái là dòng phụ brand, tiêu đề và mô tả; phải là 2 tính năng cách 48 (mobile 40),
// mỗi tính năng Featured icon lg (mobile md) gray modern bên trái cách 16, chữ lùi xuống 10 (mobile 6). Mobile xếp dọc cách 48.
// Ảnh 1240 x 516 (mobile cao 240) đè lên mép dưới dải 96 (mobile 64). Ảnh là ô nền bg-tertiary (ảnh mẫu của Figma không đưa vào
// registry); thay bằng <img> khi có ảnh thật.
// Figma chỉ có theme default.

type Feature = { icon: React.ReactNode; title: string; description: string }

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
]

type FeaturesImageBandProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  features?: Feature[]
}

export function FeaturesImageBand({
  subheading = "New feature",
  title = "Introducing team inboxes",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  features = FEATURES,
  className,
  ...props
}: FeaturesImageBandProps) {
  return (
    <section
      className={cn("bg-primary pb-8xl tablet:pb-10xl", className)}
      {...props}
    >
      <div className="bg-secondary pt-8xl pb-[112px] tablet:pt-10xl tablet:pb-[160px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-10xl">
          <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:flex-1">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                {subheading}
              </p>
              <h2 className="text-display-md font-semibold text-primary">
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <ul className="flex flex-col gap-6xl tablet:gap-7xl desktop:flex-1">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex gap-2xl print:break-inside-avoid"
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
                <div className="flex flex-col gap-xs pt-sm tablet:pt-lg">
                  <h3 className="text-lg font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-md text-tertiary">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto -mt-8xl w-full max-w-[1280px] px-2xl tablet:-mt-10xl tablet:px-3xl">
        <div
          aria-hidden="true"
          className="h-[240px] bg-tertiary tablet:h-[516px]"
        />
      </div>
    </section>
  )
}
