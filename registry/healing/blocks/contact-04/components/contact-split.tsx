import * as React from "react"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import LocationIcon from "@healing-icons/react/outline/location"
import PhoneIcon from "@healing-icons/react/outline/phone"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block contact-04 (Figma Contact section 1438:267698, type simple-icons-03): như contact-01 nhưng căn trái.
// Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48), khung 1280 lề 20 (mobile 16). Đầu rộng tối đa 768:
// subheading Text md Semibold (mobile sm) brand cách tiêu đề 12, tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16).
// 3 kênh (.Contact text featured-icon-top-left) cách 32, mobile xếp dọc cách 40: Featured icon lg (mobile md) brand soft,
// tên Text lg Semibold, mô tả Text md cách 4, link md; các phần cách 20 (mobile 16).
// theme brand: nền bg-brand-section, icon brand solid, chữ on-brand, link white.

type Channel = {
  icon: React.ReactNode
  title: string
  description: string
  action: string
  href: string
}

const CHANNELS: Channel[] = [
  {
    icon: <EnvelopeIcon />,
    title: "Email",
    description: "Our friendly team is here to help.",
    action: "hi@company.com",
    href: "mailto:hi@company.com",
  },
  {
    icon: <LocationIcon />,
    title: "Office",
    description: "Come say hello at our office HQ.",
    action: "100 Smith Street, Collingwood",
    href: "#office",
  },
  {
    icon: <PhoneIcon />,
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm.",
    action: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
]

type ContactSplitProps = Omit<React.ComponentProps<"section">, "title"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  channels?: Channel[]
}

export function ContactSplit({
  theme = "default",
  subheading = "Contact us",
  title = "Get in touch",
  description = "Our friendly team is always here to chat.",
  channels = CHANNELS,
  className,
  ...props
}: ContactSplitProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p
              className={cn(
                "text-sm font-semibold tablet:text-md",
                brand ? "text-secondary-on-brand" : "text-brand-secondary"
              )}
            >
              {subheading}
            </p>
            <h2
              className={cn(
                "text-display-md font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
          </div>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        <ul className="grid w-full gap-6xl tablet:grid-cols-3 tablet:gap-5xl">
          {channels.map((channel) => (
            <li
              key={channel.title}
              className="flex flex-col items-start gap-2xl tablet:gap-3xl print:break-inside-avoid"
            >
              <FeaturedIcon
                size="md"
                color="brand"
                type={brand ? "solid" : "soft"}
                className="tablet:hidden"
              >
                {channel.icon}
              </FeaturedIcon>
              <FeaturedIcon
                size="lg"
                color="brand"
                type={brand ? "solid" : "soft"}
                className="hidden tablet:inline-flex"
              >
                {channel.icon}
              </FeaturedIcon>
              <div className="flex flex-col gap-xs">
                <h3
                  className={cn(
                    "text-lg font-semibold",
                    brand ? "text-primary-on-brand" : "text-primary"
                  )}
                >
                  {channel.title}
                </h3>
                <p
                  className={cn(
                    "text-md",
                    brand ? "text-tertiary-on-brand" : "text-tertiary"
                  )}
                >
                  {channel.description}
                </p>
              </div>
              <Link
                size="md"
                hierarchy={brand ? "white" : "color"}
                href={channel.href}
              >
                {channel.action}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
