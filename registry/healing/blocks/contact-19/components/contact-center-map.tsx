import * as React from "react"
import MapPinIcon from "@healing-icons/react/outline/map-pin"

import { cn } from "@/registry/healing/lib/utils"

// Block contact-19 (Figma Contact section 1438:267698, type center-map): phần đầu căn giữa, bản đồ ở giữa, ba địa điểm mỗi bên.
// Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48), khung 1280 lề 20 (mobile 16). Desktop: cột địa điểm rộng 300, bản đồ
// 512x336, các cột cách 64; địa điểm (.Contact text text-only) cách 48, chữ giữa: tên Text lg Semibold, địa chỉ Text md hai dòng
// cách 4. Mobile (và tablet, như Figma ghi chú bản desktop tràn ở 768): 6 địa điểm xếp dọc cách 24, căn trái, rồi bản đồ cao 240.
// Bản đồ: ô role="img" có nhãn. Figma chỉ có theme default.

type Location = { city: string; street: string; locality: string }

const LOCATIONS: Location[] = [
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
  {
    city: "Byron Bay",
    street: "100 Jonson Street",
    locality: "Byron Bay NSW 2481 AU",
  },
  {
    city: "London",
    street: "100 Oxford Street",
    locality: "London W1D 1LL UK",
  },
  {
    city: "San Francisco",
    street: "100 Market Street",
    locality: "San Francisco, CA 94105 USA",
  },
  {
    city: "Sweden",
    street: "Drottninggatan 100",
    locality: "111 60 Stockholm SE",
  },
]

function MapMockup({
  label,
  className,
  ...props
}: React.ComponentProps<"div"> & { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center bg-tertiary print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <MapPinIcon aria-hidden className="size-8 text-fg-brand-primary" />
    </div>
  )
}

function LocationList({
  locations,
  className,
}: {
  locations: Location[]
  className?: string
}) {
  return (
    <ul
      className={cn(
        "flex flex-col gap-4xl desktop:w-[300px] desktop:gap-7xl desktop:text-center",
        className
      )}
    >
      {locations.map((location) => (
        <li key={location.city} className="flex flex-col gap-xs">
          <h3 className="text-lg font-semibold text-primary">
            {location.city}
          </h3>
          <address className="text-md text-tertiary not-italic">
            <span className="block">{location.street}</span>
            <span className="block">{location.locality}</span>
          </address>
        </li>
      ))}
    </ul>
  )
}

type ContactCenterMapProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  locations?: Location[]
  mapLabel?: string
}

export function ContactCenterMap({
  subheading = "Our locations",
  title = "Visit our stores",
  description = "Say hello to our friendly team at one of these locations.",
  locations = LOCATIONS,
  mapLabel = "Map showing our store locations",
  className,
  ...props
}: ContactCenterMapProps) {
  const half = Math.ceil(locations.length / 2)
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl desktop:mx-auto desktop:text-center">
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
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:justify-center desktop:gap-8xl">
          <div className="flex flex-col gap-4xl desktop:contents">
            <LocationList locations={locations.slice(0, half)} />
            <LocationList
              locations={locations.slice(half)}
              className="desktop:order-last"
            />
          </div>
          <MapMockup
            label={mapLabel}
            className="h-[240px] desktop:h-[336px] desktop:w-[512px]"
          />
        </div>
      </div>
    </section>
  )
}
