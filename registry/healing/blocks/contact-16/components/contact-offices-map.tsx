import * as React from "react"
import LocationIcon from "@healing-icons/react/outline/location"
import MapPinIcon from "@healing-icons/react/outline/map-pin"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block contact-16 (Figma Contact section 1438:267698, type icons-and-map-02): như contact-15 nhưng văn phòng có Featured icon lg
// brand solid (mobile md; chữ lùi 10, mobile 6, cho thẳng giữa icon) và bản đồ cao 516 (mobile 240) thay ảnh.
// Bản đồ: Figma dùng ảnh chụp bản đồ có logo nhà cung cấp; code là ô role="img" có nhãn, để thay bằng bản đồ nhúng thật.
// theme brand: dải nền bg-brand-section, chữ on-brand.

type Office = { city: string; street: string; locality: string }

const OFFICES: Office[] = [
  {
    city: "Melbourne",
    street: "100 Flinders Street",
    locality: "Melbourne VIC 3000 AU",
  },
  {
    city: "Sydney",
    street: "100 George Street",
    locality: "Sydney NSW 2000 AU",
  },
]

function MapMockup({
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

type ContactOfficesMapProps = Omit<React.ComponentProps<"section">, "title"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  offices?: Office[]
  mapLabel?: string
}

export function ContactOfficesMap({
  theme = "default",
  subheading = "Contact us",
  title = "Our locations",
  description = "Come visit our friendly team at one of our offices.",
  offices = OFFICES,
  mapLabel = "Map showing our offices in Melbourne and Sydney",
  className,
  ...props
}: ContactOfficesMapProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      className={cn("bg-primary pb-8xl tablet:pb-10xl", className)}
      {...props}
    >
      <div
        className={cn(
          "pt-8xl pb-[112px] tablet:pt-10xl tablet:pb-[160px]",
          brand ? "bg-brand-section" : "bg-secondary"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:justify-between desktop:gap-8xl">
          <div className="flex max-w-[664px] flex-col gap-2xl tablet:gap-3xl">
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
          <ul className="flex flex-col gap-6xl tablet:gap-5xl desktop:w-[512px] desktop:shrink-0">
            {offices.map((office) => (
              <li
                key={office.city}
                className="flex gap-2xl print:break-inside-avoid"
              >
                <FeaturedIcon
                  size="md"
                  color="brand"
                  type="solid"
                  className="shrink-0 tablet:hidden"
                >
                  <LocationIcon />
                </FeaturedIcon>
                <FeaturedIcon
                  size="lg"
                  color="brand"
                  type="solid"
                  className="hidden shrink-0 tablet:inline-flex"
                >
                  <LocationIcon />
                </FeaturedIcon>
                <div className="flex flex-col gap-xs pt-sm tablet:pt-lg">
                  <h3
                    className={cn(
                      "text-lg font-semibold",
                      brand ? "text-primary-on-brand" : "text-primary"
                    )}
                  >
                    {office.city}
                  </h3>
                  <address
                    className={cn(
                      "text-md not-italic",
                      brand ? "text-tertiary-on-brand" : "text-tertiary"
                    )}
                  >
                    <span className="block tablet:inline">
                      {office.street}
                      <span className="hidden tablet:inline">,</span>
                    </span>{" "}
                    {office.locality}
                  </address>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto -mt-8xl w-full max-w-[1280px] px-2xl tablet:-mt-10xl tablet:px-3xl">
        <MapMockup label={mapLabel} className="h-[240px] tablet:h-[516px]" />
      </div>
    </section>
  )
}
