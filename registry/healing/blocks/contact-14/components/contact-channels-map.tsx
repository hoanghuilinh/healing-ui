import * as React from "react"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import LocationIcon from "@healing-icons/react/outline/location"
import MapPinIcon from "@healing-icons/react/outline/map-pin"
import PhoneIcon from "@healing-icons/react/outline/phone"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block contact-14 (Figma Contact section 1438:267698, type icons-and-map-01): phần đầu, bên dưới là 3 kênh liên hệ và bản đồ.
// Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48), khung 1280 lề 20 (mobile 16). Desktop: cột kênh rộng 348 cách bản đồ 64,
// bản đồ cao 426; mobile xếp dọc, bản đồ cao 240. Kênh desktop (.Contact text featured-icon-left): Featured icon lg brand soft bên trái
// cách 16, chữ lùi 10 cho thẳng giữa icon, tên Text lg Semibold, mô tả Text md cách 4, link md cách 20; các kênh cách 48.
// Mobile (featured-icon-top-left): Featured icon md trên, các phần cách 16, các kênh cách 40.
// Bản đồ: Figma dùng ảnh chụp bản đồ có logo nhà cung cấp; code là ô role="img" có nhãn, để thay bằng bản đồ nhúng thật.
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
    action: "hi@company.com",
    href: "mailto:hi@company.com",
  },
  {
    icon: <PhoneIcon />,
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm.",
    action: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
]

export function MapMockup({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center bg-tertiary print:break-inside-avoid",
        className
      )}
    >
      <MapPinIcon aria-hidden className="size-8 text-fg-brand-primary" />
    </div>
  )
}

type ContactChannelsMapProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  channels?: Channel[]
  mapLabel?: string
}

export function ContactChannelsMap({
  theme = "default",
  subheading = "Contact us",
  title = "Get in touch",
  description = "Our friendly team would love to hear from you.",
  channels = CHANNELS,
  mapLabel = "Map showing our office in Melbourne",
  className,
  ...props
}: ContactChannelsMapProps) {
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
          <ul className="flex flex-col gap-6xl desktop:w-[348px] desktop:shrink-0 desktop:gap-7xl">
            {channels.map((channel) => (
              <li
                key={channel.title}
                className="flex flex-col items-start gap-2xl desktop:flex-row print:break-inside-avoid"
              >
                <FeaturedIcon
                  size="md"
                  color="brand"
                  type={brand ? "solid" : "soft"}
                  className="desktop:hidden"
                >
                  {channel.icon}
                </FeaturedIcon>
                <FeaturedIcon
                  size="lg"
                  color="brand"
                  type={brand ? "solid" : "soft"}
                  className="hidden shrink-0 desktop:inline-flex"
                >
                  {channel.icon}
                </FeaturedIcon>
                <div className="flex flex-col items-start gap-2xl desktop:gap-3xl desktop:pt-lg">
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
                </div>
              </li>
            ))}
          </ul>
          <MapMockup
            label={mapLabel}
            className="h-[240px] w-full desktop:h-[426px] desktop:flex-1"
          />
        </div>
      </div>
    </section>
  )
}
